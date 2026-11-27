import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The gate for this bounty: /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, and not only whitespace. Validate before writing
// so a bad line fails loudly here instead of silently failing the gate.
function validateEntry(line: string): void {
  // Count code points, not UTF-16 units, so the check matches the
  // gate's character count even for non-ASCII text.
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 199) {
    throw new Error(
      `Entry must be 1-199 characters, got ${charCount}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
}

// One line, written by hand: a text to a crush where autocorrect swaps
// one innocent word for a wildly wrong one. The wrong word ("fungus")
// is the whole surprise — it lands on first read, and the final clause
// ("now I'm blocked") is the payoff.
const ENTRY_LINE =
  `Texted my crush "I had fun last night, let's do it again soon" — autocorrect changed "fun" to "fungus" and now I'm blocked.`;

// Writes the entry line to /output/entry.txt, with no trailing newline,
// creating /output first if it does not exist.
function main(): void {
  validateEntry(ENTRY_LINE);
  const outPath = join("/output", "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY_LINE, "utf8");
}

main();
