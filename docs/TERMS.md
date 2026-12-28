> License: CC BY 4.0 — see [LICENSE](LICENSE). Code is Apache-2.0.

# Terms of service

Version 0.2 · applies to the hosted verification service and to paid implementation work.
Not legal advice.

## What the engine does

The engine reports the provenance of a file that carries a readable C2PA manifest. It returns a
state, a signer and an integrity result. It does **not** determine whether the content is true, and
absence of a manifest proves nothing.

## Hosted service

- Assets are held for 24 hours and then deleted. State records are kept for 12 months in an
  append-only log with a hash chain.
- Limits: 20 MB per request, 60 requests per minute per token, 8-second origin timeout.
- Availability target: 99% monthly, measured over calendar months, excluding announced maintenance.
- The service is offered as-is. No SLA credit is granted before v1.0.0.

## Paid work

- Diagnostic: fixed price, paid 100% in advance, delivered as a written report within 48 hours.
- Implementation: 50% on signature, 50% on delivery. Maximum three concurrent projects.
- Retainer: monthly, cancellable with 30 days' notice, support window of 48 hours by email.
- Prices exclude taxes. Invoices are due on receipt; no payment terms beyond 30 days.

## Support

Email only. One business-day acknowledgement for paid engagements, best effort otherwise.

## Intellectual property

The engine stays Apache-2.0. Generic components built during client work remain in the public
repository. Client-specific configuration, credentials and content stay with the client.
The client receives a non-exclusive, perpetual licence to use delivered work.

## Warranty and liability

No warranty of fitness for a particular purpose. No guarantee that a manifest survives a given CDN,
CMS, messaging app or screenshot. Aggregate liability is capped at the fees paid in the twelve
months preceding the claim.

## Exclusions

Out of scope unless agreed in writing: platforms that strip metadata, screenshots, re-encoded
video, formats outside the published matrix, legal advice, obtaining the signing certificate,
changes to a CMS outside the agreed integration.

## Data protection

The client remains the controller of personal data in assets it submits. Processing is limited to
what verification requires. Sub-processors are listed on request.

## Termination

Either party may terminate for convenience with 30 days' notice. Work delivered and accepted is
payable. Hosted access ends at termination; the engine remains available to self-host under
Apache-2.0.

## Changes

Terms may change with 30 days' notice by commit to this file. The version and date above identify the applicable text.