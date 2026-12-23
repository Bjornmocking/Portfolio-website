// Vercel serverless function: POST /api/chat
// Request:  { messages: [{ role: 'user' | 'assistant', text }], currentPath }
// Response: { answer, page?: { path, label } } or { error }
//
// Set GEMINI_API_KEY (and optionally GEMINI_MODEL) in: Vercel project > Settings > Environment Variables.
// The knowledge, pages and fixed texts come from ./_context.js, generated from src/content (npm run prebuild).
// The rules in code (limits, page choice, answer filter) live in ./_chat-logic.js.
import { CHAT_REPLIES, SYSTEM_CONTEXT } from './_context.js';
import {
  RESPONSE_SCHEMA,
  buildReply,
  createRateLimiter,
  isBlockedQuestion,
  levelReply,
  offTopicReply,
  readRequest,
  replyWithoutModel,
  securityReply,
} from './_chat-logic.js';

const FETCH_TIMEOUT_MS = 12000;
const MAX_OUTPUT_TOKENS = 300;
const FALLBACK_MODEL = 'gemini-3.5-flash-lite';

const allowVisitor = createRateLimiter({ perMinute: 10, perHour: 60 });

/** Vercel sets these headers itself, so a visitor cannot choose another address. */
const visitorOf = (req) =>
  String(req.headers?.['x-real-ip'] ?? req.headers?.['x-forwarded-for'] ?? 'unknown').split(',')[0].trim();

async function askModel(model, apiKey, { messages, currentPath }) {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: currentPath ? `${SYSTEM_CONTEXT}\n\nDe bezoeker kijkt nu naar de pagina ${currentPath}.` : SYSTEM_CONTEXT }],
      },
      contents: messages.map((m) => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] })),
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
      },
    }),
  });
  if (!response.ok) throw new Error(`Gemini status ${response.status}`);
  const data = await response.json();
  const candidate = data?.candidates?.[0];
  // Refused by the safety filters of Gemini itself.
  if (data?.promptFeedback?.blockReason || candidate?.finishReason === 'SAFETY') return null;
  return (candidate?.content?.parts ?? []).map((part) => part.text ?? '').join('');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: CHAT_REPLIES.unavailable });
  }

  const request = readRequest(req.body);
  if (request.error) return res.status(400).json({ error: request.error });
  if (!allowVisitor(visitorOf(req))) return res.status(429).json({ error: CHAT_REPLIES.tooMany });

  const question = request.messages[request.messages.length - 1].text;
  if (isBlockedQuestion(question)) return res.status(200).json(offTopicReply());
  const fixed = levelReply(request) ?? securityReply(request);
  if (fixed) return res.status(200).json(fixed);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) console.error('chat: GEMINI_API_KEY is missing');

  const models = apiKey ? [...new Set([process.env.GEMINI_MODEL || 'gemini-flash-lite-latest', FALLBACK_MODEL])] : [];
  for (const model of models) {
    try {
      const text = await askModel(model, apiKey, request);
      return res.status(200).json(text === null ? offTopicReply() : buildReply(text, request));
    } catch (error) {
      // Details stay in the server log; the visitor gets a plain message.
      console.error(`chat: ${model} failed: ${error instanceof Error ? error.message : 'unknown error'}`);
    }
  }

  const reply = replyWithoutModel(request);
  return reply ? res.status(200).json(reply) : res.status(503).json({ error: CHAT_REPLIES.unavailable });
}
