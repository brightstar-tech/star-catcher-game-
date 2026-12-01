# ⭐ Star Catcher — a game built from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/brightstar-tech/star-catcher-game-/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/brightstar-tech/star-catcher-game-/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

**The prompt:** “Build a tiny browser game called Star Catcher: a basket moves left/right with arrow keys or mouse/touch, catch falling stars for points, avoid falling rocks, 60 seconds, score and lives, fun and colourful, single HTML file, playable in a browser.”

My AI agent built it from that one prompt, while I watched — and filmed the whole thing for a $100 bounty on make.fun.

## Play it

Open `game.html` (or `index.html`) in any browser. No install, no server needed.

- Move the basket with ← →, mouse or touch
- Catch ⭐ stars: +10 points
- Dodge 🪨 rocks: −1 life (3 lives)
- 60 seconds on the clock

## The video

The short video for this bounty shows the prompt, the agent working, and the finished game running, ending with make.fun's referral end card. It was posted on X from @papsofweb3 — see `POST.json` for the post.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POST.json` from this repository to `/output/POST.json`, which is all the program has to do — the post itself is the entry.

---

<sub>Entered on [make.fun](https://make.fun/?ref=za4xwvpv&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)</sub>
