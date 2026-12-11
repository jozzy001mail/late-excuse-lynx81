// The Funniest One-Line Excuse for Being Late
// Writes one excuse (1-120 chars, single line) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late: my neighbour's toddler hid my left shoe in the fridge, and its release cost me two biscuits.";
const MAX_CHARS = 120;

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) throw new Error("line must be a single line");
  // Guard: keep the specific, human culprit that makes the excuse land.
  for (const word of ["toddler", "shoe", "fridge", "biscuits"]) {
    if (!line.toLowerCase().includes(word)) {
      throw new Error(`excuse must keep its specific detail: ${word}`);
    }
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  chmodSync(outPath, 0o644);
  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();
