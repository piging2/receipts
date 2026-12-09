# conformance

the run:

```
npm ci
npm run build
npm test
npm run harness
```

expected output on a fresh tree: build clean, all tests pass, and the
harness prints `HARNESS PASS: H1 freshness, H4 map cap, H5 named states`.

expected failure, the one the README challenge pays for: set the
`as_of` in receipts/registry-count.json one day further back and
`npm run harness` exits 1 with an H1 STALE line naming the count.

the full suite (signature verification against a published key, the
cold-agent one-pass read, H9) lands with the signed endpoint and is a
blank in harness/GATES.md until then.
