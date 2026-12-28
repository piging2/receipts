# known broken

line one is the one that matters.

1. **the registry fork.** the serving registry answers 248 entries
   against 267 canonical (re-read 2026-12-27; the census cited
   below read 254 on 2026-12-09), and the social namespace is absent from the
   serving copy. a signed endpoint that signs the wrong copy is worse
   than no endpoint, so nothing signs until it is one truth.
   evidence: receipts/registry-count.json (PING Core G Brain census,
   2026-12-09, receipt 291403ca). state: pending convergence.

2. **the counter that lied.** a local usage counter for a pooled API
   ran ahead of the provider accounts it claimed to measure; the
   accounts govern and the counter did not. caught by reconciliation
   against the accounts themselves, 2026-12-07 to 2026-12-08.
   evidence: the pool usage counter read against the three
   provider accounts' own readings, desk reconciliation,
   2026-12-07 to 2026-12-08.
   state: counter retired as a source of truth.

3. **seven failed audit drafts.** the audit wave's run 2 failed
   seven drafts; run 3 re-ran all seven to completion the same
   morning (16 of 16), so they stand here as failed-then-landed
   history, which is the honest form. three died on provider 429s
   (google/gemma-4-31b-it:free): F-3f6b988b, F-760e747f, F-eb61a2cf.
   four returned empty (UNIT_FAILED_EMPTY, on recursive/flint and
   meta/muse-ember free routes): F-60d2aeab, F-c696a0aa, S1-F-05,
   F-ed707b0d. evidence: staging/efficiency-audit-wave1/
   wave-identity.log and the landed drafts at
   staging/efficiency-audit-wave1/out/identity/ (PING Core custody).
   state: landed on re-run; the failures stay on this page.

## unfinished, dated

items we owe, each with a date. a date that passes with its item
still open is a public miss and gets printed as one, here, not
explained away. where no completion date exists, the review date is
when this section is re-read and every open row is re-dated in the
open.

| item | entered | date | state |
| --- | --- | --- | --- |
| first daily re-mint lands in receipts/ | 2026-12-09 | due 2026-12-10 | open |
| registry convergence, 248 serving to 267 canonical | 2026-12-09 | review 2026-12-16 | open |
| signed endpoint, gated on convergence | 2026-12-09 | review 2026-12-16 | open |
| conformance suite, its own repo, second language | 2026-12-09 | review 2026-12-16 | open |
| harness gates H3, H6, H7, H8 and the H4 path leg | 2026-12-09 | review 2026-12-16 | open |
| the demo video: fork, age the receipt, watch CI fail | 2026-12-09 | review 2026-12-16 | open |
| the graveyard stands unopened: its first stone must be this repo's own retired artifact; the internal candidate is estate stack code and the license boundary forbids publishing it here | 2026-12-09 | review 2026-12-16 | open |
