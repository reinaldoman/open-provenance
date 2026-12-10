// tests/states.spec.js
// Each test pins one state. A rename here means an API break.
import { test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { verifyBuffer } from '../src/verify/verify.js';

const cases = [
  ['valid.jpg', 'jpg', 'valid'],
  ['broken.jpg', 'jpg', 'broken'],
  ['unsigned.jpg', 'jpg', 'no_credentials'],
  ['notes.txt', 'txt', 'unsupported']
];

for (const [file, ext, expected] of cases) {
  test(`${file} → ${expected}`, async () => {
    const buf = readFileSync(new URL(`./fixtures/${file}`, import.meta.url));
    const { state } = await verifyBuffer(buf, ext);
    expect(state).toBe(expected);
  });
}
