// Shared by the build guard (scripts/postbuild.mjs) and the answer filter of the chatbot (api/_chat-logic.js).
import { createHash } from 'node:crypto';

// Confidential names. This repository is public, so only a hash is stored here, never the name itself.
// To add a name: lowercase it, drop everything except a-z and 0-9, and store the length and the SHA-256 of the result.
// Spaces, hyphens, capitals, markup and escapes between the letters therefore make no difference.
const CONFIDENTIAL_NAMES = [
  { length: 8, sha256: '0d4e09a6f42617a84f363efb02a26dd1a11ba806464afd75a6eda98a3a7e3a77' },
];
const normalize = (text) =>
  text
    .replace(/<!--\s*-->|<\/?[a-z][a-z0-9]*>/gi, '')
    .replace(/&(?:#x?[0-9a-f]+|nbsp|shy|amp);/gi, '')
    .replace(/\\(?:u[0-9a-f]{4}|x[0-9a-f]{2}|[nrt])/gi, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
export const containsConfidentialName = (text) => {
  const normalized = normalize(text);
  return CONFIDENTIAL_NAMES.some(({ length, sha256 }) => {
    const seen = new Set();
    for (let i = 0; i + length <= normalized.length; i += 1) {
      const part = normalized.slice(i, i + length);
      if (seen.has(part)) continue;
      seen.add(part);
      if (createHash('sha256').update(part).digest('hex') === sha256) return true;
    }
    return false;
  });
};
