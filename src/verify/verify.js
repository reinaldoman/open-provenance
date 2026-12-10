// src/verify/verify.js
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { STATES, WARNINGS } from './states.js';
import { MIME } from './mime.js';
import { readManifest } from './c2patool.js';

export async function verifyBuffer(buf, ext) {
  const mime = MIME[ext];
  if (!mime) return { state: STATES.UNSUPPORTED, warnings: [] };

  const dir = await mkdtemp(join(tmpdir(), 'vp-'));
  const file = join(dir, `a.${ext}`);
  await writeFile(file, buf);

  const { ok, out } = await readManifest(file);
  if (!out) return { state: STATES.NO_CREDENTIALS, warnings: [] };

  // Do not test for validation_status presence: an untrusted signer
  // is not tampering. Only a mismatch means the bytes changed. 
  if (/mismatch/i.test(out)) return { state: STATES.BROKEN, warnings: [] };
  if (!ok) return { state: STATES.NO_CREDENTIALS, warnings: [] };

  return { state: STATES.VALID, warnings: [], signer: {} };
}
