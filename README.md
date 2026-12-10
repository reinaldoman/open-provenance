# open-provenance

Open C2PA signing and verification engine.

States: valid · broken · no_credentials · unsupported

[Policy](docs/POLICY.md) · [Interop](docs/INTEROP.md) · [Scope](docs/SCOPE.md)

## Quick start
npm ci
npm run verify tests/fixtures/unsigned.jpg
npm run dev

## Requirements

- Node 22
- c2patool >= 0.27 (on PATH)

## Conformance status

- C2PA: conformant signing not yet claimed. Test certificates only.
- Conformance Program: not applied.
- Signing module: planned for v0.2.0.
