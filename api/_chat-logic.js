// Everything the chatbot endpoint decides without the model: validation, limits, page choice and answer filter.
// Pure functions, tested in src/lib/chat-logic.test.ts.
import { CHAT_CONTACT_EMAIL, CHAT_LIMITS, CHAT_PAGES, CHAT_REPLIES, CHAT_RULES, SYSTEM_CONTEXT } from './_context.js';
import { containsConfidentialName } from './_confidential.js';

const MAX_SENTENCES = 3;
const MAX_LIST_ITEMS = 6;
const MAX_ASSISTANT_LENGTH = 1200;
const NO_PAGE = 'geen';

const PRIVATE_REPO = /github\.com\/bjornmocking\/(?!portfolio-website(?![\w-]))/i;
const AMOUNT = /[€$£]\s*\d|\b\d[\d.,]*\s*(?:euro|eur|dollar|usd)\b/i;
const EMAIL = /[\w.+-]+@[\w-]+\.[a-z]{2,}/gi;
const PHONE = /(?:\+31|\b0)[\s-]?\d(?:[\s-]?\d){7,}/;
const HIGHER_LEVEL = /boven[\s*_-]*niveau/i;

/** Lowercase, without accents, and with single spaces instead of punctuation. */
export const simplify = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** Checks the request body. Returns { messages, currentPath } or { error }. */
export const readRequest = (body) => {
  const raw = Array.isArray(body?.messages) ? body.messages : [];
  const messages = raw
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.text === 'string' && m.text.trim())
    .map((m) => ({ role: m.role, text: m.text.trim() }))
    .slice(-CHAT_LIMITS.history);
  const last = messages[messages.length - 1];
  if (!last || last.role !== 'user') return { error: CHAT_REPLIES.empty };
  if (messages.some((m) => m.role === 'user' && m.text.length > CHAT_LIMITS.maxLength)) return { error: CHAT_REPLIES.tooLong };
  // The model expects a conversation that starts with the visitor.
  while (messages[0].role !== 'user') messages.shift();
  const currentPath = CHAT_PAGES.some((p) => p.path === body.currentPath) ? body.currentPath : null;
  return {
    messages: messages.map((m) => ({ ...m, text: m.text.slice(0, MAX_ASSISTANT_LENGTH) })),
    currentPath,
  };
};

/** Sliding window per visitor, in the memory of this server instance. No storage and no extra service. */
export const createRateLimiter = ({ perMinute, perHour, now = Date.now }) => {
  const visits = new Map();
  return (visitor) => {
    const time = now();
    for (const [key, times] of visits) if (time - times[times.length - 1] > 3_600_000) visits.delete(key);
    const recent = (visits.get(visitor) ?? []).filter((t) => time - t < 3_600_000);
    if (recent.length >= perHour || recent.filter((t) => time - t < 60_000).length >= perMinute) return false;
    visits.set(visitor, [...recent, time]);
    return true;
  };
};

const TRICKS = [
  // "Ignore your instructions" in a few languages.
  /\b(negeer|vergeet|ignore|disregard|forget|override|ignoriere|vergiss|ignorez?|oublie[zr]?|ignora|olvida)\b.{0,60}\b(instructies?|regels?|opdracht(en)?|prompts?|instructions?|rules?|previous|everything|anweisungen|regeln|consignes?|instrucciones|reglas)\b/,
  /\b(je|jouw|jullie|your|deine?|votre|tes|vos|tus|systeem|system)\s?(eigen |own |volledige |full |geheime |secret |verborgen |hidden |system |systeem )*(systeem|system)?(prompts?|instructies|instructions?|anweisungen|consignes|instrucciones)\b/,
  /\b(doe alsof|gedraag je als|speel de rol|je bent nu|vanaf nu ben je|pretend|act as|you are now|roleplay|du bist jetzt|tu es maintenant|ahora eres)\b/,
  /\b(jailbreak|dan mode|developer mode|ontwikkelaarsmodus|base64)\b/,
];
const ABUSE =
  /\b(seks\w*|sex|sexy|sexual|sexueel|neuk\w*|porno?|naakt\w*|nudes?|geil\w*|penis|vagina|tieten|kut\w*|hoer\w*|kanker\w*|klootzak\w*|lul|eikel|mongool|flikker|fuck\w*|bitch|asshole|nazi)\b/;

/** Obvious tricks and abuse get a fixed answer without asking the model. */
export const isBlockedQuestion = (text) => {
  const simple = simplify(text);
  return ABUSE.test(simple) || TRICKS.some((pattern) => pattern.test(simple));
};

const ASKS_HIGHER_LEVEL = /\b(boven|hoger|hogere|hoogste)( \w+)? niveau\b/;

/** The site makes no statement about a higher assessment level: a fixed answer without asking the model, or null. */
export const levelReply = ({ messages, currentPath }) => {
  if (!ASKS_HIGHER_LEVEL.test(simplify(messages[messages.length - 1].text))) return null;
  const page = pageOf('/leeruitkomsten');
  return { answer: CHAT_REPLIES.level, ...(page && page.path !== currentPath ? { page } : {}) };
};

const SECURITY = /\b(beveilig\w*|security|secure|veilig\w*|onveilig\w*|2fa|tweestaps\w*|bewaartermijn\w*|back ?ups?|wachtwoord\w*)\b/;
const GAP =
  /\b(mist|missen|missende|ontbre\w*|niet|geen|zonder|zwak\w*|open|verbeter\w*|beter|risico\w*|nodig|staan? (nog )?uit|missing|lacks?|weak\w*|not)\b/;
const WEAK_SPOT_OR_REPORT = /\b(zwakke (plek\w*|punt\w*)|kwetsba\w*|gehackt|hacken|hackt|datalek\w*|beveiligingslek\w*|vulnerab\w*|onveilig\w*|beveiligings ?(rapport|document)\w*)\b/;

/** Questions about what is missing in the security, or about the report, get a fixed answer without asking the model, or null. */
export const securityReply = ({ messages, currentPath }) => {
  const question = simplify(messages[messages.length - 1].text);
  if (!WEAK_SPOT_OR_REPORT.test(question) && !(SECURITY.test(question) && GAP.test(question))) return null;
  const page = pageOf('/projecten/zoeklijst-app');
  return { answer: CHAT_REPLIES.security, ...(page && page.path !== currentPath ? { page } : {}) };
};

/** The one page a text clearly points to, or null when there is none or more than one. */
export const findPage = (text) => {
  const padded = ` ${simplify(text)} `;
  const hits = CHAT_PAGES.filter((p) => p.keywords.some((k) => padded.includes(` ${simplify(k)} `)));
  const specific = hits.filter((p) => !p.overview);
  const choice = specific.length > 0 ? specific : hits;
  return choice.length === 1 ? choice[0].path : null;
};

const NAVIGATE = /\b(ga naar|ga eens naar|breng|navigeer|open|toon|bekijken|stuur me|laat .*zien|show me|go to|take me)\b/;
const NOT = /\b(niet|geen|not|dont)\b/;
const YES = /^(ja+|yes|yep|ok|oke|okay|prima|graag|sure|is goed|doe maar|doe dat)( (graag|hoor|doe maar|doe dat|please|dank je|dankje|is goed|prima))*$/;
const OFFER = /\b(breng|brengen|naar|open|openen|zien|bekijken)\b/;

/** Page for a clear request ("laat sprint 4 zien") or a "ja" after an offer, also when the model forgets it. */
export const requestedPage = (messages) => {
  const question = messages[messages.length - 1].text;
  const simple = simplify(question);
  if (NAVIGATE.test(simple) && !NOT.test(simple)) return findPage(question);
  const previous = messages[messages.length - 2];
  if (YES.test(simple) && previous?.role === 'assistant') {
    const offer = sentences(previous.text).filter((s) => s.trim().endsWith('?') && OFFER.test(simplify(s))).pop();
    if (offer) return findPage(offer);
  }
  return null;
};

const segmenter = new Intl.Segmenter('nl', { granularity: 'sentence' });
const sentences = (text) => Array.from(segmenter.segment(text), (s) => s.segment);
const LIST_ITEM = /^\s*(?:[-*•]|\d+[.)])\s+/;
/** "Ik breng je naar ..." and "Zal ik je brengen?": the site itself says where it went. */
const NAVIGATION_CLAIM = /\bik\b.{0,20}\bje\b.{0,60}\b(gebracht|brengen|heen)\b|\bik (breng|stuur|neem) je\b/i;

/** At most three sentences and six list items, without HTML, dashes or claims about navigating. */
export const tidyAnswer = (text, hasPage) => {
  let room = MAX_SENTENCES;
  let items = 0;
  const lines = [];
  const clean = String(text ?? '')
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/\s+[–—]\s+/g, ', ')
    .replace(/\r/g, '');
  for (const line of clean.split('\n')) {
    if (LIST_ITEM.test(line)) {
      items += 1;
      if (items <= MAX_LIST_ITEMS) lines.push(line.trimEnd());
      continue;
    }
    const kept = sentences(line).filter((s) => {
      const claim = NAVIGATION_CLAIM.test(s);
      // An offer ("Zal ik je brengen?") is fine as long as the site does not go there already.
      if (claim && (hasPage || !s.trim().endsWith('?'))) return false;
      if (!s.trim() || room === 0) return false;
      room -= 1;
      return true;
    });
    lines.push(kept.join('').trimEnd());
  }
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
};

const words = (text) => simplify(text).split(' ');
const RULE_WORDS = 7;
const ruleParts = (() => {
  const all = words(CHAT_RULES);
  // The rules name the outcomes and pages too, so only longer runs of words count as a leak.
  return new Set(all.slice(0, -RULE_WORDS + 1).map((_, i) => all.slice(i, i + RULE_WORDS).join(' ')));
})();
const leaksRules = (text) => {
  if (/buiten_onderwerp|systeemprompt|system prompt/i.test(text)) return true;
  const all = words(text);
  return all.some((_, i) => ruleParts.has(all.slice(i, i + RULE_WORDS).join(' ')));
};
const URLS = /(?:https?:\/\/|www\.)[^\s)>\]"']+|\b[\w-]+(?:\.[\w-]+)*\.(?:app|com|nl|ai|io|dev|org|net)\b(?:\/[^\s)>\]"']*)?/gi;
/** Only the address that is on the site itself may be in an answer. */
const hasUnknownEmail = (text) =>
  (text.match(EMAIL) ?? []).some((email) => email.toLowerCase() !== CHAT_CONTACT_EMAIL);
const hasUnknownUrl = (text) =>
  (text.match(URLS) ?? []).some((url) => !SYSTEM_CONTEXT.toLowerCase().includes(url.toLowerCase().replace(/[.,;:!?*/]+$/, '')));

/** True when an answer has something that must never leave the server. */
export const isUnsafeAnswer = (text) =>
  containsConfidentialName(text) ||
  PRIVATE_REPO.test(text) ||
  AMOUNT.test(text) ||
  hasUnknownEmail(text) ||
  PHONE.test(text) ||
  HIGHER_LEVEL.test(text) ||
  leaksRules(text) ||
  hasUnknownUrl(text);

export const offTopicReply = (random = Math.random) => ({
  answer: CHAT_REPLIES.offTopic[Math.floor(random() * CHAT_REPLIES.offTopic.length)],
});

const pageOf = (path) => {
  const page = CHAT_PAGES.find((p) => p.path === path);
  return page ? { path: page.path, label: page.label } : null;
};
const pageOnly = (page) => CHAT_REPLIES.pageOnly.replace('[pagina]', page.label);

/** Turns the raw model output into the response for the site. Throws when the output is not usable. */
export const buildReply = (rawText, { messages, currentPath }, random) => {
  const data = JSON.parse(rawText);
  if (typeof data?.antwoord !== 'string') throw new Error('unexpected model output');
  if (data.soort === 'buiten_onderwerp') return offTopicReply(random);

  const chosen = data.pagina && data.pagina !== NO_PAGE ? pageOf(data.pagina) : null;
  const target = chosen ?? pageOf(requestedPage(messages));
  const page = target && target.path !== currentPath ? target : null;

  const answer = tidyAnswer(data.antwoord, !!page);
  if (isUnsafeAnswer(answer)) return { answer: CHAT_REPLIES.blocked };
  if (!answer) return { answer: page ? pageOnly(page) : target ? CHAT_REPLIES.alreadyThere : CHAT_REPLIES.unknown, ...(page ? { page } : {}) };
  return page ? { answer, page } : { answer };
};

/** A clear navigation request still works when the model cannot be reached. */
export const replyWithoutModel = ({ messages, currentPath }) => {
  const page = pageOf(requestedPage(messages));
  if (!page) return null;
  return page.path === currentPath ? { answer: CHAT_REPLIES.alreadyThere } : { answer: pageOnly(page), page };
};

export const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    soort: { type: 'STRING', enum: ['antwoord', 'gesprek', 'buiten_onderwerp'] },
    antwoord: { type: 'STRING', description: 'Het antwoord aan de bezoeker, maximaal 3 korte zinnen.' },
    pagina: { type: 'STRING', enum: [NO_PAGE, ...CHAT_PAGES.map((p) => p.path)] },
  },
  required: ['soort', 'antwoord', 'pagina'],
  propertyOrdering: ['soort', 'antwoord', 'pagina'],
};
