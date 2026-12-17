import * as fs from "node:fs";
import * as path from "node:path";

// The entry text: a complete Node.js program that reads a JSON array of
// records from stdin, keeps the first record for each id, sorts the
// survivors by ascending numeric id, and prints them as a JSON array.
const entryText = `// Read a JSON array from stdin. Keep the first record for each id,
// sort the survivors by ascending numeric id, and print them as JSON.
const chunks = [];
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  const records = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  const result = [...firstById.values()].sort((a, b) => a.id - b.id);
  process.stdout.write(JSON.stringify(result));
});
`;

const outputPath = process.env.ENTRY_OUT || "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function fail(message) {
  throw new Error(message);
}

if (entryText.length < MIN_CHARS) {
  fail("entry text is empty");
}
if (entryText.length > MAX_CHARS) {
  fail(
    "entry text is " + entryText.length + " chars, over the " + MAX_CHARS + " limit",
  );
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, entryText, "utf8");
fs.chmodSync(outputPath, 0o644);

const written = fs.readFileSync(outputPath, "utf8");
if (written !== entryText) {
  fail("written output does not match the entry text");
}
const mode = fs.statSync(outputPath).mode & 0o777;
if (mode !== 0o644) {
  fail("output mode is " + mode.toString(8) + ", expected 644");
}

console.log(
  "entry text written to " + outputPath + " (" + entryText.length + " chars)",
);
