// Bitcoin Price Call: One Number, One Case
// Writes one 280-character-max forecast to /output/entry.txt:
// a specific BTC/USD price for 21:00 WIB (14:00 UTC) on 5 December 2026
// plus the reasoning behind it. Text only; no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC $53,250 at 21:00 WIB, 5 Dec 2026. The NSA quantum scare flushed BTC to $50,900 on $2.64B liquidations, daily RSI 26.8 — deeply oversold. The low held and $50k is the floor, so a relief bounce reclaims $53k, the broken range support. Losing $49,500 voids it; then $48,000.";

const chars = [...FORECAST].length;
if (chars < 1 || chars > 280) {
  throw new Error(`forecast must be 1-280 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
