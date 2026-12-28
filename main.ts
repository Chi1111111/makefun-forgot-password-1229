import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry, my brain is still on my cat Miso's birthday, 03/14, not the 16-character symbol soup I invented at 2 a.m. last Tuesday.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
console.log(entry);
