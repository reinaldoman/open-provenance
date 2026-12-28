# Changelog

All notable changes. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

Nothing yet.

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
