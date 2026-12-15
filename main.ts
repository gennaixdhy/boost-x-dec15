// Entry guard for the 15 December Boost X edition.
// The scored work lives on X itself: four quote posts by
// @74gennaixdhy, each answering a different recent @makefunai
// post and each paired with a like on the post it answers.
// POSTS.json carries those four addresses; this program only
// checks the list's shape and copies it to the output folder,
// byte for byte the same on every run, using Node's standard
// library alone and never reaching for the network.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

function refuse(reason: string): never {
  throw new Error(`boost-x-dec15: ${reason}`);
}

const parsed: unknown = JSON.parse(
  readFileSync(join(repoDir, "POSTS.json"), "utf8"),
);
if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  refuse('POSTS.json must be an object like {"posts": [...]}');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  refuse("the list must name between one and four posts");
}

const addressShape =
  /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;
const idsSeen = new Set<string>();
let account: string | null = null;

for (const entry of posts) {
  if (typeof entry !== "string") {
    refuse("every listed post must be a string address");
  }
  const match = addressShape.exec(entry);
  if (match === null) {
    refuse(`not an X status address: ${entry}`);
  }
  const handle = match[1].toLowerCase();
  if (handle === "makefunai") {
    refuse("make.fun's own posts cannot be entered");
  }
  if (handle !== "74gennaixdhy") {
    refuse("this edition is entered by @74gennaixdhy only");
  }
  if (account === null) {
    account = handle;
  } else if (handle !== account) {
    refuse("all four posts must come from one X account");
  }
  if (idsSeen.has(match[2])) {
    refuse(`post listed twice: ${entry}`);
  }
  idsSeen.add(match[2]);
}

mkdirSync(outputDir, { recursive: true });
const written = join(outputDir, "posts.json");
writeFileSync(written, JSON.stringify({ posts }, null, 2) + "\n");
chmodSync(written, 0o644);
console.log(`boost-x-dec15: ${posts.length} posts by @${account} checked`);
