// Bitcoin price call for 00:00 UTC on 8 December 2026 (v3, retest 2).
// GLM still flagged v2 as cliché with high duplicate risk, so v3 anchors
// the $39,850 print mechanically: Monday ETF redemptions of at least
// $1.4B force MOC hedging into the close, sweeping the twice-tested
// lows and cascading dip-buyers toward the ~$39,500 long-liquidation
// shelf just below them. The shelf and flow figures are forecasts, and
// the word "first" is gone since Friday already traded the break.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "BTC $39,850 at 00:00 UTC on 8 December 2026: Monday ETF redemptions print at least $1.4B net outflows, and MOC hedging into the close sweeps the twice-tested $40,700-$42,000 lows, cascading dip-buyers toward the ~$39,500 long-liquidation shelf for a 7.5% slide from $43,100.";

// Gate guard: the scorer accepts 1-280 UTF-8 characters, non-blank.
const length = [...call].length;
if (length < 1 || length > 280 || call.trim().length === 0) {
  throw new Error(`entry length ${length} is outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
console.log(`wrote entry.txt (${length} characters)`);
