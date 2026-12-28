import { CallbackSigner, LocalSigner } from '@contentauth/c2pa-node';
import { callbackSigner, localSigner } from './signer.js';
import { signWithKey } from './kms.js';

const ALG = /** @type {import('@contentauth/c2pa-types').SigningAlg} */ ('es256');

// ES256 raw r||s is 64 bytes, fixed. reserveSize must match or the manifest is corrupt.
const RESERVE = 64;

export function localSigner(cert, key) {
  return LocalSigner.newSigner(cert, key, ALG);
}

export function callbackSigner(cert, key) {
  return CallbackSigner.newSigner(
    { alg: ALG, certs: [cert], reserveSize: RESERVE, directCoseHandling: false },
    signWithKey(key)
  );
}

export async function signBuffer(buf, ext, {
  signerId = 'local-1', title, mode = process.env.SIGNER_MODE ?? 'local'
} = {}) {
  const signer = mode === 'callback' ? callbackSigner(cert, key) : localSigner(cert, key);
  if (mode === 'callback') {
    await builder.signAsync(signer, { buffer: buf, mimeType }, { path: outPath, mimeType });
  } else {
    builder.sign(signer, { buffer: buf, mimeType }, { path: outPath, mimeType });
  }
}
