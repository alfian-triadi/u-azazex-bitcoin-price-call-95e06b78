import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Call: One Number, One Case (make.fun)
// Writes one short forecast — a single BTC/USD price for 21:00 WIB
// (14:00 UTC) on 5 December 2026, plus the reasoning behind it — to
// /output/entry.txt. The text is fixed: the call below was formed from
// the market as of 4 Dec 2026 ~08:15 UTC, when BTC traded near $50,480
// after a -12% flush on US quantum-encryption warnings.
//
// The case, in short: the flush to $50,730 cleared $2.64B of
// liquidations and the low held, so an oversold bounce retraces 23.6%
// of the $59,640-$50,730 drop ($50,730 + 0.236 x $8,910 = $52,833,
// rounded to $52,850). A break below $50,700 voids the call; the
// $54,345 daily pivot caps the upside.
const ENTRY =
  "BTC $52,850 at 21:00 WIB, 5 Dec 2026. The -12% quantum-scare flush to $50,730 cleared $2.64B of liquidations and the low held; an oversold bounce retraces 23.6% of the $59,640-$50,730 drop to $52,850. Below $50,700 voids it; $54,345 pivot caps upside.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
