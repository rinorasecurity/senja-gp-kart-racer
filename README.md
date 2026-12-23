# Senja GP — Tropical Kart Grand Prix

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/rinorasecurity/senja-gp-kart-racer/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/rinorasecurity/senja-gp-kart-racer/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

An original arcade kart racer that runs completely offline in a desktop
browser. Race seven rival karts over **3 laps** of a sunset island circuit:
drift through the palm grove to charge a boost, grab item crates, drop
slicks on the racing line, and fire rockets at the kart ahead.

![Menu and starting grid](screenshots/01-menu-grid.jpg)

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then open `game/index.html` in a desktop browser to play.

## How to play

Open `game/index.html` in any modern desktop browser (Chrome, Edge, Firefox,
Safari). There is nothing to install and the game makes **no network
requests** — all art and sound are generated in the single HTML file.

Press **Enter** or click **START RACE**, wait for the lights, and go.
Keyboard and mouse can be mixed freely during the race.

## Controls

| Input | Action |
| --- | --- |
| `W` / `↑` | Accelerate |
| `S` / `↓` | Brake / reverse |
| `A` `D` / `←` `→` | Steer |
| `Shift` / `Space` (hold while steering) | Drift — release to fire the drift boost |
| `E` / `Ctrl` | Use item |
| `T` / `Backspace` | Reset to the track if stuck or facing the wrong way |
| `P` / `Esc` | Pause |
| `R` | Restart race |
| `M` | Mute / unmute |
| Mouse: hold **left button** | Accelerate |
| Mouse: point where to go | Analog steering — kart turns toward the pointer |
| Mouse: **right-click** | Use item |
| Mouse: hold **middle button** | Drift while steering |

## Features

- **8-kart field** — you start 5th on the grid against Kai, Mira, Bimo,
  Sari, Dewa, Luna and Raka, each with their own colours and number.
- **Full race structure** — animated menu with attract mode, start lights
  and countdown, 3 laps with lap timing and best-lap tracking, live
  position and standings tower with gaps to the leader, minimap, final-lap
  callout, and a finish podium with full results.
- **Arcade drift physics** — velocity-based handling, analog mouse
  steering, drift charging with a HUD meter, off-track slowdown on sand
  and grass, kart-to-kart contact, wrong-way/stuck detection with a
  reset-to-track recovery, and a soft island-edge barrier.
- **Items** — `?` crates grant **BOOST**, **SHIELD**, **SLICK** or
  **ROCKET**, weighted by race position. Rivals pick up and use items too,
  including dropping slicks and firing homing rockets back at you.
- **Rivals with rubber-banding** — AI follows racing lines, brakes for
  hairpins, avoids slicks, and keeps the pack competitive without being
  unbeatable.
- **A living island** — sunset sea with boats, sandy beaches, palm groves,
  beach umbrellas, bunting flags, a lighthouse, and a packed grandstand,
  all drawn procedurally on canvas.
- **Generated sound** — WebAudio engine hum, countdown beeps, pickups,
  boosts, rockets and a finish fanfare through a limiter so stacked
  effects do not clip. No audio files; press `M` to mute. The race
  auto-pauses if the tab loses focus.
- **Effects** — boost flames, drift smoke and skid marks, shield bubbles,
  rocket trails, confetti, camera lead and screen shake.

## Screenshots

| | |
| --- | --- |
| ![Starting grid and countdown](screenshots/02-start-grid.jpg) | ![Racing with items](screenshots/03-race-items.jpg) |
| ![Finish podium](screenshots/04-finish-podium.jpg) | |

## Tech notes

- One self-contained file: `game/index.html` (HTML + CSS + vanilla JS,
  Canvas 2D). No dependencies, no CDN, no external fonts or images.
- The circuit is a closed Catmull-Rom spline; progress, laps and positions
  are measured by arc-length along it, so infield shortcuts do not count.
- Sound is synthesised with the Web Audio API and only starts after the
  first user interaction.
- The canvas scales to the window and renders at up to 2× device pixel
  ratio for crisp lines on high-DPI displays; physics uses fixed-size
  substeps so handling stays stable if the frame rate hitches.

## License

MIT — see [LICENSE](LICENSE). Copyright © 2026 Tuan Raja / Zeus.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software for cash rewards</sub>
