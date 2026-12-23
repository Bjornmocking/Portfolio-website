import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { SPRINTS } from '../content/index';
import { MAX_PARAGRAPH, splitLong, toBlocks } from './text-blocks';

describe('text blocks', () => {
  it('makes headings and lists', () => {
    assert.deepEqual(toBlocks('Intro.\n\nWat ik deed:\n• Een\n• Twee\n1. Eerst\nKlaar.'), [
      { kind: 'text', text: 'Intro.' },
      { kind: 'heading', text: 'Wat ik deed' },
      { kind: 'list', items: ['Een', 'Twee'] },
      { kind: 'steps', items: ['Eerst'] },
      { kind: 'text', text: 'Klaar.' },
    ]);
  });
  it('cuts long text between sentences and keeps every word', () => {
    const long = Array.from({ length: 12 }, (_, i) => `Dit is zin ${i} van een lange tekst over mijn werk.`).join(' ');
    const parts = splitLong(long);
    assert.ok(parts.length > 1 && parts.every((p) => p.endsWith('.') && p.length < MAX_PARAGRAPH * 1.3));
    assert.equal(parts.join(' '), long);
  });
  it('keeps all words of the real content', () => {
    const words = (t: string) => t.replace(/[•:\-]|\d+\.\s/g, ' ').split(/\s+/).filter(Boolean).join(' ');
    for (const text of SPRINTS.flatMap((s) => [...s.stories.map((st) => st.details ?? st.summary), ...Object.values(s.outcomeNotes ?? {})])) {
      const joined = toBlocks(text).map((b) => ('text' in b ? b.text : b.items.join('\n'))).join('\n');
      assert.equal(words(joined), words(text));
    }
  });
});
