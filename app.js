(() => {
  'use strict';

  const WIN_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const STORAGE_KEY = 'tictactoe-state-v1';

  // DOM
  const boardEl = document.getElementById('board');
  const cellEls = Array.from(boardEl.querySelectorAll('.cell'));
  const statusEl = document.getElementById('status');
  const roundNoteEl = document.getElementById('round-note');
  const scoreXEl = document.getElementById('score-x');
  const scoreOEl = document.getElementById('score-o');
  const scoreDrawEl = document.getElementById('score-draw');
  const labelXEl = document.getElementById('label-x');
  const labelOEl = document.getElementById('label-o');
  const ruleHintEl = document.getElementById('rule-hint');
  const newRoundBtn = document.getElementById('new-round');
  const resetScoresBtn = document.getElementById('reset-scores');
  const installBtn = document.getElementById('install-btn');
  const installHintEl = document.getElementById('install-hint');
  const modeInputs = Array.from(document.querySelectorAll('input[name="mode"]'));
  const ruleInputs = Array.from(document.querySelectorAll('input[name="rule"]'));

  const defaultState = () => ({
    board: Array(9).fill(null),
    current: 'X',
    gameOver: false,
    winner: null, // 'X' | 'O' | 'draw' | null
    winLine: null,
    losingLine: false, // true when the winLine is a misere loss
    scores: { X: 0, O: 0, draw: 0 },
    round: 1,
    mode: 'pvp', // 'pvp' | 'cpu'
    rule: 'normal', // 'normal' | 'misere'
  });

  let state = loadState();
  let activeCell = 4; // roving tabindex target for keyboard navigation

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      // Validate and merge gently
      if (parsed && typeof parsed === 'object') {
        if (Array.isArray(parsed.board) && parsed.board.length === 9) {
          base.board = parsed.board.map((v) => (v === 'X' || v === 'O' ? v : null));
        }
        if (parsed.current === 'X' || parsed.current === 'O') base.current = parsed.current;
        if (typeof parsed.gameOver === 'boolean') base.gameOver = parsed.gameOver;
        if (parsed.winner === 'X' || parsed.winner === 'O' || parsed.winner === 'draw' || parsed.winner === null) {
          base.winner = parsed.winner;
        }
        if (Array.isArray(parsed.winLine) && parsed.winLine.length === 3) base.winLine = parsed.winLine;
        if (typeof parsed.losingLine === 'boolean') base.losingLine = parsed.losingLine;
        if (parsed.scores && typeof parsed.scores === 'object') {
          base.scores.X = toScore(parsed.scores.X);
          base.scores.O = toScore(parsed.scores.O);
          base.scores.draw = toScore(parsed.scores.draw);
        }
        if (Number.isInteger(parsed.round) && parsed.round > 0) base.round = parsed.round;
        if (parsed.mode === 'pvp' || parsed.mode === 'cpu') base.mode = parsed.mode;
        if (parsed.rule === 'normal' || parsed.rule === 'misere') base.rule = parsed.rule;
      }
      // Re-derive gameOver/winner from board if inconsistent
      return reconcile(base);
    } catch {
      return defaultState();
    }
  }

  function toScore(v) {
    return Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors (private mode/quota)
    }
  }

  function reconcile(s) {
    // Ensure derived outcome matches the board (guards against corrupted storage)
    const outcome = getOutcome(s.board, s.rule);
    if (outcome) {
      s.gameOver = true;
      s.winner = outcome.winner;
      s.winLine = outcome.line;
      s.losingLine = outcome.losingLine;
    } else if (s.board.every((c) => c !== null)) {
      s.gameOver = true;
      s.winner = 'draw';
      s.winLine = null;
      s.losingLine = false;
    } else {
      // game not over
      s.gameOver = false;
      s.winner = null;
      s.winLine = null;
      s.losingLine = false;
      // make sure current is valid
      const xCount = s.board.filter((c) => c === 'X').length;
      const oCount = s.board.filter((c) => c === 'O').length;
      s.current = xCount === oCount ? 'X' : 'O';
    }
    return s;
  }

  function getOutcome(board, rule) {
    for (const line of WIN_LINES) {
      const [a, b, c] = line;
      const v = board[a];
      if (v && v === board[b] && v === board[c]) {
        if (rule === 'misere') {
          // The player who completed the line loses
          const winner = v === 'X' ? 'O' : 'X';
          return { winner, line: line.slice(), losingLine: true, completedBy: v };
        }
        return { winner: v, line: line.slice(), losingLine: false, completedBy: v };
      }
    }
    return null;
  }

  function isBoardFull(board) {
    return board.every((c) => c !== null);
  }

  function getAvailableMoves(board) {
    const moves = [];
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) moves.push(i);
    }
    return moves;
  }

  // --- AI (minimax) ---
  function computerMove() {
    if (state.gameOver) return;
    if (state.mode !== 'cpu') return;
    if (state.current !== 'O') return;

    const move = pickBestMove(state.board.slice(), 'O', state.rule);
    if (move === null || move === undefined) return;
    makeMove(move, true);
  }

  function pickBestMove(board, player, rule) {
    const moves = getAvailableMoves(board);
    if (moves.length === 0) return null;

    // Small opening optimization: pick center or a corner for variety/speed
    if (moves.length === 9) {
      return 4;
    }

    let bestScore = -Infinity;
    let bestMoves = [];
    for (const move of moves) {
      board[move] = player;
      const score = minimax(board, 0, false, player, rule, -Infinity, Infinity);
      board[move] = null;
      if (score > bestScore) {
        bestScore = score;
        bestMoves = [move];
      } else if (score === bestScore) {
        bestMoves.push(move);
      }
    }
    // Pick a random move among equally good ones for a bit of variety
    return bestMoves[Math.floor(Math.random() * bestMoves.length)];
  }

  function minimax(board, depth, isMaximizing, aiPlayer, rule, alpha, beta) {
    const human = aiPlayer === 'X' ? 'O' : 'X';
    const outcome = getOutcome(board, rule);

    if (outcome) {
      if (outcome.winner === aiPlayer) return 10 - depth;
      return depth - 10;
    }
    if (isBoardFull(board)) return 0;

    const currentPlayer = isMaximizing ? aiPlayer : human;
    const moves = getAvailableMoves(board);

    if (isMaximizing) {
      let best = -Infinity;
      for (const move of moves) {
        board[move] = currentPlayer;
        const score = minimax(board, depth + 1, false, aiPlayer, rule, alpha, beta);
        board[move] = null;
        if (score > best) best = score;
        if (best > alpha) alpha = best;
        if (beta <= alpha) break;
      }
      return best;
    } else {
      let best = Infinity;
      for (const move of moves) {
        board[move] = currentPlayer;
        const score = minimax(board, depth + 1, true, aiPlayer, rule, alpha, beta);
        board[move] = null;
        if (score < best) best = score;
        if (best < beta) beta = best;
        if (beta <= alpha) break;
      }
      return best;
    }
  }

  // --- Game actions ---
  function handleCellClick(index) {
    if (state.gameOver) return;
    if (state.board[index] !== null) return;
    if (state.mode === 'cpu' && state.current !== 'X') return; // human is X
    makeMove(index, false);
  }

  function makeMove(index, isComputer) {
    if (state.gameOver) return;
    if (index < 0 || index > 8) return;
    if (state.board[index] !== null) return;
    if (!isComputer && state.mode === 'cpu' && state.current !== 'X') return;

    state.board[index] = state.current;

    const outcome = getOutcome(state.board, state.rule);
    if (outcome) {
      state.gameOver = true;
      state.winner = outcome.winner;
      state.winLine = outcome.line;
      state.losingLine = outcome.losingLine;
      state.scores[outcome.winner] += 1;
    } else if (isBoardFull(state.board)) {
      state.gameOver = true;
      state.winner = 'draw';
      state.winLine = null;
      state.losingLine = false;
      state.scores.draw += 1;
    } else {
      state.current = state.current === 'X' ? 'O' : 'X';
    }

    saveState();
    render();

    // If game continues and it's computer's turn, let it move
    if (!state.gameOver && state.mode === 'cpu' && state.current === 'O') {
      // Small delay so the human sees their move
      window.setTimeout(() => {
        // Re-check state in case it changed
        if (!state.gameOver && state.mode === 'cpu' && state.current === 'O') {
          computerMove();
        }
      }, 260);
    }
  }

  function newRound() {
    state.board = Array(9).fill(null);
    state.current = 'X';
    state.gameOver = false;
    state.winner = null;
    state.winLine = null;
    state.losingLine = false;
    state.round += 1;
    saveState();
    render();
    // X always starts; in cpu mode human is X so no auto move
  }

  function resetScores() {
    state.scores = { X: 0, O: 0, draw: 0 };
    state.round = 1;
    state.board = Array(9).fill(null);
    state.current = 'X';
    state.gameOver = false;
    state.winner = null;
    state.winLine = null;
    state.losingLine = false;
    saveState();
    render();
  }

  function setMode(mode) {
    if (mode !== 'pvp' && mode !== 'cpu') return;
    if (state.mode === mode) return;
    state.mode = mode;
    // Start a fresh round to avoid confusion (keep scores)
    startFreshRoundForSettingsChange();
  }

  function setRule(rule) {
    if (rule !== 'normal' && rule !== 'misere') return;
    if (state.rule === rule) return;
    state.rule = rule;
    // Start a fresh round to avoid confusion (keep scores)
    startFreshRoundForSettingsChange();
  }

  function startFreshRoundForSettingsChange() {
    state.board = Array(9).fill(null);
    state.current = 'X';
    state.gameOver = false;
    state.winner = null;
    state.winLine = null;
    state.losingLine = false;
    // Don't increment round number here; it's a settings change/reset of the board
    saveState();
    render();
  }

  // --- Rendering ---
  function render() {
    renderControls();
    renderLabels();
    renderScores();
    renderBoard();
    renderStatus();
  }

  function renderControls() {
    for (const input of modeInputs) {
      input.checked = input.value === state.mode;
    }
    for (const input of ruleInputs) {
      input.checked = input.value === state.rule;
    }
    ruleHintEl.textContent = state.rule === 'misere'
      ? 'Misère rule: if you make 3 in a row, you lose.'
      : 'Get 3 in a row to win.';
  }

  function renderLabels() {
    if (state.mode === 'cpu') {
      labelXEl.textContent = 'You (X)';
      labelOEl.textContent = 'Computer (O)';
    } else {
      labelXEl.textContent = 'Player X';
      labelOEl.textContent = 'Player O';
    }
  }

  function renderScores() {
    scoreXEl.textContent = String(state.scores.X);
    scoreOEl.textContent = String(state.scores.O);
    scoreDrawEl.textContent = String(state.scores.draw);
  }

  function updateRovingTabindex() {
    cellEls.forEach((cell, i) => {
      cell.tabIndex = i === activeCell ? 0 : -1;
    });
  }

  function focusCell(index) {
    activeCell = index;
    updateRovingTabindex();
    cellEls[index].focus();
  }

  function renderBoard() {
    const winLineSet = new Set(state.winLine || []);
    const isBlocked = state.gameOver || (state.mode === 'cpu' && state.current !== 'X');

    cellEls.forEach((cell, i) => {
      const value = state.board[i];
      cell.textContent = '';
      cell.className = 'cell';
      cell.removeAttribute('aria-disabled');
      cell.tabIndex = i === activeCell ? 0 : -1;

      if (value) {
        cell.classList.add('filled', value.toLowerCase());
        // Wrap mark in span for pop animation
        const mark = document.createElement('span');
        mark.textContent = value;
        cell.appendChild(mark);
        cell.classList.add('pop');
      }

      if (state.winLine && winLineSet.has(i)) {
        cell.classList.add('winner');
        if (state.losingLine) {
          cell.classList.add('loser-mark');
        }
      }

      // Mark unavailable cells without disabling them, so keyboard users can still
      // navigate the board with arrow keys after a game ends.
      if (isBlocked || value !== null) {
        cell.setAttribute('aria-disabled', 'true');
      }

      const pos = i + 1;
      const labelValue = value ? value : 'empty';
      let label = `Cell ${pos}, ${labelValue}`;
      if (state.winLine && winLineSet.has(i)) {
        label += state.losingLine ? ', losing line' : ', winning line';
      }
      cell.setAttribute('aria-label', label);
    });
  }

  function renderStatus() {
    statusEl.className = 'status';
    roundNoteEl.textContent = `Round ${state.round}`;

    if (state.gameOver) {
      if (state.winner === 'draw') {
        statusEl.textContent = "It's a draw.";
        statusEl.classList.add('draw');
        return;
      }

      const winnerName = nameForPlayer(state.winner);
      if (state.losingLine) {
        const loser = state.winner === 'X' ? 'O' : 'X';
        const loserName = nameForPlayer(loser);
        statusEl.textContent = `${winnerName} wins! (${loserName} made 3 in a row)`;
      } else {
        statusEl.textContent = `${winnerName} wins!`;
      }
      statusEl.classList.add('win');
      return;
    }

    // In-progress
    const turnName = nameForPlayer(state.current);
    if (state.mode === 'cpu') {
      statusEl.textContent = state.current === 'X' ? 'Your turn (X)' : 'Computer is thinking…';
    } else {
      statusEl.textContent = `${turnName}'s turn`;
    }
    statusEl.classList.add(state.current === 'X' ? 'x-turn' : 'o-turn');
  }

  function nameForPlayer(player) {
    if (state.mode === 'cpu') {
      if (player === 'X') return 'You';
      return 'Computer';
    }
    return `Player ${player}`;
  }

  // --- Events ---
  boardEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.cell');
    if (!btn || !boardEl.contains(btn)) return;
    const index = Number(btn.dataset.index);
    if (Number.isNaN(index)) return;
    activeCell = index;
    updateRovingTabindex();
    handleCellClick(index);
  });

  // Roving tabindex with arrow keys on the board; Enter/Space activate natively.
  boardEl.addEventListener('keydown', (e) => {
    const btn = e.target.closest('.cell');
    if (!btn || !boardEl.contains(btn)) return;
    const from = Number(btn.dataset.index);
    if (Number.isNaN(from)) return;

    const row = Math.floor(from / 3);
    const col = from % 3;
    let to = null;

    switch (e.key) {
      case 'ArrowRight': to = row * 3 + ((col + 1) % 3); break;
      case 'ArrowLeft':  to = row * 3 + ((col + 2) % 3); break;
      case 'ArrowDown':  to = ((row + 1) % 3) * 3 + col; break;
      case 'ArrowUp':    to = ((row + 2) % 3) * 3 + col; break;
      case 'Home':       to = 0; break;
      case 'End':        to = 8; break;
      default: return;
    }

    e.preventDefault();
    focusCell(to);
  });

  // Desktop keyboard shortcuts (ignore modifiers and form controls).
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target;
    const tag = target && target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (target && target.isContentEditable)) return;

    switch (e.key.toLowerCase()) {
      case 'n':
        e.preventDefault();
        newRound();
        focusCell(4);
        break;
      case 's':
        e.preventDefault();
        resetScores();
        focusCell(4);
        break;
      case 'm':
        e.preventDefault();
        setMode(state.mode === 'pvp' ? 'cpu' : 'pvp');
        break;
      case 'v':
        e.preventDefault();
        setRule(state.rule === 'normal' ? 'misere' : 'normal');
        break;
      default: break;
    }
  });

  newRoundBtn.addEventListener('click', () => {
    newRound();
  });

  resetScoresBtn.addEventListener('click', () => {
    resetScores();
  });

  for (const input of modeInputs) {
    input.addEventListener('change', () => {
      if (input.checked) setMode(input.value);
    });
  }

  for (const input of ruleInputs) {
    input.addEventListener('change', () => {
      if (input.checked) setRule(input.value);
    });
  }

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
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    // Only register when served over http(s) or localhost
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service worker registration failed:', err);
      });
    });
  }

  // --- Init ---
  render();
  registerServiceWorker();

  // If we loaded into a state where it's the computer's turn, let it move.
  if (!state.gameOver && state.mode === 'cpu' && state.current === 'O') {
    window.setTimeout(() => {
      if (!state.gameOver && state.mode === 'cpu' && state.current === 'O') {
        computerMove();
      }
    }, 300);
  }
})();
