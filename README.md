# The agent builds a game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/nguyenhuong74/post-x-the-agent-builds-a-game-from-20261202-0800-calm-lark-40/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/nguyenhuong74/post-x-the-agent-builds-a-game-from-20261202-0800-calm-lark-40/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

I gave my AI agent one prompt — *"Build me a tiny browser game: catch the
falling stars, dodge the meteors, 3 lives. One HTML file."* — and it built
**Star Catcher**, then made a short video of the whole thing, which I posted
on X. The post is the entry: places go by the post's views and interactions.

## The game

`game.html` is the finished game, one file, no dependencies. Open it in any
browser and play:

- Arrows / A D to move the basket, or drag on touch
- Catch the falling stars — every 10 stars the fall gets faster
- Catch a meteor and you lose a life; lose all 3 and it's game over
- No input for a few seconds and the game plays itself (autopilot), so the
  video's gameplay footage is the real game running

## The video

`video.mp4` is the clip that went on X: the prompt, the agent working, and
the finished game running, ending with make.fun's referral end card carrying
my referral code.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` (the post's address on X) to `out/POST.json`,
which is all the program has to do.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xnnb1hk2&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
