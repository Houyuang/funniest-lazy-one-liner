// The Funniest Lazy One-Liner — make.fun entry program.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback
// /output/entry.txt) and prints the exact same bytes to stdout.
// Node standard library only. No network calls. Deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I set my alarm for 5 AM to 'seize the day,' hit snooze 14 times, and seized the blanket instead.";

// 96 chars, 96 bytes (ASCII only), no trailing newline — the file the
// program writes must be byte-identical to the text it prints.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Self-check: the bytes on disk must equal the bytes printed to stdout.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  console.error("main.ts: written entry.txt does not match ENTRY");
  process.exit(1);
}
process.stdout.write(ENTRY);
