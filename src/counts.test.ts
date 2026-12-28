import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  hashReceipt,
  inventoryFailure,
  isFresh,
  loadReceipt,
  type CountReceipt,
} from "./counts.js";

const base = {
  id: "registry-serving-vs-canonical",
  value: 248,
  unit: "registry entries serving",
  canonical_value: 254,
  state: "pending" as const,
  as_of: "2026-12-09",
  max_age_days: 0,
  source: "PING Core G Brain census, 2026-12-09",
  source_receipt: "GBRAIN-CENSUS-20261209 receipt 291403ca",
  receipt_url:
    "https://github.com/piging2/receipts/blob/main/receipts/registry-count.json",
};

test("a receipt loads when its hash matches its statement", () => {
  const dir = mkdtempSync(join(tmpdir(), "ledger-"));
  const path = join(dir, "r.json");
  writeFileSync(path, JSON.stringify({ ...base, sha256: hashReceipt(base) }));
  const r = loadReceipt(path);
  assert.equal(r.value, 248);
  assert.equal(r.state, "pending");
});

test("a tampered receipt fails its hash", () => {
  const dir = mkdtempSync(join(tmpdir(), "ledger-"));
  const path = join(dir, "r.json");
  const bad: CountReceipt = { ...base, value: 249, sha256: hashReceipt(base) };
  writeFileSync(path, JSON.stringify(bad));
  assert.throws(() => loadReceipt(path), /sha256 does not match/);
});

test("freshness: a daily count is fresh on its as_of day and stale one day later", () => {
  const r = { ...base, sha256: "" } as CountReceipt;
  assert.equal(isFresh(r, new Date("2026-12-09T12:00:00Z")), true);
  assert.equal(isFresh(r, new Date("2026-12-10T12:00:00Z")), false);
});

test("freshness: a future as_of is not fresh (negative age fails the lower bound)", () => {
  const r = { ...base, sha256: "" } as CountReceipt;
  assert.equal(isFresh(r, new Date("2026-12-08T12:00:00Z")), false);
});

test("inventory: an empty receipts directory fails, one receipt passes", () => {
  assert.match(inventoryFailure([]) ?? "", /minimum is 1/);
  assert.equal(inventoryFailure(["registry-count.json"]), null);
});
