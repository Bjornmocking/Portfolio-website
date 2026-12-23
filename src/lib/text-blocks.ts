// Turns the plain text of the content files into readable blocks: paragraphs, small headings and real lists.

export type TextBlock =
  | { kind: 'text'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'list' | 'steps'; items: string[] };

/** Longer paragraphs are cut at the end of a sentence. */
export const MAX_PARAGRAPH = 320;
const MAX_HEADING = 60;

/** Cuts a long paragraph into parts of about the same length. The words never change. */
export function splitLong(text: string, max = MAX_PARAGRAPH): string[] {
  if (text.length <= max) return [text];
  const sentences = text.split(/(?<=[.!?])\s+(?=\p{Lu})/u);
  const target = text.length / Math.ceil(text.length / max);
  const parts: string[] = [];
  let current = '';
  for (const sentence of sentences) {
    const next = current ? `${current} ${sentence}` : sentence;
    if (current && next.length - target > target - current.length) {
      parts.push(current);
      current = sentence;
    } else current = next;
  }
  // A short last sentence stays with the part before it.
  if (parts.length > 0 && current.length < target / 2) parts[parts.length - 1] += ` ${current}`;
  else parts.push(current);
  return parts;
}

const BULLET = /^[•-]\s+/;
const NUMBER = /^\d+\.\s+/;

export function toBlocks(text: string): TextBlock[] {
  const blocks: TextBlock[] = [];
  for (const paragraph of text.split(/\n{2,}/)) {
    const lines = paragraph.split('\n').map((l) => l.trim()).filter(Boolean);
    let list = null as { kind: 'list' | 'steps'; items: string[] } | null;
    for (const line of lines) {
      const kind = BULLET.test(line) ? 'list' : NUMBER.test(line) ? 'steps' : null;
      if (kind) {
        if (list?.kind !== kind) {
          list = { kind, items: [] };
          blocks.push(list);
        }
        list.items.push(line.replace(kind === 'list' ? BULLET : NUMBER, ''));
        continue;
      }
      list = null;
      if (line.endsWith(':') && line.length <= MAX_HEADING) blocks.push({ kind: 'heading', text: line.slice(0, -1) });
      else splitLong(line).forEach((part) => blocks.push({ kind: 'text', text: part }));
    }
  }
  return blocks;
}
