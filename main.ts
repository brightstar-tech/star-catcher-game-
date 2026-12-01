// Star Catcher entry for a make.fun video-on-X bounty (Node 22, standard library only).
// I built this entry in the agent session: the game is game.html / index.html, a tiny
// browser game made from one prompt, and the video shows that prompt, me building it,
// and the finished game running. This program copies POST.json from the repository
// root to /output/POST.json, where the gate reads it. That is all the program has
// to do. The entry is the post itself: the video ends with make.fun's referral
// end card (https://make.fun/press/manifest.json) and my referral code, the video
// is posted natively on X from a public account with make.fun or @makefunai and
// my play code in the post's text, POST.json names the post, and the house reads
// the post's views and interactions from X. Nothing this program writes about
// the post is scored.
//
// The POST.json this starter ships holds a placeholder address, so the gate refuses it as it stands (valid 0).
// Replace it with your post's address before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
console.log('Star Catcher entry: copying POST.json to /output');
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
  console.log('POST.json copied — the post named there is the entry');
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
