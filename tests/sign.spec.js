import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { signBuffer } from '../src/sign/sign.js';
import { localSigner, signerConfig } from '../src/sign/signer.js';
import { verifyBuffer } from '../src/verify/verify.js';

const cert = readFileSync('tests/fixtures/signer/cert.pem');
const key = readFileSync('tests/fixtures/signer/key.pem');

it('localSigner has no COSE handling', () => {
  expect(localSigner(cert, key).directCoseHandling).toBeUndefined();
});

it('signerConfig reserves the cert chain plus the signature', () => {
  const c = signerConfig(cert);
  expect(c.directCoseHandling).toBe(false);
  expect(c.reserveSize).toBeGreaterThan(cert.length + 64);
});

describe.each(['local', 'callback'])('signing (%s)', (mode) => {
  it('round-trips unsigned.jpg to valid', async () => {
    const src = readFileSync('tests/fixtures/unsigned.jpg');
    const { jobId, buffer, mode: used } = await signBuffer(src, 'jpg', { title: 'unsigned.jpg', mode });
    expect(used).toBe(mode);
    expect(jobId).toMatch(/^sign:[0-9a-f]{64}$/);
    expect(buffer.length).toBeGreaterThan(src.length);
    expect((await verifyBuffer(buffer, 'jpg')).state).toBe('valid');
  });
});

it('rejects an unknown mode', async () => {
  const src = readFileSync('tests/fixtures/unsigned.jpg');
  await expect(signBuffer(src, 'jpg', { mode: 'nope' })).rejects.toThrow(/unknown signer mode/);
});

it('signed.jpg fixture verifies as valid', async () => {
  const buf = readFileSync('tests/fixtures/signed.jpg');
  expect((await verifyBuffer(buf, 'jpg')).state).toBe('valid');
});