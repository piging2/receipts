<div align="center">

**Every claim carries a receipt, or says pending.**

[pingfyd.com](https://pingfyd.com) · [pingfyd-runtime](https://github.com/ngesk2/pingfyd-runtime) · [Sponsor](https://github.com/sponsors/piging2)

</div>

# Receipts

**our readme fails the build when it lies.**

every claim in this repo has a receipt or says pending.
the build fails if a receipt goes stale.
our own worse number is in the API like everything else: 248 registry
entries serving against 254 canonical. pending, and named.
(receipt: receipts/registry-count.json)

## break it

1. fork this repo.
2. open receipts/registry-count.json and age the `as_of` by one day.
3. push.
4. watch CI fail on H1.

if it does not fail, that is a caught claim: open an issue and we owe a
public fix and a credit line in this README.

## what would prove us wrong

the hostile clause. any one of these, shown by anyone, and the claim on
this page is wrong:

- a claim passing H1 with no receipt behind it
- a receipt URL that 404s while the build is green
- a signature verifying against the wrong key
- a pending state older than thirty days with no re-verification

## scoreboard

starts red on purpose.

| line | value | state |
| --- | --- | --- |
| days since our last stale claim | 0 (the registry fork below was caught today) | pending |
| registry entries serving | 248 | pending |
| registry entries canonical | 254 | pending |
| claims caught by outsiders | 0 | verified count of a public record: the issue tracker |
| outsider tries | 0 | verified count of a public record: the issue tracker |

the figures 248 and 254 are paste figures until capture verifies them.
they are labelled pending everywhere they appear, including here.

## the endpoint

pending. no live API is claimed until registry convergence signs one
truth: 248 serving becomes 254 canonical, with the equivalence proof
published. wave one is the standard and this repo. the API is wave two.

## blanks

a blank is a promise. empty rows stay visible until they are filled.
a blank can be claimed by a stranger: one claim per name, dated, by
pull request. claims land in this table, not in an inbox.

| slot | named | claimed by | claimed on | state |
| --- | --- | --- | --- | --- |
| signed endpoint | 2026-12-09 | unclaimed | | blank until convergence |
| signing key fingerprint | 2026-12-09 | unclaimed | | blank, PING Core mints |
| conformance suite, second language | 2026-12-09 | unclaimed | | blank, phase 1 |
| playground | 2026-12-09 | unclaimed | | blank, wave 2 |
| badge with live state | 2026-12-09 | unclaimed | | blank, wave 2 |

## license

code: Apache-2.0 (LICENSE). schemas and registry data: CC0 1.0.
the core backend this surface reads from is not in this repo and is
not covered by either.

## verify us without trusting us

`npm ci && npm run build && npm test && npm run harness`
CONFORMANCE.md carries the run and the expected output.

## Support the work

We build in the open, and we welcome support so we can keep helping the open source ecosystem. A star or sponsorship goes a long way.

**[Sponsor PingFyd](https://github.com/sponsors/piging2)** · **[pingfyd.com](https://pingfyd.com)**
