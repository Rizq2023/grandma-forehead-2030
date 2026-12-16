// One wholesome 2030 prediction: new glasses, same grandma camera angle.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "In 2030, grandma will video-call from her smart glasses and still hold them too close, so we'll mostly see her forehead in 4K.";

function checkedLine(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("entry line is empty");
  if (/\s{2,}/.test(trimmed)) throw new Error("entry line has doubled whitespace");
  if (trimmed.includes("\n")) throw new Error("entry must stay on one line");
  if (trimmed.length > 160) throw new Error("entry exceeds the 160 character gate");
  return trimmed;
}

const entry = checkedLine(line);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || process.cwd();
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, entry + "\n", { encoding: "utf8", mode: 0o644 });

import { readFileSync } from "node:fs";
const readBack = readFileSync(target, "utf8").trim();
if (readBack !== entry) throw new Error("read-back verification failed");
console.log(entry);
