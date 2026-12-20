// Vercel serverless function: POST /api/chat
// Vervangt server.js in productie (Vercel host geen losse Express-server).
// Zet GEMINI_API_KEY (en optioneel GEMINI_MODEL) in: Vercel project > Settings > Environment Variables.
//
// Snelheid: elke Gemini-aanroep krijgt een harde tijdslimiet (FETCH_TIMEOUT_MS).
// Er wordt hooguit op één extra model geprobeerd bij een fout (geen oplopende
// wachttijden) zodat de gebruiker nooit tientallen seconden op
// "Ik denk na..." blijft staren.
//
// Function calling: de chatbot kan een "navigate_to_section" functie aanroepen
// om de portfolio zelf te besturen (bijv. "laat sprint 2 zien" opent
// /sprints/2). De kennis en de targets komen uit ./_context.js, dat wordt
// gegenereerd uit src/content (npm run prebuild). Dit stuurt geen tekst terug maar een functionCall
// die de frontend (GeminiChatbot.tsx) uitvoert.

import { NAVIGATION_TARGETS, SYSTEM_CONTEXT } from './_context.js';

const FETCH_TIMEOUT_MS = 12000;

const NAVIGATION_TOOL = {
  functionDeclarations: [
    {
      name: 'navigate_to_section',
      description:
        'Navigeer naar een pagina van het portfolio wanneer de gebruiker vraagt om iets te laten zien, te openen, ernaartoe te gaan of te bekijken (bijvoorbeeld een sprint, een project, de leeruitkomsten, "over mij", of de homepage). De target is het pad van de pagina.',
      parameters: {
        type: 'OBJECT',
        properties: {
          target: {
            type: 'STRING',
            description: 'Het pad van de pagina waar de gebruiker naartoe wil.',
            enum: NAVIGATION_TARGETS,
          },
        },
        required: ['target'],
      },
    },
  ],
};

const getModelCandidates = () => {
  const preferred = process.env.GEMINI_MODEL || 'gemini-flash-lite-latest';
  // Maximaal 2 modellen proberen: het voorkeursmodel + één snel fallback-model.
  return Array.from(new Set([preferred, 'gemini-3.5-flash-lite']));
};

const extractErrorMessage = async (response) => {
  try {
    const text = await response.text();
    const data = JSON.parse(text);
    return data?.error?.message || text || 'De Gemini API gaf een fout terug.';
  } catch {
    return 'De Gemini API gaf een fout terug.';
  }
};

const fetchWithTimeout = (url, options, timeoutMs) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer));
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Alleen POST wordt ondersteund.' });
  }

  const { prompt } = req.body || {};

  if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'Geen geldige prompt ontvangen.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY ontbreekt op de server.' });
  }

  const modelCandidates = getModelCandidates();
  let lastError = 'De Gemini API gaf een fout terug.';

  for (let i = 0; i < modelCandidates.length; i += 1) {
    const model = modelCandidates[i];

    try {
      const response = await fetchWithTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_CONTEXT }] },
            contents: [{ parts: [{ text: prompt.trim() }] }],
            tools: [NAVIGATION_TOOL],
          }),
        },
        FETCH_TIMEOUT_MS
      );

      if (response.ok) {
        const data = await response.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const functionCallPart = parts.find((part) => part.functionCall);

        if (functionCallPart) {
          return res.status(200).json({
            functionCall: {
              name: functionCallPart.functionCall.name,
              args: functionCallPart.functionCall.args || {},
            },
          });
        }

        const answer = parts.map((part) => part.text || '').join('') || 'Ik kon geen antwoord genereren.';
        return res.status(200).json({ answer });
      }

      lastError = await extractErrorMessage(response);
      // Bij een fout gewoon direct het volgende model proberen (geen wachttijd, geen extra herhaling).
    } catch (error) {
      lastError =
        error?.name === 'AbortError'
          ? 'Het Gemini-model reageerde niet op tijd.'
          : error instanceof Error
          ? error.message
          : 'Er ging iets mis met de backend.';
    }
  }

  return res.status(503).json({
    error: `Kon geen antwoord ophalen bij Gemini. Laatste foutmelding: ${lastError}`,
  });
}
