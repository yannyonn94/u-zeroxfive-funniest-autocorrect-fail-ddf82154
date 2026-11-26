// Funniest Autocorrect Fail — make.fun entry
// The program writes exactly one line to /output/entry.txt: a single
// autocorrect fail. One slip, one high-stakes recipient, one punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Texted the funeral home 'please cremate Grandma' — autocorrect sent 'please create Grandma.' They replied: 'We don't do resurrections, sir.'";

// The sealed gate accepts only UTF-8 text of 1 to 199 characters, a single
// line, not only whitespace. Refuse to write anything that would fail it.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} characters, gate needs 1-199`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
