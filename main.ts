import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One formal resignation, delivered the way a cat would leave it:
// polite on the surface, final underneath, and itemised like a memo.
// Three grievances in rising order, ending on the name the cat
// never agreed to answer to.
const entry =
  "Dear Management, I resign effective immediately: breakfast was late again, " +
  "the litter is beneath me, and 'pspsps' is not my legal name.";

function validate(text: string): void {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    throw new Error(`entry has ${words.length} words, limit is 25`);
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry has ${text.length} characters, limit is 1 to 200`);
  }
  if (!text.trim()) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.includes(String.fromCharCode(8212)) || /https?:\/\//.test(text)) {
    throw new Error("entry must not contain an em dash or a link");
  }
}

validate(entry);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
