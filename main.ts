// boostx-1228 entrypoint.
//
// Reads POSTS.json next to this file, checks that it holds exactly the four
// quote-post URLs for this round, and copies the file unchanged into the
// output directory. Uses only the Node.js standard library and makes no
// network requests, so the run is fully reproducible offline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_COUNT = 4;
const POST_PATTERN = /^https:\/\/x\.com\/ibx1112599\/status\/\d+$/;

function fail(reason: string): never {
  console.error(`boostx-1228: ${reason}`);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (error) {
  fail(`cannot read POSTS.json: ${(error as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (error) {
  fail(`POSTS.json is not valid JSON: ${(error as Error).message}`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("POSTS.json must contain a JSON object");
}

const keys = Object.keys(parsed as Record<string, unknown>);
if (keys.length !== 1 || keys[0] !== "posts") {
  fail(`POSTS.json must have the single key "posts", found: ${keys.join(", ") || "(none)"}`);
}

const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length !== EXPECTED_COUNT) {
  fail(`expected exactly ${EXPECTED_COUNT} posts, found ${posts.length}`);
}

const seen = new Set<string>();
for (const [index, post] of posts.entries()) {
  if (typeof post !== "string" || !POST_PATTERN.test(post)) {
    fail(`posts[${index}] is not a valid quote-post URL: ${JSON.stringify(post)}`);
  }
  if (seen.has(post)) {
    fail(`duplicate post URL: ${post}`);
  }
  seen.add(post);
}

// An empty MAKEFUN_OUTPUT_DIR counts as unset, matching the default.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);
} catch (error) {
  fail(`cannot write output: ${(error as Error).message}`);
}

console.log(`boostx-1228: validated ${posts.length} posts, wrote ${join(outputDir, "POSTS.json")}`);
