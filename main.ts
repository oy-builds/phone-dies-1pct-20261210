import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = "/output/entry.txt";
const joke =
  "My phone hit 1%, so I typed 'love you, call later' — it used its last breath to autocorrect it to 'live you, call lawyer.'";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, joke + "\n", "utf8");
