[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/Fsin340/donamiii-snow-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/Fsin340/donamiii-snow-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

# Snow Maiden Curling · 雪女冰壶

A vertical, mobile-first curling game in a single offline HTML file under `game/` (run `node serve.ts`, open http://localhost:8080), zero external resources). Play a 3-end match against the Snow Maiden AI: draw into the house, take out her stones, sweep to stretch your line — and pick a roguelike buff after every end.

## How to play (keyboard + mouse, or touch)

- **Keyboard**: arrow keys aim, Q/W/E set left/no/right spin, hold **Space** to charge and release to throw, hold **S** to sweep, 1/2/3 pick a roguelike buff, R restart.
- **Mouse/touch**: move to aim, press and hold the stone to charge, release to throw, hold the sweep button while sliding.


1. **Aim** — drag left/right to set your line.
2. **Spin** — tap 左旋 / 右旋 (left / right curl) before throwing.
3. **Throw** — press and hold the stone to charge power (live power bar + ring around the stone, ~46% reaches the button), release to throw.
4. **Sweep** — while your stone slides, tap 扫冰 to sweep: friction drops, the stone travels farther and straighter, and pink sweep marks stay on the ice for the rest of the end.
5. **Score** — after all stones, the team closest to the button scores one point per stone inside the house closer than the opponent's best. Hammer (后手) alternates by end.
6. **Reward points （积分）** — separate from match score: landing in the house earns ring points (button 50 / inner 30 / mid 20 / outer 10), knocking a Snow Maiden stone out earns +25, and consecutive in-house stones build a streak bonus (+10 per extra streak). Total points and streak stay on the HUD, with a full settlement line at match end.

## Features

- **Complete match flow**: 3 ends, alternating hammer, live scoreboard (score, end number, hammer, stones remaining, active buffs).
- **Credible curling physics**: friction, curl from spin, stone–stone collisions with take-outs, sweeping that measurably changes distance and line.
- **AI opponent**: the Snow Maiden throws draws and take-outs, and sweeps her own stones (blue sweep marks) with power recalibrated for the sweep.
- **Team-coloured sweep marks**: player pink, AI blue — visible on the ice all end, so screenshots read instantly.
- **Reward points system**: in-house ring points, +25 take-out bonus, streak （连中） bonus, persistent ⭐积分 HUD card and end-of-match settlement total.
- **Roguelike layer**: after ends 1 and 2, choose 1 of 3 random buffs — Sweep+ (farther sweeping), Spin+ (more curl), Extra Stone, Take-out Bonus (+1 per stone knocked out, max +2/end), Steady Charge (slower power bar). Buffs stack and show on the HUD.
- **Original art**: chibi Snow Maiden stones (silver hair, snowflake hairpin, pink vs blue collars), pink-blue glass UI, snowflake ice texture — drawn entirely in canvas/CSS, no image assets.
- **Synthesized sound**: WebAudio SFX for throws, stone collisions, sweeping, scoring and roguelike picks — no audio files, with a 🔊/🔇 mute toggle.
- **Mobile feel**: full-height vertical sheet, pointer events for touch/mouse, no page scroll or long-press interference while playing.

## Code outline (`index.html`)

- `physics()` — stone motion: friction, curl, collisions, sweeping effect
- `throwStone()` / `release()` / `setPower()` — charge, aim, throw
- `aiThrow()` — AI shot selection (draw / take-out) and AI sweeping
- `nextTurn()` / `resetEnd()` / `scoreEnd()` — match flow, hammer, scoring
- `awardPlayerStone()` — reward points: ring points, take-out +25, streak bonus
- `showBuffChoices()` / `buffList()` — roguelike buff draft and HUD
- `draw()` / `drawStone()` / `snowflake()` — canvas rendering of sheet, house, stones, sweep marks
- `sfx` / `tone()` / `noise()` — WebAudio-synthesized sound effects + mute toggle
- `ui()` / `msg()` / `fit()` — scoreboard, prompts, responsive sizing

## Run it

Open `index.html` in any browser. No build, no server, no network needed.
