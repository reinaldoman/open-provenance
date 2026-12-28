import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { signBuffer } from '../src/sign/sign.js';
import { verifyBuffer } from '../src/verify/verify.js';

describe('signing', () => {
  it('round-trips unsigned.jpg to valid', async () => {
    const src = readFileSync('tests/fixtures/unsigned.jpg');
    const { jobId, buffer } = await signBuffer(src, 'jpg', { title: 'unsigned.jpg' });
    expect(jobId).toMatch(/^sign:[0-9a-f]{64}$/);
    expect(buffer.length).toBeGreaterThan(src.length);
    expect((await verifyBuffer(buffer, 'jpg')).state).toBe('valid');
  });

  it('signed.jpg fixture verifies as valid', async () => {
    const buf = readFileSync('tests/fixtures/signed.jpg');
    expect((await verifyBuffer(buf, 'jpg')).state).toBe('valid');
  });
});
