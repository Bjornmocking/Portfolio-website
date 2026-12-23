// The small part of markdown the chatbot model uses, turned into plain data. It never produces HTML.

export interface Part {
  text: string;
  bold: boolean;
}

export type Block =
  | { type: 'paragraph'; parts: Part[] }
  | { type: 'list'; ordered: boolean; items: Part[][] };

const LIST_ITEM = /^\s*(?:([-*•])|\d+[.)])\s+(.*)$/;
const BOLD = /(\*\*|__)(?=\S)(.+?)(?<=\S)\1/g;
const RULE = /^\s*([-*_])(\s*\1){2,}\s*$/;

/** Removes markers that are left over, so a visitor never sees asterisks. */
const plain = (text: string): string => text.replace(/\*+|__/g, '');

const parseInline = (line: string): Part[] => {
  const parts: Part[] = [];
  const add = (text: string, bold: boolean) => {
    const clean = plain(text);
    if (clean) parts.push({ text: clean, bold });
  };
  let end = 0;
  for (const match of line.matchAll(BOLD)) {
    add(line.slice(end, match.index), false);
    add(match[2], true);
    end = match.index + match[0].length;
  }
  add(line.slice(end), false);
  return parts.some((p) => p.text.trim()) ? parts : [];
};

export function parseChatText(text: string): Block[] {
  const blocks: Block[] = [];
  const clean = text
    .replace(/`/g, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1');

  for (const raw of clean.split(/\r?\n/)) {
    if (RULE.test(raw)) continue;
    const line = raw.replace(/^\s*#{1,6}(\s+|$)/, '').trim();
    const item = LIST_ITEM.exec(line);
    const parts = parseInline(item ? item[2] : line);
    if (parts.length === 0) continue;
    if (!item) {
      blocks.push({ type: 'paragraph', parts });
      continue;
    }
    const ordered = !item[1];
    const last = blocks[blocks.length - 1];
    if (last?.type === 'list' && last.ordered === ordered) last.items.push(parts);
    else blocks.push({ type: 'list', ordered, items: [parts] });
  }
  return blocks;
}
