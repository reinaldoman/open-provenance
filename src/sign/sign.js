import { createHash } from 'node:crypto';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { Builder } from '@contentauth/c2pa-node';
import { buildManifest } from './manifest.js';
import { localSigner, signerConfig } from './signer.js';
import { signWithKey } from './kms.js';

const MIME = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
  webp: 'image/webp', avif: 'image/avif'
};

const CERT = process.env.C2PA_CERT_PATH ?? fileURLToPath(new URL('../../tests/fixtures/signer/cert.pem', import.meta.url));
const KEY = process.env.C2PA_KEY_PATH ?? fileURLToPath(new URL('../../tests/fixtures/signer/key.pem', import.meta.url));

const MODES = new Set(['local', 'callback']);

export async function signBuffer(buf, ext, {
  signerId = 'local-1', title, mode = process.env.SIGNER_MODE ?? 'local'
} = {}) {
  if (!MODES.has(mode)) throw new Error(`unknown signer mode: ${mode}`);

  const mimeType = MIME[ext];
  if (!mimeType) throw new Error(`unsupported extension: ${ext}`);

  const sha256 = createHash('sha256').update(buf).digest('hex');
  const jobId = `sign:${sha256}`;   // idempotency: double signing corrupts the manifest

  const cert = await readFile(CERT);
  const key = await readFile(KEY);

  const builder = await Builder.withJsonAsync(
    buildManifest({ title: title ?? `asset.${ext}`, signerId })
  );
  builder.setIntent({
    create: 'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia'
  });

  const dir = await mkdtemp(join(tmpdir(), 'sg-'));
  const outPath = join(dir, `out.${ext}`);

  if (mode === 'callback') {
    await builder.signConfigAsync(
      signWithKey(key), signerConfig(cert),
      { buffer: buf, mimeType }, { path: outPath, mimeType }
    );
  } else {
    builder.sign(localSigner(cert, key), { buffer: buf, mimeType }, { path: outPath, mimeType });
  }

  return { jobId, sha256, buffer: await readFile(outPath), mode };
}