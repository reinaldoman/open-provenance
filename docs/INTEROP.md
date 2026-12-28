> License: CC BY 4.0 — see [LICENSE](LICENSE). Code is Apache-2.0.

# Interoperability with vendor marks

## 1. Position

This engine does not replace C2PA, SynthID, or any vendor watermark.
It does three things they do not:

1. Verify **across** assets signed by different providers.
2. Measure and publish **what survives** the distribution chain.
3. Manage trust, keys and evidence on the client side.

## 2. Division of labour

| Layer | Owner | Our part |
|---|---|---|
| Generation and in-origin marking | Model provider | Read their manifest |
| Provenance format | C2PA | Full, conformant implementation |
| Proprietary watermark detection | Provider | Delegate to their detector |
| Survival in distribution | Nobody | Matrix and edge signing |
| Trust judgement | Nobody | Trust list and public policy |

## 3. Vendor marks

- If a provider exposes a detector, it is integrated as an extra source
  and labelled with the provider name. The result is an indication, never
  a state.
- If no detector is exposed, the mark is reported as "not checkable".
- The matrix records which vendor mark the original carried.

## 4. Hash recovery

When the manifest is lost, the sidecar registry allows lookup by `sha256`
and by perceptual hash. A match against a signed original returns
`sidecar_match` with the original signer and date.

`sidecar_match` is **not** `valid`: it indicates a match with a known
original, not integrity of the queried file.

## 5. Conformance path

1. Test certificates and the `c2pasign.com` sandbox.
2. CA certificate in the client's name for production.
3. C2PA Conformance Program: security requirements, interoperability
   testing, record id.
4. With a record id: free CA tier and zero-cost certificates.
5. Hardening: KMS/HSM, dual control, external audit.

## 6. What is not claimed

- That AI is detected. Provenance is verified.
- That trust judgement is interoperable: each verifier sets its own.
- That a missing vendor mark means non-AI.
