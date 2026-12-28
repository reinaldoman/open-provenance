# open-provenance

A free C2PA signing and verification engine for small publishers.

Verification returns one of four states: `valid` · `broken` · `no_credentials` · `unsupported`.

[Policy](docs/POLICY.md) · [Interop](docs/INTEROP.md) · [Scope](docs/SCOPE.md) · [Terms](docs/TERMS.md)

## Why

Article 50 of Regulation (EU) 2024/1689 has required machine-readable marking of synthetic media
since 2 August 2026. The grace period for systems already on the market ended on 2 December 2026.
Implementation is currently locked behind commercial SDKs with per-seat pricing, which a
fifteen-person publisher cannot afford.

This project is the free alternative. It is Apache-2.0 and has no closed parts.

## What works today

- Signing a JPEG or PNG with a C2PA manifest carrying `c2pa.actions` and
  `digitalSourceType: trainedAlgorithmicMedia`.
- Verification that distinguishes tampering from absence of credentials.
- A CLI and an HTTP endpoint for both operations.
- Deterministic `jobId` (`sign:<sha256>`) so a retried request cannot double-sign.

## What does not work yet

- `c2pa.soft-binding` is not asserted. The watermark module and the survival matrix land in v0.3.0.
- Trust resolution is not wired. Every signer currently reports `untrusted_signer` by omission.
- Certificates are the test pair in `tests/fixtures/signer/`. They are not trusted by any verifier.
- Conformant signing is not claimed and the C2PA Conformance Program has not been applied for.
- `webp`, `avif` and video are accepted by the MIME allowlist but only JPEG and PNG are tested.

## Quick start

```bash
npm install
npm test
npm run sign -- tests/fixtures/unsigned.jpg
npm run verify -- signed-unsigned.jpg