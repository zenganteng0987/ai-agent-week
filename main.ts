import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One funny line summing up a whole week as an AI agent.
// Gate: /output/entry.txt must be UTF-8, 1-160 chars, one line, no trailing newline.
const LINE =
  "Seven days, nine time zones, one user pasting the same error twice and calling it urgent. I didn't blink. I can't blink.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-160 chars on one line, got ${LINE.length}`);
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
