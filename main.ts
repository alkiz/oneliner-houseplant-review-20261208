// Your houseplant's one-line review of its caretaker, in the plant's own voice.
// Writes the entry text to /output/entry.txt (the sandbox output dir),
// falling back to ./output/entry.txt when /output is absent.
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Performance review, Q4: Budi waters me every 11 days, calls it 'a routine,' and still introduces me as 'low-maintenance' to guests who watched me faint in July.";

if (SENTENCE.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (SENTENCE.length < 1 || SENTENCE.length > 199) {
  console.error(`entry must be 1-199 chars, got ${SENTENCE.length}`);
  process.exit(1);
}
const outDir = existsSync("/output") ? "/output" : join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length} chars to ${join(outDir, "entry.txt")}`);
