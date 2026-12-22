// Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseChatText, type Block } from './chat-markdown';

const textOf = (blocks: Block[]): string =>
  blocks
    .flatMap((b) => (b.type === 'paragraph' ? [b.parts] : b.items))
    .map((parts) => parts.map((p) => p.text).join(''))
    .join('\n');

describe('parseChatText', () => {
  it('marks bold text with both notations', () => {
    assert.deepEqual(parseChatText('Dit is **vet** en __ook__.'), [
      {
        type: 'paragraph',
        parts: [
          { text: 'Dit is ', bold: false },
          { text: 'vet', bold: true },
          { text: ' en ', bold: false },
          { text: 'ook', bold: true },
          { text: '.', bold: false },
        ],
      },
    ]);
  });
  it('reads bulleted and numbered lists', () => {
    const blocks = parseChatText('Kijk:\n- een\n* twee\n• drie\n1. vier\n\n2. vijf');
    assert.deepEqual(
      blocks.map((b) => (b.type === 'list' ? [b.ordered, b.items.length] : b.type)),
      ['paragraph', [false, 3], [true, 2]],
    );
  });
  it('does not see a bold line as a list item', () => {
    assert.equal(parseChatText('**Sprint 5** is klaar.')[0].type, 'paragraph');
  });
  it('never shows markers', () => {
    const text = textOf(parseChatText('## Kop\n**open\n*schuin* en `code`\n***\n```\n- **** \n'));
    assert.equal(text, 'Kop\nopen\nschuin en code');
  });
  it('keeps only the text of a link and keeps HTML as plain text', () => {
    assert.equal(textOf(parseChatText('[sprint 5](https://example.com) <b>x</b>')), 'sprint 5 <b>x</b>');
  });
  it('gives nothing for empty text', () => {
    assert.deepEqual(parseChatText(' \n '), []);
  });
});
