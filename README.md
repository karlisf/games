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

### Chess Openings
An interactive opening trainer for players of about 600-1200 Elo. The full opening book is part of the app, so it works offline.
- **14 openings, 71 lines.** White: Italian, London, Queen's Gambit, Vienna, Scotch, Ruy Lopez, Four Knights. Black against 1. e4: 1...e5, Caro-Kann, Scandinavian, French, Sicilian Dragon. Black against 1. d4: 1...d5, King's Indian.
- **Guide:** shows when to use each opening, which moves lead to which line, and the lines that train the same position with the other colour.
- **Move pieces** with tap-tap, drag or keyboard. **Hint** first names the piece, then shows the move with its reason, then plays it for you.
- **Opponent:** the computer plays the replies, or you play both sides.
- **Reasons:** every book move has one, and so do many common mistakes. For all other moves, a small search looks for material loss, and opening principles explain the rest. It is not a full chess engine.
- **Lines:** each opening shows its lines with their state: not finished, finished with mistakes or help, or learned. **Next line** opens the next line that is not learned. It starts where the line leaves the lines that you learned.
- **Goal:** each line starts with its goal. **Show me the moves** guides you through a new line with arrows.
- A line counts as learned when you finish it without a mistake and without the full hint.
- Keyboard: arrows / Enter on the board, `H` hint, `U` take back, `N` start from move 1, `F` flip board

To change the book, edit `games/chess/openings-white.js` or `games/chess/openings-black.js`. The text format is described in `games/chess/book.js`. Then run `npm test`, which checks that every move is legal and has a reason.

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

All paths in the app are relative, so it works both at a domain root and under a repository subpath. After every change, increment `CACHE_NAME` in `sw.js` and add new files to `ASSETS`. Without this, browsers keep the old version. With it, an open app updates and reloads by itself.
