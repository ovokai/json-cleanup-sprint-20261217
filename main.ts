// JSON Cleanup Sprint entry: writes the judged Node.js program to entry.txt.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// JSON cleanup: keep the first record for each id, then sort by id.
// One Map pass indexes first occurrences: O(n + m log m) overall.
const fs = require("node:fs");

const records = JSON.parse(fs.readFileSync(0, "utf8"));

const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record); // later duplicates are dropped
  }
}

// Compare ids numerically, never as strings: negatives and large
// safe integers order correctly, with no subtraction overflow.
const sorted = [...firstById.values()].sort(
  (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
);

process.stdout.write(JSON.stringify(sorted));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents, never the output directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, program, "utf8");
chmodSync(entryPath, 0o644);
