// PAPER STORM — entry program for the make.fun bounty
// "The agent builds a game from one prompt" (Node 22, standard library only).
//
// The entry itself is a post on X: a short video of an AI agent building the
// tiny browser game in game.html from a single prompt, ending with make.fun's
// referral end card. This program's whole job is to hand the post's address
// to the grader: it copies POST.json from the repository root into the
// output directory, where the gate reads it and goes to look at the post.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  // A missing POST.json means the post's address was never written in:
  // fail loudly so the entry is fixed before it is submitted, not after.
  console.error(`could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log("POST.json copied to", join(OUTPUT_DIR, "POST.json"));
