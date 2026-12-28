# Security policy

## Reporting

Report through GitHub private vulnerability reporting: **Security** tab, then *Report a vulnerability*.
Acknowledgement within 72 hours. Disclosure window of 90 days, or sooner by agreement.

No project mailbox exists yet; `security@open-provenance.dev` is planned with the domain.

## Scope

The signing path, the manifest builder, the trust list loader and the HTTP surface.

Out of scope: the test certificate pair in `tests/fixtures/signer/`, and anything under `secrets/`.

## Never commit

Private keys other than the test pair, `.env`, anything in `secrets/`.

## Supported versions

Only the latest tagged release is supported. There are no backports before v1.0.0.
