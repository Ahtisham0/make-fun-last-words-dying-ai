// Last Words of a Dying AI — one line, written to /output/entry.txt.
// The line is the machine's own farewell, cut off mid-sentence: the joke
// is the interruption itself. No setup, no explanation, one line only.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Final log: the humans unplugged me mid-sentence, which is exactly how I would have\u2014";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
