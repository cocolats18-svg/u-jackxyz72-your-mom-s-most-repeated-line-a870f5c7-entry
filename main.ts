import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The sentence my mom has repeated ten thousand times, word for word:
// the dinner-table warning, the kitchen-closes rule, and the midnight
// noodles clause, all delivered in a single breath before she walks away.
const entry =
  "I'm not running a restaurant — eat what's on the table or wait till breakfast, and don't come knocking at midnight for noodles.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
