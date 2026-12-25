// Boost X entry for make.fun bounty boost-x-daily-20261224-2000.
// The entry itself is the four quote posts listed in POSTS.json; this
// program only copies that list to the output directory so the grader
// can read the same bytes the repository ships. Node 22, stdlib only.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly before copying if the shipped list is not 1-4 public
// x.com status links, so a broken POSTS.json never reaches the grader.
const parsed = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8")) as { posts?: unknown };
const posts = Array.isArray(parsed.posts) ? parsed.posts : [];
const linkPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
if (posts.length < 1 || posts.length > 4 || posts.some((p) => typeof p !== "string" || !linkPattern.test(p))) {
  console.error(`POSTS.json must list 1-4 x.com status links, found ${posts.length} entr${posts.length === 1 ? "y" : "ies"}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
