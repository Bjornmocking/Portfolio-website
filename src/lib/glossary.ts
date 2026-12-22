// Finds glossary words in running text. Pure, so it gives the same result on the server and in the browser.
import { GLOSSARY, type GlossaryEntry } from '../content/index';

export type TextPart = string | { entry: GlossaryEntry; text: string };

/** Abbreviations such as RAG or API's: they only count when written in capitals. */
const isAbbreviation = (form: string) => {
  const stem = form.replace(/'s$/, '');
  return /\p{Lu}/u.test(stem) && stem === stem.toUpperCase();
};

const FORMS = new Map<string, { entry: GlossaryEntry; form: string }>(
  GLOSSARY.flatMap((entry) =>
    (entry.match ?? [entry.term]).map((form) => [form.toLowerCase(), { entry, form }] as const),
  ),
);

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Longest first, so that "RAG-chatbot" wins from "RAG".
const TERMS = new RegExp(
  `(?<![\\p{L}\\p{N}_])(?:${[...FORMS.values()]
    .map(({ form }) => form)
    .sort((a, b) => b.length - a.length)
    .map(escape)
    .join('|')})(?![\\p{L}\\p{N}_])`,
  'giu',
);

/** Web addresses (with or without protocol) and e-mail addresses. */
const ADDRESSES =
  /(?:https?:\/\/|www\.)\S+|[\p{L}\p{N}._%+-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+|(?:[\p{L}\p{N}-]+\.)+(?:app|com|nl|org|net|io|dev|ai)(?![\p{L}\p{N}])(?:\/\S*)?/giu;

/**
 * Splits text into plain strings and glossary words. Only the first occurrence of each entry becomes a word;
 * entries whose id is in `skip` stay plain. The joined parts always equal the input.
 */
export function splitTerms(text: string, skip?: Set<string>): TextPart[] {
  const addresses = [...text.matchAll(ADDRESSES)].map((m) => [m.index, m.index + m[0].length] as const);
  const used = new Set(skip);
  const parts: TextPart[] = [];
  let done = 0;
  for (const match of text.matchAll(TERMS)) {
    const word = match[0];
    const start = match.index;
    const end = start + word.length;
    const found = FORMS.get(word.toLowerCase());
    if (!found || used.has(found.entry.id)) continue;
    if (isAbbreviation(found.form) && word !== found.form) continue;
    // Part of a longer address. A word that is the whole address itself, such as "Make.com", does count.
    if (addresses.some(([from, to]) => start < to && end > from && to - from > word.length)) continue;
    used.add(found.entry.id);
    if (start > done) parts.push(text.slice(done, start));
    parts.push({ entry: found.entry, text: word });
    done = end;
  }
  if (done < text.length) parts.push(text.slice(done));
  return parts;
}
