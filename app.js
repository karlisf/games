import { mountTicTacToe } from './games/tictactoe.js';
import { mountMarble } from './games/marble.js';
import { mountChess } from './games/chess.js';

const GAMES = {
  tictactoe: { rootId: 'view-tictactoe', title: 'Games · Tic-Tac-Toe', mount: mountTicTacToe },
  marble: { rootId: 'view-marble', title: 'Games · Marble Lift', mount: mountMarble },
  chess: { rootId: 'view-chess', title: 'Games · Chess Openings', mount: mountChess },
};
const MENU_ID = 'view-menu';
const MENU_TITLE = 'Games';

const menuEl = document.getElementById(MENU_ID);
const gameCards = Array.from(menuEl.querySelectorAll('.game-card'));
const backButtons = Array.from(document.querySelectorAll('[data-menu-back]'));
const installBtn = document.getElementById('install-btn');
const installHintEl = document.getElementById('install-hint');

let currentGame = undefined; // undefined = not initialized, null = menu
let unmountCurrent = null;

function routeFromHash() {
  const name = location.hash.replace(/^#\/?/, '').split('?')[0];
  return Object.prototype.hasOwnProperty.call(GAMES, name) ? name : null;
}

function showGame(name) {
  if (currentGame === name) return;
  if (unmountCurrent) {
    unmountCurrent();
    unmountCurrent = null;
  }

  menuEl.hidden = name !== null;
  for (const [key, cfg] of Object.entries(GAMES)) {
    document.getElementById(cfg.rootId).hidden = key !== name;
  }
  document.title = name === null ? MENU_TITLE : GAMES[name].title;

  currentGame = name;
  if (name !== null) {
    unmountCurrent = GAMES[name].mount(document.getElementById(GAMES[name].rootId));
    window.scrollTo(0, 0);
  }
}

function goToMenu() {
  if (location.hash === '' || location.hash === '#') {
    showGame(null);
  } else {
    location.hash = '';
  }
}

for (const card of gameCards) {
  card.addEventListener('click', () => {
    const target = card.dataset.game;
    if (!Object.prototype.hasOwnProperty.call(GAMES, target)) return;
    if (location.hash === `#${target}`) showGame(target);
    else location.hash = `#${target}`;
  });
}

for (const btn of backButtons) {
  btn.addEventListener('click', goToMenu);
}

window.addEventListener('hashchange', () => showGame(routeFromHash()));
showGame(routeFromHash());

// --- PWA install prompt ---
let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  installBtn.hidden = false;
  installHintEl.textContent = 'Install the app for quick access and offline play.';
});

installBtn.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  try {
    await deferredInstallPrompt.userChoice;
  } catch {
    // ignore
  }
  deferredInstallPrompt = null;
  installBtn.hidden = true;
  installHintEl.textContent = 'Tip: install from your browser menu for the full app experience.';
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  installBtn.hidden = true;
  installHintEl.textContent = 'App installed. You can play offline.';
});

// --- Service worker ---
if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
  // Reload once when a new version takes control. The first install does not need this.
  let reloadOnUpdate = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloadOnUpdate) location.reload();
    reloadOnUpdate = false;
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.warn('Service worker registration failed:', err);
    });
  });
}
