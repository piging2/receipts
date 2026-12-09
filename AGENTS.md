# AGENTS.md: the map

what this repo is: the public receipts surface. every number carries a
receipt or says pending. the build fails on a stale receipt.

## where things live

- README.md: the human page. linted by H1 through receipts/.
- receipts/: the source chain. one JSON per count. fields: value,
  unit, canonical_value, state, as_of, max_age_days, source,
  source_receipt, receipt_url, sha256.
- src/counts.ts: receipt loading, hashing, freshness. the only
  reader of receipts/ in this shell.
- src/harness.ts: the gates that run in this shell (H1, H4 cap, H5).
- src/counts.test.ts: the tests, including the aged-receipt failure.
- schema.json: the count object contract, versioned.
- card.json: the agent card. endpoint and key are blanks by name.
- CONFORMANCE.md: the run command and expected output.
- KNOWN-BROKEN.md: what is broken, line one first. its dated
  section is the unfinished list; a passed date is a public miss.
- NOT-COMING.md: what we will never build, with reasons. a cave
  is a dated entry there, never a quiet edit.
- CONTRADICTIONS.md: where our own numbers disagree with each
  other, numbered, dated, hashed.
- harness/GATES.md: H1 to H9, wired or blank, with owners.
- .github/workflows/ci.yml: build, test, harness. all three fail
  the build.

## how to add a count

1. write the receipt JSON in receipts/ with a real source and a
   sha256 over the canonical statement in src/counts.ts.
2. set max_age_days to the count's real re-verification cadence.
3. cite the receipt path wherever the number appears.
4. run the harness. if it passes and the number is wrong, that is
   the bug the challenge in the README is paying for.

## fences

- no number without a receipt, no verified without a receipt.
- no live API claim until convergence signs one truth.
- endpoint, key, and suite are blanks until they exist.
