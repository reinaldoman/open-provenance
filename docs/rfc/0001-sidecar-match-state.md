# RFC 0001 — `sidecar_match` as a fifth state

> License: CC BY 4.0 — see [../LICENSE](../LICENSE). Code is Apache-2.0.

- Status: proposed
- Author: @reinaldoman
- Requires: `docs/POLICY.md` 1.1 on acceptance

## Problem

`docs/INTEROP.md` describes `sidecar_match`: a manifest has been stripped, but the asset matches a
known signed original by sha256 or perceptual hash. `docs/POLICY.md` defines states as a contract and
lists four. A fifth state exists in prose but not in the contract.

## Proposal

Add `sidecar_match` to `STATES` and to POLICY. It reports the original signer and signing date. It is
never presented as `valid`: it proves a match with a known original, not the integrity of the
consulted file.

## Acceptance criteria

- `src/verify/states.js` exports five states.
- Registry lookup by sha256 and by perceptual hash with Hamming distance ≤ 6.
- A test per path: exact match, near match, no match.
- POLICY bumped to 1.1 with the retention and wording rules.

## Alternatives

Folding it into `no_credentials` plus a warning. Rejected: clients branch on state, and a warning does
not let them distinguish "unknown" from "we know this file".
