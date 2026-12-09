# contradictions

the places our own system disagrees with itself. numbered, dated,
hashed. the numbering implies a census, and a census implies we are
looking. a contradiction closes only with a receipt showing both
sides agreeing, and the entry stays here after it closes.

## contradiction 1 of N: the queue we priced at 100 held 15,509

dated: 2026-12-09
statement: we priced the mission queue at about 100 missions. the table held 15,509.
hash: sha256:1297010fc86255d516b3111791e31a7cbddf200eb3c8ae567254911f9f19d76a

the estimate came from a read capped at 100 rows, taken as the count.
the table's own count was 15,509. ratio: 155.09 to 1, against us.
the fix was proven, not asserted: two counting forms over 601 sampled
missions agreed 601 of 601, zero differing rows.
receipt: MC-JOURNAL-ROUTE-EQUIVALENCE-PROOF-20261209.md, receipt
1bcda15c (PING Core custody; the proof is the artifact).
state: closed by the proof. the ratio stays published.

## contradiction 2 of N: the registry serves 248 against 254 canonical

dated: 2026-12-09
statement: the registry serves 248 entries. the canonical count is 254.
hash: sha256:688f696c6609cec36f33531a1c0eb99461aa5427b0d17aa3ed3187606bdce659

line one of KNOWN-BROKEN.md. the serving copy also lacks the social
namespace, so nothing signs until both sides are one truth.
receipt: receipts/registry-count.json, sha256
0865ef73b3c096f1e9d8acf724e8c915a02fd5577777c5d7e992856913e9cfa0.
state: open, pending convergence.
