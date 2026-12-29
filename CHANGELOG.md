# Changelog

All notable changes. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed
- Prior art narrowed and made accurate: SignUnder is self-hostable and does watermarking, fingerprinting
  and registry; ForensicMark is a commercial hosted API with a rate-limited free tier. The remaining gap
  is adoption, distribution and survival measurement, not the operations.

## [0.2.3] - 2026-12-29

### Changed
- Documentation repositioned against the existing free C2PA libraries (`c2pa-rs`, `c2patool`,
  SignUnder, ForensicMark). The claim is now the operable layer around them and the publisher of
  survival measurements, not the first free implementation.
- `README.md` §Why rewritten; `v0.3.0` marked as the load-bearing release in the roadmap.
- Landing page names the prior art.
- DOI badge moved to the concept DOI, which survives versioning.

### Added
- `docs/funding/PROPOSAL.md`, the NLnet Restack application.
- `docs/funding/CONCURRENCY.md`, the concurrent-funding declaration.

## [0.2.2] - 2026-12-28

### Added
- Landing page at `public/index.html`.
- Private security channel and disclosure window in `SECURITY.md`.
- RFC 0001, the `sidecar_match` state.

### Changed
- Documentation licensed CC BY 4.0 in `docs/LICENSE`.

## [0.2.1] - 2026-12-28

### Added
- C2PA signing with `LocalSigner`, `c2pa.actions` and `trainedAlgorithmicMedia`.
- Pinned `c2patool` provisioning with checksum verification, offline mode and `C2PATOOL_PATH` override.
- Usage guards in both CLIs; first end-to-end test of `/v1/verify`.

### Changed
- `docs/TERMS.md` rewritten: scope, support, payment, liability cap.

### Known gaps
- `c2pa.soft-binding` not asserted.
- Trust list not wired; certificates are test-only.
