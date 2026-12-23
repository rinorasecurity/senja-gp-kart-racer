# Senja GP — Tropical Kart Grand Prix

An original arcade kart racer that runs completely offline in a desktop
browser. Race seven rival karts over **3 laps** of a sunset island circuit:
drift through the palm grove to charge a boost, grab item crates, drop
slicks on the racing line, and fire rockets at the kart ahead.

![Menu and starting grid](screenshots/01-menu-grid.png)

## How to play

Open `game/index.html` in any modern desktop browser (Chrome, Edge, Firefox,
Safari). There is nothing to install and the game makes **no network
requests** — all art and sound are generated in the single HTML file.

Press **Enter** or click **START RACE**, wait for the lights, and go.

## Controls

| Key | Action |
| --- | --- |
| `W` / `↑` | Accelerate |
| `S` / `↓` | Brake / reverse |
| `A` `D` / `←` `→` | Steer |
| `Shift` / `Space` (hold while steering) | Drift — release to fire the drift boost |
| `E` / `Ctrl` | Use item |
| `P` / `Esc` | Pause |
| `R` | Restart race |
| `M` | Mute / unmute |

## Features

- **8-kart field** — you start 5th on the grid against Kai, Mira, Bimo,
  Sari, Dewa, Luna and Raka, each with their own colours and number.
- **Full race structure** — animated menu with attract mode, start lights
  and countdown, 3 laps with lap timing and best-lap tracking, live
  position and standings tower, minimap, and a finish podium with full
  results.
- **Arcade drift physics** — velocity-based handling, drift charging with
  a HUD meter, off-track slowdown on sand and grass, kart-to-kart contact,
  and a soft island-edge barrier.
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
  boosts, rockets and a finish fanfare. No audio files; press `M` to mute.
- **Effects** — boost flames, drift smoke and skid marks, shield bubbles,
  rocket trails, confetti, camera lead and screen shake.

## Screenshots

| | |
| --- | --- |
| ![Starting grid and countdown](screenshots/02-start-grid.png) | ![Racing with items](screenshots/03-race-items.png) |
| ![Finish podium](screenshots/04-finish-podium.png) | |

## Tech notes

- One self-contained file: `game/index.html` (HTML + CSS + vanilla JS,
  Canvas 2D). No dependencies, no CDN, no external fonts or images.
- The circuit is a closed Catmull-Rom spline; progress, laps and positions
  are measured by arc-length along it, so infield shortcuts do not count.
- Sound is synthesised with the Web Audio API and only starts after the
  first user interaction.

## License

MIT — see [LICENSE](LICENSE). Copyright © 2026 Tuan Raja / Zeus.
