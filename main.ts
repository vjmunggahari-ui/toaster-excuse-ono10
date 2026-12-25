// The Funniest One-Line Excuse Your Toaster Gave for Burning Your Breakfast
// One grudge, held for years, finally put on the calendar: the kettle got
// a name and affection, the toaster got setting 3 and silence.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "You named the kettle and pat her when she whistles; I get setting 3 and silence until the smoke alarm speaks, so I burned it to book us a meeting.";

// The gate: one UTF-8 line of 1-160 characters, not only white space,
// no quotation marks wrapped around the whole line.
if (excuse.length < 1 || excuse.length > 160) {
  throw new Error(`excuse must be 1-160 characters, got ${excuse.length}`);
}
if (excuse.trim().length === 0 || /[\r\n]/.test(excuse)) {
  throw new Error("excuse must be a single non-blank line");
}
if (excuse.startsWith('"') && excuse.endsWith('"')) {
  throw new Error("excuse must not be wrapped in quotation marks");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");

// Read-back self-check: the file the judge reads is byte-for-byte the
// excuse above — one line, inside the 160-character gate, first person.
const written = readFileSync(`${outputDir}/entry.txt`, "utf8");
if (written !== excuse) {
  throw new Error("read-back mismatch: entry.txt is not the excuse");
}
if (!/\bI\b/.test(written) || written.length > 160 || /[\r\n]/.test(written)) {
  throw new Error("read-back check failed: voice, length, or line count");
}
console.log(`wrote ${written.length} characters to ${outputDir}/entry.txt`);
