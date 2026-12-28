import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export type ClaimState = "verified" | "pending";

export interface CountReceipt {
  id: string;
  value: number;
  unit: string;
  canonical_value: number | null;
  state: ClaimState;
  as_of: string;
  max_age_days: number;
  source: string;
  source_receipt: string;
  receipt_url: string;
  sha256: string;
}

// The canonical statement seals the claim (the numbers and their
// state). as_of is deliberately NOT sealed: freshness is H1's date
// check, and an as_of edit is a visible act in git history, which is
// what the scoreboard and the hostile clause police.
export function canonicalStatement(r: Omit<CountReceipt, "sha256">): string {
  return [
    r.id,
    String(r.value),
    r.unit,
    r.canonical_value === null ? "none" : String(r.canonical_value),
    r.state,
  ].join(" | ");
}

export function hashReceipt(r: Omit<CountReceipt, "sha256">): string {
  return createHash("sha256").update(canonicalStatement(r)).digest("hex");
}

export function loadReceipt(path: string): CountReceipt {
  const raw = JSON.parse(readFileSync(path, "utf8")) as CountReceipt;
  const { sha256, ...rest } = raw;
  if (hashReceipt(rest) !== sha256) {
    throw new Error(`receipt ${raw.id}: sha256 does not match its statement`);
  }
  return raw;
}

export function ageInDays(r: CountReceipt, now: Date): number {
  const asOf = new Date(`${r.as_of}T00:00:00Z`).getTime();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.floor((today - asOf) / 86_400_000);
}

export function isFresh(r: CountReceipt, now: Date): boolean {
  const age = ageInDays(r, now);
  return age >= 0 && age <= r.max_age_days;
}

// H1 inventory floor: an empty receipts directory proves nothing and
// must fail, never pass. The floor is a named constant so a future
// larger inventory raises it in the open.
export const MIN_RECEIPTS = 1;

export function inventoryFailure(files: string[]): string | null {
  if (files.length < MIN_RECEIPTS) {
    return `H1 inventory: ${files.length} receipt files, minimum is ${MIN_RECEIPTS}; an empty inventory passes nothing`;
  }
  return null;
}
