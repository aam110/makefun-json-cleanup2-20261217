import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text is the source code of a Node.js 22 JavaScript program.
// It reads a JSON array of records from stdin, keeps the first record
// for each id, sorts the survivors by ascending numeric id, and writes
// the resulting JSON array to stdout with every field preserved.
const entry = `// Keep the first record for each id, then sort by numeric id.
// Later duplicates are dropped whole: the first record object is
// stored untouched, so every field and field order survive.
const fs = require("fs");
const records = JSON.parse(fs.readFileSync(0, "utf8") || "[]");
const firstById = new Map();
for (const record of records) {
  // Map keys use SameValueZero, so -0 and 0 are the same id.
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
// One pass above, one sort here: no quadratic rescans.
// Explicit </> stays exact at safe-integer extremes, where
// a.id - b.id could overflow beyond 2^53 and lose precision.
// An empty input naturally produces [].
// Stdout carries only the JSON array: no extra logging.
const survivors = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);
process.stdout.write(JSON.stringify(survivors));
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
