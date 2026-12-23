// What was taken off the site on purpose. Everything a visitor can click must open for everyone,
// so these addresses and labels may not come back. Used by check-content.ts and postbuild.mjs.
const REMOVED = [
  ['justlease-onboarding-assistent.vercel.app', /justlease-onboarding-assistent\.vercel\.app/i],
  ['justlease-klantchatbot.vercel.app', /justlease-klantchatbot\.vercel\.app/i],
  ['bjorn-dashboard.vercel.app', /bjorn-dashboard\.vercel\.app/i],
  ['potjepadel.vercel.app', /potjepadel\.vercel\.app/i],
  ['zoeklijst-app.vercel.app', /zoeklijst-app\.vercel\.app/i],
  ['dagboek-ten.vercel.app', /dagboek-ten\.vercel\.app/i],
  ['a private GitHub repository', /github\.com\/Bjornmocking\/(?!Portfolio-website(?![\w-]))/i],
  ['"op aanvraag"', /op\s+aanvraag/i],
  ['"Privé repository"', /priv(?:é|e|\\u00e9|\\xe9|&eacute;)\s+repository/i],
  ['"Achter login"', /achter\s+(?:een\s+)?login/i],
  ['"toegangscode"', /toegangscode/i],
  // The bot check of the search form is not switched on yet, so the site may not claim it.
  ['the bot check', /turnstile|cloudflare|bot[\s-]?controle/i],
];

/** Names of the removed addresses and labels that are in the text. */
export const findRemoved = (text) => REMOVED.filter(([, pattern]) => pattern.test(text)).map(([name]) => name);
