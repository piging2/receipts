# known broken

line one is the one that matters.

1. **the registry fork.** the serving registry answers 248 entries
   against 254 canonical, and the social namespace is absent from the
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
