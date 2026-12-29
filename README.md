# open-provenance
[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25727563-blue)](https://doi.org/10.5281/zenodo.25727563)

A free C2PA signing and verification engine for small publishers.

Verification returns one of four states: `valid` · `broken` · `no_credentials` · `unsupported`.

[Policy](docs/POLICY.md) · [Interop](docs/INTEROP.md) · [Scope](docs/SCOPE.md) · [Terms](docs/TERMS.md)

## Why

Article 50 of Regulation (EU) 2024/1689 has required machine-readable marking of synthetic media
since 2 August 2026. The grace period for systems already on the market ended on 2 December 2026.

Free implementations exist: `c2pa-rs`, the `c2patool` binary, SignUnder and ForensicMark. The format
is not the problem. The closest of them, SignUnder, is a .NET, Rust and Python stack with no release;
ForensicMark is hosted and rate-limited. The missing layer is the one between those libraries and a
fifteen-person publisher: provisioning that survives a reinstall, key handling that does not need a PKI
engineer, a fixed set of verification states, and a page a non-specialist can read. Nobody publishes
what survives a resize, a re-encode or a platform upload, so nobody can plan around it.

This project is that layer. It consumes `c2patool` and `@contentauth/c2pa-node` instead of
reimplementing the format, and it publishes the survival measurements the libraries leave out.
Apache-2.0, no closed parts. Sustained by paid accessibility and provenance audits; the engine stays
free.

## What works today

- Signing a JPEG or PNG with a C2PA manifest carrying `c2pa.actions` and
  `digitalSourceType: trainedAlgorithmicMedia`.
- Verification that distinguishes tampering from absence of credentials.
- A CLI and an HTTP endpoint over the same core.
- Deterministic `jobId` (`sign:<sha256>`) so a retried request cannot double-sign.

## What does not work yet

- `c2pa.soft-binding` is not asserted. The watermark module and the survival matrix land in v0.3.0:
  scoped, but frozen until the current funding round closes. This is the load-bearing release.
- Trust resolution is not wired. Signers report `untrusted_signer` by omission, not by lookup.
- Certificates are the test pair in `tests/fixtures/signer/`, trusted by no verifier.
- Conformant signing is not claimed; the C2PA Conformance Program has not been applied for.
- `webp`, `avif` and video pass the MIME allowlist but only JPEG and PNG are tested.

## Quick start

```bash
npm install
npm test
npm run sign -- tests/fixtures/unsigned.jpg
npm run verify -- signed-unsigned.jpg
```

`npm install` provisions a version-pinned `c2patool` into `node_modules/.cache`, verified against
`c2patool.lock.json`. Nothing to install by hand.

## HTTP service

```bash
cp .env.example .env          # set TOKEN
npm run dev
curl -X POST --data-binary @tests/fixtures/signed.jpg \
  -H "x-token: $(grep -oP '(?<=^TOKEN=).*' .env)" \
  -H 'content-type: image/jpeg' \
  'http://localhost:3000/v1/verify?ext=jpg'
```

`POST /v1/verify?ext=<ext>` returns `200` with the state for any readable asset, `400` without
`ext`, `401` with a wrong token. The state is a datum, not an error, so it travels with `200`.

## Requirements

- Node 22.23.4+ on the 22 line, 24.22.1+ on 24, 26.12.1+ on 26. The binding needs a patched release.
- No system `c2patool` needed. Set `C2PATOOL_PATH` to use one, or `C2PATOOL_OFFLINE=1` to fail
  instead of downloading.
- arm64 Linux has no prebuilt `c2patool` asset: build from source or set `C2PATOOL_PATH`.
- No project domain yet. Hosted preview: https://open-provenance.vercel.app

## Architecture

`src/verify/verify.js` decides the state. `src/verify/c2patool.js` is the only seam to the binary and
is meant to be replaced wholesale when the read path moves to the SDK. `src/sign/` builds and signs
manifests. `src/api/` and `src/cli/` are thin surfaces over the same core, so they cannot disagree.

States are an API contract. Renaming one requires an RFC in `docs/rfc/`.

## Conformance status

| Item | Status |
| --- | --- |
| C2PA conformant signing | not claimed |
| Conformance Program | not applied |
| Signing module | implemented, test certificates only |
| Soft binding | not implemented |
| Trust list | not implemented |

## Roadmap

- v0.2.x — done: signing, external signer interface, pinned tooling.
- v0.3.0 — the load-bearing release: watermark before signing, `c2pa.soft-binding`, survival matrix.
- v0.4.0 — CLI, HTTP service, trust list with cache and staleness.
- v1.0.0 — WCAG 2.2 AA verification page, external security audit, three pilot integrations.
- v1.1.0 — `sidecar_match` per RFC 0001.

## Security

Report privately through GitHub security advisories. Policy, scope and disclosure window in
[SECURITY.md](SECURITY.md). Never commit keys other than the test pair.

## Contributing and governance

[GOVERNANCE.md](GOVERNANCE.md) describes how changes are decided. Contract changes need an RFC.

## License

Code is Apache-2.0; see [LICENSE](LICENSE) and [NOTICE](NOTICE).
Documentation is CC BY 4.0; see [docs/LICENSE](docs/LICENSE).
