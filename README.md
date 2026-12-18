# EINRO

**FLIP THROUGH DIMENSIONS.** One ball. Endless worlds. Infinite loops.

EINRO is an arcade pinball game that runs instantly in the browser. Hit every target to wake the portal, guide the ball into the star and cross into the next world. There is no final table: the worlds keep coming back, a little faster each time, until you lose your last ball.

## What makes it different

- **No last table.** Portals chain worlds into an endless loop.
- **A table that hears the music.** Bumpers, rails, targets and flippers change color with the beat of the soundtrack, and every world has a living, animated background.
- **Worlds that play different.** Candy bumpers, crystal passages, neon machinery, orbiting planets, living forests and molten platforms, each with its own layout and obstacles.
- **One more ball.** Combos up to x5, four power-ups (Star Shield, Slow Motion, Score Boost, Multiball) and a personal best saved locally.
- **Built for every screen.** Landscape stage on desktop, portrait layout on phones, full screen on both.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Left flipper | Left Arrow / A | Hold LEFT |
| Right flipper | Right Arrow / D | Hold RIGHT |
| Launch | Space | LAUNCH |
| Pause | Escape | PAUSE |

## Project structure

```text
index.html          website + game stage
css/style.css       design system and layout
js/game.js          game engine, boards, rendering, audio
js/site.js          website animations (starfield, reveals, tilt)
assets/audio/       soundtrack (music.mp3)
.github/workflows/  GitHub Pages deployment
```

## Run locally

Serve the folder with any static server. Use a server (not `file://`) so the soundtrack analyser can drive the color reactions:

```bash
npm start
# or
python3 -m http.server 8000
```

## Deploy to GitHub Pages

1. Create a repository on GitHub and push this folder to the `main` branch.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow publishes the site on every push. Asset paths are relative, so it works under any repository name.

## Screenshots

_Add real gameplay screenshots here once captured, for example `docs/screenshot-1.png`._

## Tech

HTML5 Canvas, vanilla JavaScript, CSS 3D transforms, Web Audio (analyser-driven visuals), Fullscreen API.

## Known limitations

- Custom lightweight physics (no Matter.js); flipper edge cases may exist.
- No interactive tutorial animation or detailed settings screen yet (music and sound FX toggles are available).
- Not yet tested on every device and browser.

## Credits and license

- **Soundtrack:** `assets/audio/music.mp3` was supplied by the project owner (the original file name suggests the artist Kulakovka). Confirm the track's license and credit requirements before publishing the repository publicly.
- **Code license:** see `LICENSE` (placeholder until the owner chooses one).
