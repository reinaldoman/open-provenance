import { CallbackSigner, LocalSigner } from '@contentauth/c2pa-node';
import { signWithKey } from './kms.js';

// @contentauth/c2pa-types declares "Es256"; the Rust binding only accepts lowercase.
const ALG = /** @type {import('@contentauth/c2pa-types').SigningAlg} */ ('es256');

// The reserve is the whole COSE_Sign1 placeholder box, not the signature:
// the x5chain certs + raw ES256 r||s (64) + header, tag and length overhead.
const RAW_SIG = 64;
const COSE_OVERHEAD = 256;

export function localSigner(cert, key) {
  return LocalSigner.newSigner(cert, key, ALG);
}

export function signerConfig(cert) {
  return {
    alg: ALG,
    certs: [cert],
    reserveSize: (cert?.length ?? 0) + RAW_SIG + COSE_OVERHEAD,
    directCoseHandling: false
  };
}