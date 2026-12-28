import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { inventoryFailure, isFresh, loadReceipt, type CountReceipt } from "./counts.js";

// H1: every receipt carries a source, a receipt URL, and an as_of inside
// its own freshness window. A stale receipt fails the build.
// H5: a claim marked verified without a receipt is an error. In this
// shell every claim rides a receipt file, so H5 reduces to: the state
// field is one of the two named states and the hash matches (loadReceipt
// throws otherwise).
// H4-lite: AGENTS.md stays under 120 lines. The full path check is
// Core's hardening pass; the line cap is enforced here.

const root = process.cwd();
const failures: string[] = [];

const receiptsDir = join(root, "receipts");
const receiptFiles = readdirSync(receiptsDir).filter((f) => f.endsWith(".json"));
const inv = inventoryFailure(receiptFiles);
if (inv) failures.push(inv);
for (const file of receiptFiles) {
  let r: CountReceipt;
  try {
    r = loadReceipt(join(receiptsDir, file));
  } catch (e) {
    failures.push(`H1 ${file}: ${(e as Error).message}`);
    continue;
  }
  if (!r.source || !r.receipt_url) {
    failures.push(`H1 ${r.id}: missing source or receipt_url`);
  }
  if (!isFresh(r, new Date())) {
    failures.push(
      `H1 ${r.id}: STALE. as_of ${r.as_of} is outside its ${r.max_age_days} day window. Re-verify the count and re-mint the receipt, or mark the claim pending with a fresh receipt.`
    );
  }
  if (r.state !== "verified" && r.state !== "pending") {
    failures.push(`H5 ${r.id}: state "${r.state}" is not a named state`);
  }
}

const agents = readFileSync(join(root, "AGENTS.md"), "utf8");
const lineCount = agents.split("\n").length;
if (lineCount >= 120) {
  failures.push(`H4 AGENTS.md: ${lineCount} lines, cap is under 120`);
}

if (failures.length > 0) {
  console.error("HARNESS FAIL");
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}
console.log("HARNESS PASS: H1 freshness, H4 map cap, H5 named states");
