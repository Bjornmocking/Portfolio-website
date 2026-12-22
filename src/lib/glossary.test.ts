// Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { GLOSSARY, SPRINTS } from '../content/index';
import { splitTerms } from './glossary';

const join = (text: string) => splitTerms(text).map((p) => (typeof p === 'string' ? p : p.text)).join('');
const words = (text: string, skip?: Set<string>) => splitTerms(text, skip).flatMap((p) => (typeof p === 'string' ? [] : [p.text]));

describe('splitTerms', () => {
  it('finds whole words only, capitals make no difference', () => {
    assert.deepEqual(words('In Sprint 5 maakte ik een database.'), ['Sprint', 'database']);
    assert.deepEqual(words('Een oefenapp, sprintje, superchatbot en chatbot2.'), []);
    assert.deepEqual(words('éénprompt of promptë'), []);
  });
  it('matches abbreviations only in capitals', () => {
    assert.deepEqual(words('rag, avg, Api, mcp, crm en 2fa'), []);
    assert.deepEqual(words("RAG, AVG, API's, MCP, CRM en 2FA"), ['RAG', 'AVG', "API's", 'MCP', 'CRM', '2FA']);
  });
  it('takes the longest spelling first', () => {
    const [part] = splitTerms('RAG-chatbot');
    assert.ok(typeof part !== 'string' && part.entry.id === 'chatbot' && part.text === 'RAG-chatbot');
    assert.deepEqual(words('Een user story en Row Level Security.'), ['user story', 'Row Level Security']);
  });
  it('leaves addresses alone', () => {
    assert.deepEqual(words('Zie https://github.com/x/chatbot, mijn-app.vercel.app en sprint@supabase.com'), []);
    assert.deepEqual(words('www.make.com'), []);
    assert.deepEqual(words('Ik gebruik Make.com. En Next.js.'), ['Make.com', 'Next.js']);
  });
  it('marks only the first occurrence of each entry', () => {
    assert.deepEqual(words('Een sprint, twee sprints, een chatbot en nog een klantchatbot.'), ['sprint', 'chatbot']);
  });
  it('leaves skipped entries plain', () => {
    assert.deepEqual(words('De sprint met Supabase', new Set(['sprint'])), ['Supabase']);
  });
  it('gives the same result when called again', () => {
    assert.deepEqual(splitTerms('sprint en RAG'), splitTerms('sprint en RAG'));
  });
  it('never changes the text', () => {
    const texts = [
      '',
      'sprint',
      'Een sprint.\n\nNog een sprint, met RAG.',
      ...GLOSSARY.map((g) => g.text),
      ...SPRINTS.flatMap((s) => [s.theme, s.summary, ...s.stories.flatMap((st) => [st.summary, st.details ?? ''])]),
    ];
    for (const text of texts) assert.equal(join(text), text);
  });
});
