// Boost X entry for make.fun bounty boost-x-daily-20261224-2000.
// The entry itself is the four quote posts listed in POSTS.json; this
// program only copies that list to the output directory so the grader
// can read the same bytes the repository ships. Node 22, stdlib only.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
