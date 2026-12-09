# gates H1 to H9

every gate is a build failure, not a document. wired means it runs in
this repo's CI today. blank means named, dated, and owed, with the
owner on the row.

| gate | rule | state | owner |
| --- | --- | --- | --- |
| H1 | every receipt carries a source, a receipt URL, and an as_of inside its freshness window | wired (src/harness.ts) | Website shell, Core hardens |
| H2 | every dependency pinned to a content hash, no ranges | wired by package-lock.json integrity hashes; exact versions in package.json | Website shell, Core hardens |
| H3 | every manifest server carries a source URL and a hash, and the source resolves | blank: no manifest ships in phase 0 | Core |
| H4 | AGENTS.md under 120 lines, every path it points to exists | line cap wired (src/harness.ts); path resolution blank | Core |
| H5 | every public claim carries verified or pending; verified without a receipt is an error | wired for receipts (named states, hash match) | Website shell, Core hardens |
| H6 | a schema change without a version bump and a migration note fails | blank: schema.json is at 1.0.0, first change opens the gate | Core |
| H7 | secret scan, full history | blank in shell; CI secret scanning turns on with the first external contributor | Core |
| H8 | SBOM regenerated on every release and diffed against the last | blank: no release yet | Core |
| H9 | a cold agent reaches a verified read in one pass on AGENTS.md alone, the run logged | blank until the signed endpoint exists | Core |
