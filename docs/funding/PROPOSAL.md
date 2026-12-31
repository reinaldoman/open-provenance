# Open provenance engine: free C2PA signing and verification for small publishers

> License: CC BY 4.0 — see [../LICENSE](../LICENSE). Code is Apache-2.0.
> v1 · 2026-12-29 · Reinaldo Otalvaro, Colombia

## 1. Summary

Article 50 of Regulation (EU) 2024/1689 has required machine-readable marking of synthetic media
since 2 August 2026, and the grace period for systems already on the market ended on 2 December 2026.
Compliance is locked behind commercial SDKs priced per seat or per call. A fifteen-person publisher
cannot pay either.

Free libraries exist — `c2pa-rs`, `c2patool`, SignUnder, ForensicMark — but none is operable by that
publisher: provisioning, key handling, a fixed state contract and a readable page are left to the
caller. None publishes what survives a resize, a re-encode or a platform upload, so nobody can plan
around it.

This project builds that missing layer: an Apache-2.0 engine that signs assets with C2PA manifests,
applies a soft-binding watermark, verifies integrity, publishes the measurements of what survives
distribution, and serves all of it from a verification page held to WCAG 2.2 AA. The ask is €26,000
over four months.

## 2. Problem

**The obligation is live and the affordable path is missing.** Article 50(2) requires providers of
generative systems to mark outputs in a machine-readable way. Article 50(4) requires deployers to
disclose clearly. The C2PA specification is the mechanism the market has settled on to satisfy the
first. The implementations that come with support and trust services are commercial: per-seat
pricing, per-asset fees, or an enterprise contract. A regional newsroom of fifteen people publishing a
dozen synthetic images a week has no route in.

**Free tooling now covers the operations, not the adoption.** `c2pa-rs` and `c2patool` can sign;
SignUnder goes further and self-hosts the whole path, watermark included; ForensicMark does both in one
hosted call. What none of them gives a fifteen-person newsroom is a way in. SignUnder is a .NET 10,
Rust and Python stack under Docker with no tag and no release. ForensicMark is hosted and capped at ten
combined operations a day. `c2patool` leaves keys, certificates and the meaning of a verification
result to the caller.

**Metadata dies in the distribution chain, and nobody measures it.** CDN rewrite parameters, CMS image
optimisers, format conversion, video transcoding, messaging apps and screenshots all strip manifests.
The published guidance says "sign at the edge" without quantifying which pipelines survive. A publisher
who adopts signing today has no way to know whether their own stack destroys it an hour later. The
result is that small publishers either breach the obligation or stop publishing synthetic imagery.

## 3. What will be built

Four months, four deliverables, each independently verifiable. The stack is Node 22 end to end, the
runtime the target newsrooms already deploy.

Deliverable 2 carries the research component: a controlled study of 20 images across 5 transformations
and 4 formats, executed in CI, published with the engine version and the date. The rest of the work
exists to make that study repeatable by someone else.

1. **Signing engine and manifest model.** Assertion builder over `@contentauth/c2pa-node` for
   `c2pa.actions` and `trainedAlgorithmicMedia`, a `sign(payload) -> signature` interface with a KMS
   adapter, deterministic job identity and an error taxonomy.
2. **Watermark before signing, and the harness.** `c2pa.soft-binding` with an approved algorithm, the
   forced ordering, and the 400-case matrix harness with its fixtures.
3. **Matrix execution and surfaces.** The study executed and published with its method; CLI and HTTP
   service over one core, so they cannot disagree.
4. **Trust list, accessibility, release.** Trust resolution with cache and staleness; WCAG 2.2 AA
   remediation of the verification page; `v0.4.0`.

## 4. Why us

The applicant is a backend engineer with 20 years in Java and Node services, and has shipped and
maintained production systems for telcos, banking, airlines and retail. The prototype below was built
in two weeks, from an empty repository, alone.

It exists and is public, not described. `v0.2.3` is tagged and signed, archived with DOI
[10.5281/zenodo.25737470](https://doi.org/10.5281/zenodo.25737470), at
<https://github.com/reinaldoman/open-provenance>.

- Signing and verification of JPEG and PNG with test certificates, in two modes (local key and
  callback signer ready for KMS).
- Four verification states as a frozen contract: `valid`, `broken`, `no_credentials`, `unsupported`.
- 10 unit and integration tests plus 2 end-to-end tests, green on CI for every push.
- Pinned, checksum-verified toolchain so a fresh clone works with one command.
- Policy, scope, terms, governance and security documents written before the code that needs them.

What is **not** done, stated plainly: no soft binding, no trust-list resolution, no survival matrix, no
production certificate, no conformance claim. Those are precisely what this grant funds.

### Why a second implementation

SignUnder and this project are not duplicative. Two independent implementations of a standard is the
normal condition of a healthy specification, and today the ecosystem has exactly one self-hostable
stack, held by one organisation, in .NET 10, Rust and Python. A newsroom running Node cannot adopt it
without adding three runtimes and a Docker orchestration it does not have, and with no tag and no
release there is nothing to pin.

Beyond the stack: SignUnder publishes no measurement of what survives distribution and states no
accessibility position for its verify page. Those two gaps are what this grant funds, and the results
serve SignUnder's users as much as anyone else's. A maintainer contact is opened before submission.

### Prior art and what is missing

Free implementations already exist, and the nearest commercial one is hosted. Two of the entries below
are dependencies of this project, one is the closest free equivalent and the rest are references. None
of them publishes what survives distribution.

| Implementation | What it does | What it leaves to the caller |
| --- | --- | --- |
| `c2pa-rs` | Rust library, reference implementation of the format, full sign and verify API | No operator layer: no provisioning, no state contract, no page, no measurements |
| `c2patool` | CLI over `c2pa-rs`: sign, verify, inspect | Key and certificate handling; survival data |
| SignUnder | Apache-2.0, self-hostable: C2PA signing with cloud KMS, TrustMark watermark bound into the manifest, PDQ fingerprint, registry and public verify page | No tag or release, .NET 10 plus Rust and Python under Docker, no survival matrix, accessibility unstated |
| ForensicMark | Commercial hosted API, watermark plus C2PA in one call, rate-limited free tier | Self-hosting, no per-call ceiling, survival data |
| Commercial SDKs | Managed signing, trust, conformance support | Cost: per-seat pricing |

The gap is not the format. It is that none of these is operable by a fifteen-person publisher without
someone to build the layer around it, and that none of them publishes what survives distribution. The
funded work is that layer, not the format: the four deliverables in §3, with the format itself taken
from `c2pa-rs` and `c2patool`.

## 5. Why now

The grace period closed on 2 December 2026 and enforcement begins in 2027. Every month without a usable
free implementation is a month a small publisher cannot comply. The prototype is recent enough that the
architecture is still open and cheap to correct, and mature enough that the work is hardening rather
than invention.

## 6. European dimension

**Eligibility first.** The applicant is a natural person resident in Colombia. Colombia appears on
NLnet's own list of Horizon Europe-eligible countries, so the applicant receives 100% of the funds and
the 60% condition is met outright.

The dimension is not only the person. The obligation implemented is European: Article 50 of Regulation
(EU) 2024/1689, live since 2 August 2026. The verification page is held to WCAG 2.2 AA, which the
European Accessibility Act makes binding for the same publishers from a second direction. Validation
targets European deployments: WordPress, Shopware and PrestaShop on the CMS side, European CDN edge
runtimes on the delivery side. The failure modes measured are the ones European publishers hit.
Documentation is published in English; the operator guide also in Spanish, for the Latin American
newsrooms the applicant works with.

**Why this belongs in an internet stack and not in a compliance niche.** Provenance is a trust layer of
the open web, not a hosted product: the manifest travels inside the file, any conforming reader verifies
it, and a W3C community group works on its web binding rather than a vendor owning the roadmap. The
engine is built to be one such reader and to measure where the layer breaks under ordinary distribution.
The deliverable is a library and a published measurement, not a service, and it works with any producer
and any reader.

## 7. Work plan

| Month | Milestone | Verifiable deliverable |
| --- | --- | --- |
| 1 | Signing engine, manifest model, signer interface | `v0.3.0`: signing with `c2pa.actions`, KMS adapter, error taxonomy, tests, decision record of what is reused from `c2pa-rs` and `c2patool` |
| 2 | Watermark before signing, soft binding, harness | `v0.3.1`: forced ordering, `c2pa.soft-binding`, 400-case harness, fixtures |
| 3 | Matrix execution, surfaces | Study published with method and version; CLI and HTTP service over one core |
| 4 | Trust list, accessibility, release | `v0.4.0`: trust resolution with staleness, WCAG 2.2 AA remediation and statement, operator guide |

Progress is reported to NLnet at each milestone. If a milestone slips, the next one moves; scope is
never silently dropped. Three pilot integrations are prepared in month 4 and run after the grant; they
are not a deliverable of this proposal.

## 8. Budget

€26,000 over four months, cost-recovery basis, 6,000 € per person-month.

| Item | Effort | Amount |
| --- | --- | --- |
| Signing engine, manifest model, signer interface | 2.0 pm | 12,000 € |
| Watermark, soft binding, matrix harness and execution | 1.0 pm | 6,000 € |
| Surfaces, trust list, accessibility, release | 0.5 pm | 3,000 € |
| Accessibility remediation and statement | — | 800 € |
| External security audit and remediation | — | 3,200 € |
| Infrastructure, test certificates, CI | — | 1,000 € |
| **Total** | **3.5 pm** | **26,000 €** |

Restack offers accessibility and security audits through its support services, so the accessibility line
covers remediation and the public statement rather than the audit itself, and is deliberately small. The
security line covers an independent audit plus the fixes.

€6,000 per person-month is below European freelance rates for a senior engineer and roughly half what a
European consultancy would invoice. The cost base is Colombian, which is why four months fits in
€26,000.

Grants are not paid up front, so the budget follows the milestones in §7. Each month releases its own
work:

| Milestone | Amount |
| --- | --- |
| 1 | 7,000 € |
| 2 | 7,000 € |
| 3 | 6,300 € |
| 4 | 5,700 € |

If the grant is cut, the last milestone is cut first; quality of the rest is unchanged.

## 9. Licences

Code Apache-2.0, documentation CC BY 4.0. No closed layer: client configuration lives in a private
repository that is not an architectural dependency. Everything the grant produces is published, and the
study is published open access with its raw fixtures.

## 10. Maintenance

Five years from the final release of this grant. Releases follow the roadmap; security reports are
answered within 72 hours and fixed within the disclosure window defined in `SECURITY.md`. If the
maintainer becomes unavailable, the last release is archived with DOI and the governance file names
the succession rule.

Maintenance is funded by service work on the same code — accessibility audits and provenance audits
sold to the publishers who adopt it — so the engine does not depend on a renewal of this grant.

## 11. Concurrent funding

See [CONCURRENCY.md](CONCURRENCY.md). No application has been submitted elsewhere yet; scopes are
disjoint and no deliverable is funded twice.

## 12. Out of scope

Video beyond format detection, screenshot survival, proprietary detector integration, legal advice,
and applying for the C2PA Conformance Program on the applicant's behalf. Also out of scope:
reimplementing the C2PA format, the `c2pa-rs` API or a COSE stack, which the project consumes instead.
Pilot integrations and the 1.0.0 release fall outside this proposal.
