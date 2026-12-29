> License: CC BY 4.0 — see [LICENSE](LICENSE). Code is Apache-2.0.

# Verification policy

Version 1.0 · Maintainer: @reinaldoman

This version states the target behaviour of the verifier. What is implemented today is listed in
`README.md` under *What does not work yet*.

## 1. What this verifier does

Reads the C2PA manifest of an asset and returns four things: whether a
manifest exists, whether the signer chains to a certificate on the C2PA
trust list, whether the content hash matches the signed hash, and the
signing time.

## 2. What it does not do

- Does not decide whether the content is true or false.
- Does not determine origin for assets without a manifest.
- Does not detect third-party watermarks without their detector.
- Does not verify inside platforms, screenshots, or transcoded video.

**Rule:** absence of a manifest is not evidence of anything. It means
provenance is unknown.

## 3. States

| State | Condition | User-facing message |
|---|---|---|
| `valid` | Manifest intact and signer trusted | Known provenance, unaltered since signing |
| `broken` | Manifest present, hash mismatch | Modified after signing |
| `no_credentials` | No manifest | Provenance unknown |
| `unsupported` | Format or transport unreadable | Not verifiable |

States are an API contract. Renaming requires an RFC in `docs/rfc/`.

## 4. Trust model

- Trust resolves against the C2PA trust list.
- The list is cached and refreshed daily; the list version is recorded.
- If refresh fails, the last cached list is used and `stale_trustlist`
  is emitted.
- Unknown signer ⇒ `valid` + `untrusted_signer`.
- Revoked certificate ⇒ `untrusted_signer` + `revoked`.
- Signature outside the certificate validity window ⇒ `out_of_window`.
- **`valid` is never presented as "authentic".**

## 5. Warnings

| Code | When |
|---|---|
| `untrusted_signer` | Signer not on the list, or incomplete chain |
| `revoked` | Certificate revoked |
| `out_of_window` | Signature outside validity window |
| `stale_trustlist` | List not refreshed in over 48 h |
| `url_rewritten` | URL carries transform parameters |
| `screenshot_suspected` | No manifest, no camera EXIF, screen dimensions |
| `format_lossy` | Lossy conversion detected in headers |

Warnings are informational and never change state.

## 6. Evidence panel

Shown when no readable manifest exists. Fixed text:

    Provenance
    [icon] No content credentials

    This file carries no signed manifest. That does not mean it is fake:
    it means nobody recorded who generated it or whether it was modified.

    Indications
    · Camera EXIF: absent
    · Declared software: none
    · Dimensions: 1024 × 1024
    · Compression: recompressed (estimated quality 72%)
    · Reverse search: 14 matches, oldest 2026-03-11

    These indications do not determine origin.

## 7. Retention

- Asset: not stored longer than 24 h.
- State record: 12 months, with hash, timestamp and certificate id.
- Append-only record with hash chaining.

## 8. Limits

20 MB per request · 60 requests/minute per token · 8 s origin timeout.

## 9. Changes

Policy changes are versioned in `CHANGELOG`. API contract changes
require an RFC.
