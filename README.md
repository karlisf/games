# Offline Games PWA

A zero-dependency single-page PWA built with vanilla JS (Node.js only for the local dev server), ready to host as a static GitHub Pages site (e.g. `https://<user>.github.io/<repo>/`).

## Games

### Tic-Tac-Toe
- **2 players** or **vs computer** (unbeatable minimax AI, human is X)
- **Normal** rule (3 in a row wins) or **Misère** rule (3 in a row loses)
- X / O / Draw score counter, **New round** and **Reset scores**
- Keyboard: arrows / Home / End to move, Enter / Space to play, `N` new round, `S` reset scores, `M` toggle mode, `V` toggle rule

### Marble Lift
Move a marble from the bottom of a slightly tilted vertical board up into the **goal hole**, avoiding trap holes and metal pegs.
- The marble rests on a horizontal bar with two end **stops** and draggable **handles**. Raising/lowering either end lifts and tilts the bar; the marble rolls under gravity and friction.
- **Touch:** drag either handle (or either side rail) up/down; two fingers can move both ends at once.
- **Keyboard:** `Q` / `A` = left end up / down, `P` / `L` = right end up / down, `R` = restart.
- 3 levels, pot / fall counters and best time, all persisted locally.

## Shared features
- Mobile-first responsive layout, touch-friendly targets, safe-area support
- Full keyboard support on desktop
- Local state persistence (`localStorage`)
- Offline support via service worker + app-shell precache
- Installable: web app manifest, SVG/PNG icons, maskable icon, install button when supported

## Run locally

The included zero-dependency Node static server (service workers need HTTP/HTTPS, not `file://`):

```sh
npm start
# or: node server.js  (set PORT=xxxx to change the port)
```

Then open `http://localhost:8000`. Any other static server works too.

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. In the repo: **Settings → Pages → Build and deployment** → Source: **Deploy from a branch** → select your branch and `/ (root)` → Save.
3. Your app will be available at `https://<username>.github.io/<repo>/`.

All paths in the app are relative, so it works both at a domain root and under a repository subpath. To bump the offline cache after changes, increment `CACHE_NAME` in `sw.js`.
