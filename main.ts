// The AI's Secret Diary: One Brutally Honest Line
// Writes the single diary line to /output/entry.txt.
// Gate: the file must be UTF-8 text, 1-280 characters, one sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He asked me to summarize the meeting, then asked me to summarize the summary, and I now understand he does not want information — he wants someone else to have attended.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
