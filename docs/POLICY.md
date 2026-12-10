# Verification policy

States: valid / broken / no_credentials / unsupported.

Absence of a manifest is not evidence of anything.

`validation_status` may appear for an untrusted signer; only a hash or
signature mismatch counts as `broken`.

"Valid" is never presented as "authentic".

Limits: 20 MB, 60 req/min, 8 s origin timeout.
