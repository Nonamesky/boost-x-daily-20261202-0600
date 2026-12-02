// Entry program for the make.fun Boost X daily bounty (2026-12-02 round).
//
// The entry itself is a set of posts on X: up to four quote posts from one
// public account, each answering a different post from make.fun's pool.
// This repository hands those posts in through POSTS.json at its root, and
// this program's only job is to copy that file to the output directory and
// exit cleanly. The house reads the posts and their counts from X itself;
// nothing computed here is scored.
//
// Local dry run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

if (!existsSync(source)) {
  console.error(`POSTS.json not found in ${botDir}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
console.log(`Handed in POSTS.json from ${source}`);
