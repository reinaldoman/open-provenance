import { createHash } from 'node:crypto';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { Builder, LocalSigner } from '@contentauth/c2pa-node';
import { buildManifest } from './manifest.js';

const MIME = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
  webp: 'image/webp', avif: 'image/avif'
};

const ALG = /** @type {import('@contentauth/c2pa-types').SigningAlg} */ ('es256');

const CERT = process.env.C2PA_CERT_PATH ?? fileURLToPath(new URL('../../tests/fixtures/signer/cert.pem', import.meta.url));
const KEY = process.env.C2PA_KEY_PATH ?? fileURLToPath(new URL('../../tests/fixtures/signer/key.pem', import.meta.url));

export async function signBuffer(buf, ext, { signerId = 'local-1', title } = {}) {
  const mimeType = MIME[ext];
  if (!mimeType) throw new Error(`unsupported extension: ${ext}`);

  const sha256 = createHash('sha256').update(buf).digest('hex');
  const jobId = `sign:${sha256}`;   // idempotency: double signing corrupts the manifest

  const cert = await readFile(CERT);
  const key = await readFile(KEY);

  const signer = LocalSigner.newSigner(cert, key, ALG);
  const builder = await Builder.withJsonAsync(
    buildManifest({ title: title ?? `asset.${ext}`, signerId })
  );
  builder.setIntent({
    create: 'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia'
  });

  const dir = await mkdtemp(join(tmpdir(), 'sg-'));
  const outPath = join(dir, `out.${ext}`);

  builder.sign(signer, { buffer: buf, mimeType }, { path: outPath, mimeType });
  const signed = await readFile(outPath);

  return { jobId, sha256, buffer: signed };
}
