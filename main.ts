// Snooze Button Roast — u-carbon-forge-snooze-button-roast-14cbafc6
//
// Writes one original roast line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Deterministic: no clock, no randomness, no
// network, no file reads. The output is byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Saturday 6 AM, my alarm clock rang like the weekend owed it money \u2014 mate, I don't even owe Monday that much enthusiasm.";

// The entry line is 119 characters; the file written is the line plus
// one trailing newline, 120 characters in total — inside the gate.

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace. Check the exact text that will
// be written, newline included.
function gateOk(text: string): boolean {
  return text.length >= 1 && text.length <= 200 && text.trim().length > 0;
}

function main(): void {
  const content = ENTRY + "\n";
  if (!gateOk(content)) {
    throw new Error(
      `entry fails the gate: ${content.length} characters, ` +
        `expected 1-200 and not only whitespace`,
    );
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), content, "utf8");
}

main();
