import { createHash } from 'node:crypto';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { Builder } from '@contentauth/c2pa-node';
import { buildManifest, TRAINED_ALGORITHMIC_MEDIA } from './manifest.js';
import { localSigner, signerConfig } from './signer.js';
import { signWithKey } from './kms.js';
import { MIME } from '../verify/mime.js';

const SIGNABLE = ['jpg', 'jpeg', 'png', 'webp', 'avif'];
const SIGN_MIME = Object.fromEntries(SIGNABLE.map((ext) => [ext, MIME[ext]]));

const CERT = process.env.C2PA_CERT_PATH ?? fileURLToPath(new URL('../../tests/fixtures/signer/cert.pem', import.meta.url));
const KEY = process.env.C2PA_KEY_PATH ?? fileURLToPath(new URL('../../tests/fixtures/signer/key.pem', import.meta.url));

const MODES = new Set(['local', 'callback']);

export async function signBuffer(buf, ext, {
  signerId = 'local-1', title, mode = process.env.SIGNER_MODE ?? 'local'
} = {}) {
  if (!MODES.has(mode)) throw new Error(`unknown signer mode: ${mode}`);

  const mimeType = SIGN_MIME[ext];
  if (!mimeType) throw new Error(`unsupported extension: ${ext}`);

  const sha256 = createHash('sha256').update(buf).digest('hex');
  const jobId = `sign:${sha256}`;   // idempotency: double signing corrupts the manifest

  const cert = await readFile(CERT);
  const key = await readFile(KEY);

  const builder = await Builder.withJsonAsync(
    buildManifest({ title: title ?? `asset.${ext}`, signerId })
  );
  builder.setIntent({ create: TRAINED_ALGORITHMIC_MEDIA });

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