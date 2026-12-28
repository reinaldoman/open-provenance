# Security policy

## Reporting

Email `security@open-provenance.dev`. Acknowledgement within 72 hours. Disclosure window of 90 days,
or sooner by agreement.

A PGP key is published with the first tagged release; until then, report in plain text and ask for a
key exchange if the report is sensitive.

## Scope

The signing path, the manifest builder, the trust list loader and the HTTP surface.

Out of scope: the test certificate pair in `tests/fixtures/signer/`, and anything under `secrets/`.

## Never commit

Private keys other than the test pair, `.env`, anything in `secrets/`.

## Supported versions

Only the latest tagged release is supported. There are no backports before v1.0.0.
