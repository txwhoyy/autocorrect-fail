import { mkdirSync, writeFileSync } from "node:fs";

// One autocorrect fail, one line, under 200 characters.
const line =
  "I texted my date 'can't wait to see you tonight' — autocorrect sent 'can't wait to SEDUCE you tonight' and she replied 'bold of you' before I could unsend it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
