import { legalMoves, play, startPosition, toFen, toSan, fromSan, inCheck, parseSq, sqName, fileOf, rankOf, K } from './chess/rules.js';
import { OPENINGS, buildBook, applySan, lineStart, nextLine, otherSide, sharedStart } from './chess/book.js';
import { judge } from './chess/coach.js';
import { PIECE_SYMBOLS, pieceSvg, miniBoard } from './chess/pieces.js';

const STORAGE_KEY = 'chess-openings-v1';
const REPLY_DELAY = 500;
const PIECE_NAMES = ['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'];
const VERDICTS = {
  book: { label: 'Good move', tone: 'good' },
  mistake: { label: 'A common mistake', tone: 'bad' },
  bad: { label: 'Mistake', tone: 'bad' },
  weak: { label: 'Weaker move', tone: 'warn' },
  ok: { label: 'Playable, but not in this course', tone: 'warn' },
  other: { label: 'Good move, but from another line', tone: 'warn' },
};
// Progress of one line
const STATES = {
  new: { mark: '○', label: 'Not finished yet' },
  help: { mark: '•', label: 'Finished with mistakes or help' },
  learned: { mark: '✓', label: 'Learned: finished without mistakes' },
};
const GROUPS = {
  white: (o) => o.side === 'w',
  e4: (o) => o.against === 'e4',
  d4: (o) => o.against === 'd4',
};
const GUIDE = 'guide';
const GUIDE_SECTIONS = [
  { group: 'white', title: 'You play White', note: 'The 1. e4 openings here need the answer 1...e5. There is no White course yet against 1...c5, 1...e6, 1...c6 or 1...d5. The London System avoids this problem.' },
  { group: 'e4', title: 'You play Black against 1. e4', note: 'Choose one opening and learn it well. You do not need all of them.' },
  { group: 'd4', title: 'You play Black against 1. d4', note: 'Choose one. Both have a line against the London System. There is no course yet against 1. c4 or 1. Nf3.' },
];

const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function mountChess(root) {
  const $ = (sel) => root.querySelector(sel);
  const listEl = $('#chess-list');
  const trainerEl = $('#chess-trainer');
  const cardsEl = $('#chess-cards');
  const boardEl = $('#chess-board');
  const arrowsEl = $('#chess-arrows');
  const statusEl = $('#chess-status');
  const lineNoteEl = $('#chess-line-note');
  const coachEl = $('#chess-coach');
  const movesEl = $('#chess-moves');
  const linesEl = $('#chess-lines');
  const linesSummaryEl = $('#chess-lines-summary');
  const hintBtn = $('#chess-hint');
  const undoBtn = $('#chess-undo');
  const restartBtn = $('#chess-restart');
  const titleEl = $('#chess-title');

  const abort = new AbortController();
  const on = (el, type, fn) => el.addEventListener(type, fn, { signal: abort.signal });

  // Saved between visits
  const saved = load();

  // Current training session
  let opening = null;
  let book = null;
  let target = 0; // index of the line in training
  let startPly = 0; // the trainer played the moves before this one, because the user knows them
  let guided = false; // shows every move of the user
  let steps = []; // [{ san, move, why, mistake }]
  let positions = [startPosition()];
  let pending = null; // a move that the book does not have: { san, move, kind, text, reply }
  let hint = 0; // 0 = none, 1 = which piece, 2 = full move
  let clean = true; // no mistake and no full hint in this run
  let done = false;
  let selected = -1;
  let viewPly = null; // looks at an earlier position when set
  let flipped = false;
  let focusSq = -1;
  let timer = 0;
  let drag = null;
  let ignoreClick = false;

  function load() {
    const base = { filter: 'white', opponent: 'cpu', progress: {}, session: null };
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!raw || typeof raw !== 'object') return base;
      if (raw.filter in GROUPS || raw.filter === GUIDE) base.filter = raw.filter;
      if (raw.opponent === 'me') base.opponent = 'me';
      if (raw.progress && typeof raw.progress === 'object') base.progress = raw.progress;
      if (raw.session && Array.isArray(raw.session.moves)) base.session = raw.session;
    } catch {
      // ignore damaged or blocked storage
    }
    return base;
  }

  function save() {
    saved.session = opening && {
      opening: opening.id, target, startPly, guided, clean, moves: steps.map((s) => s.san),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // ignore
    }
  }

  // --- Progress ---
  const progressKey = (o, i) => `${o.id}/${o.lines[i].name}`;
  const progressOf = (o, i) => {
    const p = saved.progress[progressKey(o, i)];
    return { done: Number(p?.done) || 0, clean: Number(p?.clean) || 0 };
  };

  const isLearned = (o, i) => progressOf(o, i).clean > 0;
  const stateOf = (o, i) => STATES[isLearned(o, i) ? 'learned' : progressOf(o, i).done ? 'help' : 'new'];
  const learnedCount = (o) => o.lines.filter((_, i) => isLearned(o, i)).length;
  const followingLine = (from) => nextLine(opening.lines.length, from, (i) => isLearned(opening, i));

  // --- Session helpers ---
  const current = () => positions[positions.length - 1];
  const nodeHere = () => book.nodes.get(toFen(current()));
  const studentSide = () => (opening.side === 'w' ? 1 : -1);
  const isStudentTurn = () => current().turn === studentSide();
  const canMove = () => !done && !pending && viewPly === null && (saved.opponent === 'me' || isStudentTurn());

  function targetSan() {
    const line = book.lines[target];
    return line.sans[line.keys.indexOf(toFen(current()))];
  }

  /** True when the move stays on the line in training. Another move order is permitted. */
  const staysOnLine = (san) => book.lines[target].keys.includes(toFen(applySan(current(), san)));

  function openOpening(id, line = null, session = null) {
    opening = OPENINGS.find((o) => o.id === id);
    book = buildBook(opening);
    flipped = opening.side === 'b';
    titleEl.textContent = opening.name;
    listEl.hidden = true;
    trainerEl.hidden = false;
    if (session && book.lines[session.target]) resume(session);
    else startLine(book.lines[line] ? line : followingLine(-1));
  }

  /** Starts a line. Skips the first moves when the user knows them from a learned line. */
  function startLine(index, { fromMoveOne = false, guide = false } = {}) {
    reset(index);
    guided = guide;
    if (!fromMoveOne && !isLearned(opening, index)) {
      startPly = sharedStart(book, index, (i) => isLearned(opening, i));
      for (const san of book.lines[index].sans.slice(0, startPly)) push(san);
    }
    begin();
  }

  function resume(session) {
    reset(session.target);
    guided = session.guided === true;
    clean = session.clean !== false;
    for (const san of session.moves) {
      if (!nodeHere()?.moves.has(san) || !staysOnLine(san)) break; // the book changed since the last visit
      push(san);
    }
    startPly = Math.min(Number(session.startPly) || 0, steps.length);
    done = atEnd();
    begin();
  }

  function reset(index) {
    clearTimeout(timer);
    target = index;
    steps = [];
    positions = [startPosition()];
    startPly = 0;
    guided = false;
    pending = null;
    clean = true;
    done = false;
    selected = -1;
    viewPly = null;
    focusSq = parseSq(opening.side === 'w' ? 'e2' : 'e7');
  }

  function begin() {
    resetHint();
    save();
    render();
    scheduleReply();
  }

  const atEnd = () => toFen(current()) === book.lines[target].keys.at(-1);

  /** A guided run shows each move of the user at once. Such a run does not count as learned. */
  function resetHint() {
    hint = guided && !done && isStudentTurn() ? 2 : 0;
    if (hint) clean = false;
  }

  function push(san) {
    const pos = current();
    const { why, mistake } = nodeHere().moves.get(san);
    const move = fromSan(pos, san);
    steps.push({ san, move, why, mistake });
    positions.push(play(pos, move));
  }

  function commit(san) {
    push(san);
    selected = -1;
    viewPly = null;
    if (atEnd()) {
      done = true;
      const p = progressOf(opening, target);
      saved.progress[progressKey(opening, target)] = { done: p.done + 1, clean: p.clean + (clean ? 1 : 0) };
    }
    begin();
  }

  function scheduleReply() {
    clearTimeout(timer);
    if (done || pending || saved.opponent === 'me' || isStudentTurn()) return;
    timer = setTimeout(() => commit(targetSan()), REPLY_DELAY);
  }

  function tryMove(from, to) {
    // The book has no underpromotion, so a promotion always gives a queen.
    const move = legalMoves(current()).find((m) => m.from === from && m.to === to);
    selected = -1;
    if (!move) {
      render();
      return;
    }
    const san = toSan(current(), move);
    const node = nodeHere();
    if (node.moves.has(san)) {
      if (staysOnLine(san)) {
        commit(san);
        return;
      }
      const key = toFen(applySan(current(), san));
      const names = book.lines.filter((l) => l.keys.includes(key)).map((l) => l.name);
      hint = 0;
      pending = { san, move, kind: 'other', reply: null, text: [
        node.moves.get(san).why,
        `This move belongs to: ${names.join('; ')}.`,
        `You train “${book.lines[target].name}” now. Find the move for this line. This does not count as a mistake.`,
      ] };
      finishJudgement();
      return;
    }

    hint = 0;
    const known = node.alternatives.get(san);
    pending = known ? { san, move, kind: known.kind, text: [known.why], reply: null } : { san, move, kind: null, text: [], reply: null };
    render();
    if (known) finishJudgement();
    else timer = setTimeout(() => { // lets the board show the move before the search starts
      Object.assign(pending, judge(current(), move, {
        bookMoves: [...node.moves.keys()].map((s) => fromSan(current(), s)),
        history: steps.map((s) => s.move),
        laterSans: laterMoves(node),
      }));
      finishJudgement();
    }, 40);
  }

  function finishJudgement() {
    if (isStudentTurn() && !['ok', 'other'].includes(pending.kind)) clean = false;
    save();
    render();
  }

  /** Moves that the same side plays later in the lines through this position. */
  function laterMoves(node) {
    const key = toFen(current());
    const out = new Set();
    for (const i of node.lines) {
      const line = book.lines[i];
      for (let p = line.keys.indexOf(key) + 2; p < line.sans.length; p += 2) out.add(line.sans[p]);
    }
    return out;
  }

  function takeBack() {
    clearTimeout(timer);
    selected = -1;
    if (pending) {
      pending = null;
      resetHint();
    } else if (viewPly !== null) {
      viewPly = null;
    } else if (canTakeBack()) {
      do {
        steps.pop();
        positions.pop();
      } while (saved.opponent === 'cpu' && !isStudentTurn());
      done = false;
      startPly = Math.min(startPly, steps.length);
      resetHint();
      save();
    }
    render();
    scheduleReply();
  }

  const canTakeBack = () => steps.length > (saved.opponent === 'cpu' && opening.side === 'b' ? 1 : 0);

  function nextHint() {
    if (done) {
      startLine(followingLine(target));
      return;
    }
    if (!canMove()) return;
    selected = -1;
    if (hint === 2) {
      commit(targetSan());
      return;
    }
    hint++;
    if (hint === 2 && isStudentTurn()) clean = false;
    save();
    render();
  }

  // --- Rendering: list of openings ---
  function renderList() {
    clearTimeout(timer);
    opening = null;
    listEl.hidden = false;
    trainerEl.hidden = true;
    for (const input of root.querySelectorAll('input[name="chess-filter"]')) input.checked = input.value === saved.filter;
    cardsEl.classList.toggle('guide', saved.filter === GUIDE);
    if (saved.filter === GUIDE) {
      renderGuide();
      return;
    }
    cardsEl.innerHTML = OPENINGS.filter(GROUPS[saved.filter]).map((o) => {
      const learned = learnedCount(o);
      const withHelp = o.lines.filter((_, i) => stateOf(o, i) === STATES.help).length;
      const pos = o.start.split(' ').reduce(applySan, startPosition());
      return `<button class="chess-card panel" type="button" data-opening="${o.id}">
        ${miniBoard(pos, o.side === 'b')}
        <span class="chess-card-body">
          <strong>${escapeHtml(o.name)}</strong>
          <span class="chess-card-moves">${numbered(o.start.split(' '))}</span>
          <span class="chess-card-when"><b>Use it when:</b> ${escapeHtml(o.when)}</span>
          <span class="chess-card-idea">${escapeHtml(o.idea)}</span>
          <span class="chess-card-progress${learned === o.lines.length ? ' full' : ''}">${learned} of ${o.lines.length} lines learned${withHelp ? ` · ${withHelp} finished with mistakes or help` : ''}</span>
        </span>
      </button>`;
    }).join('');
  }

  const lineButton = (o, i, label, detail) =>
    `<button type="button" class="chess-guide-line" data-opening="${o.id}" data-line="${i}"><span>${stateOf(o, i).mark} ${escapeHtml(label)}</span><small>${escapeHtml(detail)}</small></button>`;

  function renderGuide() {
    cardsEl.innerHTML = GUIDE_SECTIONS.map(({ group, title, note }) => `
      <section class="panel chess-guide">
        <h3>${title}</h3>
        <p class="chess-guide-note">${note}</p>
        ${OPENINGS.filter(GROUPS[group]).map((o) => {
          const others = otherSide(o).flatMap((r) => r.lines.map((i) => lineButton(r.opening, i, r.opening.lines[i].name, r.opening.name))).join('');
          return `<details>
            <summary><strong>${escapeHtml(o.name)}</strong> <span class="chess-card-moves">${numbered(o.start.split(' '))}</span><small>${escapeHtml(o.when)}</small></summary>
            <h4>Which line for which moves</h4>
            ${o.lines.map((l, i) => lineButton(o, i, numbered(lineStart(o, i)), l.name)).join('')}
            ${others ? `<h4>Train the same position as ${o.side === 'w' ? 'Black' : 'White'}</h4>${others}` : ''}
          </details>`;
        }).join('')}
      </section>`).join('');
  }

  const numbered = (sans) => sans.map((s, i) => (i % 2 ? s : `${i / 2 + 1}. ${s}`)).join(' ');

  // --- Rendering: trainer ---
  function renderLines() {
    linesSummaryEl.textContent = `${learnedCount(opening)} of ${opening.lines.length} learned`;
    const html = opening.lines.map((l, i) => {
      const state = stateOf(opening, i);
      const now = i === target;
      return `<button type="button" class="chess-guide-line${now ? ' active' : ''}" data-line="${i}"${now ? ' aria-current="true"' : ''}>
        <span><span aria-hidden="true">${state.mark}</span> ${i + 1}. ${escapeHtml(l.name)}</span><small>${state.label}${now ? ' · On the board now' : ''}</small></button>`;
    }).join('');
    if (linesEl.dataset.html !== html) linesEl.innerHTML = linesEl.dataset.html = html;
  }

  function render() {
    if (!opening) return;
    renderBoard();
    renderStatus();
    renderCoach();
    renderMoves();
    renderLines();
    for (const input of root.querySelectorAll('input[name="chess-opponent"]')) input.checked = input.value === saved.opponent;

    hintBtn.textContent = done ? 'Next line' : ['Hint', 'Show the move', 'Play it for me'][hint];
    hintBtn.disabled = !done && !canMove();
    const canRepeat = done && viewPly === null;
    undoBtn.textContent = canRepeat ? 'Repeat line' : pending ? 'Try again' : viewPly !== null ? 'Back to now' : 'Take back';
    undoBtn.disabled = pending ? !pending.kind : viewPly === null && !canTakeBack();
    const undoIsMain = Boolean(pending) || viewPly !== null || (canRepeat && !clean);
    undoBtn.classList.toggle('btn-primary', undoIsMain);
    undoBtn.classList.toggle('btn-secondary', !undoIsMain);
    hintBtn.classList.toggle('btn-primary', !undoIsMain);
    hintBtn.classList.toggle('btn-secondary', undoIsMain);
  }

  function shownPosition() {
    if (viewPly !== null) return positions[viewPly + 1];
    return pending ? play(current(), pending.move) : current();
  }

  const squareAt = (col, row) => (flipped ? row * 16 + 7 - col : (7 - row) * 16 + col);

  function renderBoard() {
    const pos = shownPosition();
    const last = viewPly !== null ? steps[viewPly].move : pending ? pending.move : steps.at(-1)?.move;
    const targets = new Map(selected >= 0 ? legalMoves(current()).filter((m) => m.from === selected).map((m) => [m.to, m]) : []);
    const movable = canMove();
    const checkedKing = inCheck(pos) ? pos.b.indexOf(pos.turn * K) : -1;
    const hintFrom = hint && viewPly === null && !pending ? fromSan(current(), targetSan()) : null;

    [...boardEl.children].forEach((cell, i) => {
      const col = i % 8;
      const row = Math.floor(i / 8);
      const sq = squareAt(col, row);
      const piece = pos.b[sq];
      if (cell.dataset.piece !== String(piece)) {
        cell.dataset.piece = piece;
        cell.innerHTML = piece ? pieceSvg(piece) : '';
      }
      const mine = movable && piece * pos.turn > 0;
      const classes = ['chess-sq', (fileOf(sq) + rankOf(sq)) % 2 ? 'light' : 'dark'];
      if (mine) classes.push('movable');
      if (last && (sq === last.from || sq === last.to)) classes.push(pending?.kind && viewPly === null ? VERDICTS[pending.kind].tone : 'last');
      if (sq === selected) classes.push('selected');
      if (targets.has(sq)) classes.push(targets.get(sq).captured ? 'target capture' : 'target');
      if (sq === checkedKing) classes.push('check');
      if (hintFrom && sq === hintFrom.from) classes.push('hinted');
      cell.className = classes.join(' ');
      cell.dataset.sq = sq;
      cell.dataset.rank = col === 0 ? rankOf(sq) + 1 : '';
      cell.tabIndex = sq === focusSq ? 0 : -1;
      const name = piece ? `${piece > 0 ? 'white' : 'black'} ${PIECE_NAMES[Math.abs(piece)]}` : 'empty';
      cell.setAttribute('aria-label', `${sqName(sq)}, ${name}${sq === selected ? ', selected' : targets.has(sq) ? ', possible move' : ''}`);
    });

    $('#chess-files').innerHTML = [...(flipped ? 'hgfedcba' : 'abcdefgh')].map((f) => `<span>${f}</span>`).join('');

    const arrows = [];
    if (hint === 2 && hintFrom) arrows.push([hintFrom, 'good']);
    if (pending?.reply && viewPly === null) arrows.push([pending.reply, 'bad']);
    arrowsEl.innerHTML = arrows.map(([m, tone]) => arrow(m, tone)).join('');
  }

  function arrow({ from, to }, tone) {
    const centre = (sq) => (flipped ? [7.5 - fileOf(sq), rankOf(sq) + 0.5] : [fileOf(sq) + 0.5, 7.5 - rankOf(sq)]);
    const [x1, y1] = centre(from);
    const [x2, y2] = centre(to);
    const len = Math.hypot(x2 - x1, y2 - y1);
    const [ux, uy] = [(x2 - x1) / len, (y2 - y1) / len];
    const [bx, by] = [x2 - ux * 0.42, y2 - uy * 0.42];
    const pt = (x, y) => `${x.toFixed(3)},${y.toFixed(3)}`;
    return `<g class="${tone}"><line x1="${x1 + ux * 0.3}" y1="${y1 + uy * 0.3}" x2="${bx}" y2="${by}"/>` +
      `<polygon points="${pt(x2, y2)} ${pt(bx - uy * 0.24, by + ux * 0.24)} ${pt(bx + uy * 0.24, by - ux * 0.24)}"/></g>`;
  }

  function renderStatus() {
    const side = current().turn > 0 ? 'White' : 'Black';
    let text;
    if (viewPly !== null) text = `Position after ${moveLabel(viewPly)}`;
    else if (pending) text = pending.kind ? `${pending.san}: ${VERDICTS[pending.kind].label.toLowerCase()}` : 'Checking your move…';
    else if (done) text = clean ? 'Line learned, no mistakes!' : guided ? 'Line complete. Now play it from memory.' : 'Line complete, with mistakes or help';
    else if (!isStudentTurn()) text = saved.opponent === 'me' ? `Play the move of ${side}` : `${side} moves…`;
    else text = `Your move (${side})`;
    statusEl.textContent = text;
    lineNoteEl.textContent = `Line ${target + 1} of ${book.lines.length}: ${book.lines[target].name}`;
  }

  const moveLabel = (ply) => `${Math.floor(ply / 2) + 1}${ply % 2 ? '…' : '.'} ${steps[ply].san}`;

  const card = (tone, tag, title, body) =>
    `<article class="chess-note ${tone}"><p class="chess-note-tag">${escapeHtml(tag)}</p><h3>${escapeHtml(title)}</h3>${body}</article>`;
  const paragraphs = (list) => list.map((t) => `<p>${escapeHtml(t)}</p>`).join('');

  function stepCard(ply) {
    const step = steps[ply];
    const byStudent = (ply % 2 === 0) === (opening.side === 'w');
    const verdict = step.mistake ? VERDICTS.mistake : VERDICTS.book;
    return card(byStudent || step.mistake ? verdict.tone : 'plain', byStudent ? verdict.label : step.mistake ? 'Opponent: a common mistake' : 'Opponent', moveLabel(ply), paragraphs([step.why]));
  }

  /** Says what to do in this line. Stays visible until the first move of the user. */
  function goalCard() {
    const line = book.lines[target];
    const mine = line.sans.slice(steps.length).filter((_, i) => ((steps.length + i) % 2 === 0) === (opening.side === 'w')).length;
    const [me, other] = opening.side === 'w' ? ['White', 'Black'] : ['Black', 'White'];
    const text = [
      `The line starts: ${numbered(lineStart(opening, target))}`,
      ...(startPly ? ['You know the first moves from a line that you learned. They are on the board. Continue from here.'] : []),
      `Find the next ${mine} ${mine === 1 ? 'move' : 'moves'} for ${me}. ${saved.opponent === 'me' ? `You also play the moves of ${other}.` : `The computer plays ${other}.`}`,
      `The result: ${line.end}`,
      guided ? 'The arrow shows each move. Play the line from memory after this.' : 'You learn the line when you finish it without a mistake and without “Show the move”.',
    ];
    const button = guided ? '' : '<button type="button" class="btn btn-secondary chess-note-btn" data-action="guide">New to this line? Show me the moves</button>';
    return card('plain', `Your goal · ${stateOf(opening, target).label}`, line.name, paragraphs(text) + button);
  }

  const ideaCard = () => card('plain', 'The idea', opening.name, `${paragraphs([opening.idea, `Use it when: ${opening.when}`])}<ul>${opening.plans.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>`);

  function doneCard() {
    const count = learnedCount(opening);
    const total = opening.lines.length;
    const next = followingLine(target);
    const text = [
      book.lines[target].end,
      clean ? 'You learned this line.' : 'This line is not learned in this run. Repeat it without mistakes and without help.',
      count === total ? `You learned all ${total} lines of this opening.` : `${count} of ${total} lines learned.`,
      `Next line: ${book.lines[next].name}.`,
    ];
    return card('done', 'What now?', book.lines[target].name, paragraphs(text));
  }

  function renderCoach() {
    let html = '';
    const studentPlayed = steps.length - startPly > (opening.side === (startPly % 2 ? 'b' : 'w') ? 0 : 1);
    const intro = studentPlayed ? '' : goalCard();
    if (viewPly !== null) {
      html = stepCard(viewPly);
    } else if (pending) {
      const verdict = VERDICTS[pending.kind];
      if (verdict) html = card(verdict.tone, verdict.label, pending.san, paragraphs(pending.text) + '<p class="chess-note-next">Press “Try again”, or tap the board.</p>');
    } else if (hint) {
      const san = targetSan();
      const move = fromSan(current(), san);
      if (hint === 1) {
        const what = move.castle ? 'Think about the safety of the king.' : `Look at the ${PIECE_NAMES[Math.abs(move.piece)]} on ${sqName(move.from)}.`;
        html = intro + card('hint', 'Hint', what, paragraphs(['Which square is best for it?'].slice(move.castle ? 1 : 0)));
      } else {
        const { why, mistake } = nodeHere().moves.get(san);
        const others = [...nodeHere().moves.keys()].filter((s) => s !== san);
        const extra = others.length ? [`Also in this course: ${others.join(', ')}.`] : [];
        html = intro + card('hint', mistake ? 'The opponent often plays this mistake' : 'The move', san, paragraphs([why, ...extra]));
      }
    } else if (intro) {
      html = intro + (steps.length > startPly ? stepCard(steps.length - 1) : '') + (startPly ? '' : ideaCard());
    } else {
      html = steps.length > 1 ? stepCard(steps.length - 2) + stepCard(steps.length - 1) : stepCard(0);
      if (done) html = doneCard() + html;
    }
    if (coachEl.innerHTML !== html) coachEl.innerHTML = html;
  }

  function renderMoves() {
    const shown = viewPly ?? steps.length - 1;
    movesEl.innerHTML = steps.map((s, i) =>
      `${i % 2 ? '' : `<span class="chess-move-no">${i / 2 + 1}.</span>`}<button type="button" class="chess-move${i === shown ? ' active' : ''}" data-ply="${i}">${s.san}${s.mistake ? '?' : ''}</button>`,
    ).join('') || '<span class="chess-moves-empty">The moves appear here. Tap a move to see its reason again.</span>';
  }

  // --- Board input ---
  function buildBoard() {
    boardEl.innerHTML = '<button type="button" class="chess-sq"></button>'.repeat(64);
  }

  function tapSquare(sq) {
    focusSq = sq;
    if (pending || viewPly !== null) {
      if (!pending || pending.kind) takeBack();
      return;
    }
    if (!canMove()) return;
    const own = current().b[sq] * current().turn > 0;
    if (own) {
      selected = selected === sq ? -1 : sq;
      render();
    } else if (selected >= 0) {
      tryMove(selected, sq);
    }
  }

  on(boardEl, 'click', (e) => {
    const cell = e.target.closest('.chess-sq');
    if (!cell || ignoreClick) return;
    tapSquare(Number(cell.dataset.sq));
  });

  on(boardEl, 'pointerdown', (e) => {
    const cell = e.target.closest('.chess-sq.movable');
    if (!cell || e.button !== 0 || !e.isPrimary) return;
    drag = { from: Number(cell.dataset.sq), x: e.clientX, y: e.clientY, cell, ghost: null };
    // Touch input captures the pointer. Release it, so that the drop target is correct.
    if (cell.hasPointerCapture?.(e.pointerId)) cell.releasePointerCapture(e.pointerId);
  });

  on(document, 'pointermove', (e) => {
    if (!drag || !e.isPrimary) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
      selected = drag.from;
      render();
      drag.size = drag.cell.getBoundingClientRect().width;
      drag.ghost = drag.cell.firstElementChild.cloneNode(true);
      drag.ghost.classList.add('chess-ghost');
      drag.ghost.style.width = drag.ghost.style.height = `${drag.size}px`;
      root.append(drag.ghost);
      drag.cell.classList.add('dragging');
    }
    drag.ghost.style.transform = `translate(${e.clientX - drag.size / 2}px, ${e.clientY - drag.size / 2}px)`;
  });

  function endDrag(e, drop) {
    if (!drag || !e.isPrimary) return;
    const { from, ghost, cell } = drag;
    drag = null;
    if (!ghost) return; // a normal tap: the click event handles it
    ghost.remove();
    cell.classList.remove('dragging');
    ignoreClick = true;
    setTimeout(() => { ignoreClick = false; }, 0);
    const over = drop && document.elementFromPoint(e.clientX, e.clientY)?.closest('#chess-board .chess-sq');
    if (over && Number(over.dataset.sq) !== from) {
      focusSq = Number(over.dataset.sq);
      tryMove(from, focusSq);
    } else {
      selected = -1;
      render();
    }
  }
  on(document, 'pointerup', (e) => endDrag(e, true));
  on(document, 'pointercancel', (e) => endDrag(e, false));

  on(boardEl, 'keydown', (e) => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    const index = [...boardEl.children].indexOf(e.target.closest('.chess-sq'));
    if (!step || index < 0) return;
    e.preventDefault();
    const col = Math.min(7, Math.max(0, (index % 8) + step[0]));
    const row = Math.min(7, Math.max(0, Math.floor(index / 8) + step[1]));
    focusSq = squareAt(col, row);
    [...boardEl.children].forEach((c, i) => { c.tabIndex = i === row * 8 + col ? 0 : -1; });
    boardEl.children[row * 8 + col].focus();
  });

  // --- Other controls ---
  on(document, 'keydown', (e) => {
    if (!opening || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const action = { h: hintBtn, u: undoBtn, n: restartBtn, f: $('#chess-flip') }[e.key.toLowerCase()];
    if (!action) return;
    e.preventDefault();
    if (!e.repeat) action.click();
  });

  on(hintBtn, 'click', nextHint);
  on(undoBtn, 'click', () => {
    if (done && viewPly === null) startLine(target);
    else takeBack();
  });
  on(restartBtn, 'click', () => startLine(target, { fromMoveOne: true }));
  on(coachEl, 'click', (e) => {
    if (e.target.closest('[data-action="guide"]')) startLine(target, { guide: true });
  });
  on($('#chess-flip'), 'click', () => {
    flipped = !flipped;
    render();
  });
  on($('#chess-back'), 'click', () => {
    renderList();
    save();
    window.scrollTo(0, 0);
  });
  on(linesEl, 'click', (e) => {
    const el = e.target.closest('[data-line]');
    if (!el) return;
    startLine(Number(el.dataset.line));
    window.scrollTo(0, 0);
  });
  on(cardsEl, 'click', (e) => {
    const el = e.target.closest('[data-opening]');
    if (!el) return;
    openOpening(el.dataset.opening, el.dataset.line ? Number(el.dataset.line) : null);
    window.scrollTo(0, 0);
  });
  on(movesEl, 'click', (e) => {
    const el = e.target.closest('[data-ply]');
    if (!el || (pending && !pending.kind)) return;
    const ply = Number(el.dataset.ply);
    pending = null;
    selected = -1;
    viewPly = ply === steps.length - 1 ? null : ply;
    render();
  });
  for (const input of root.querySelectorAll('input[name="chess-filter"]')) {
    on(input, 'change', () => {
      saved.filter = input.value;
      save();
      renderList();
    });
  }
  for (const input of root.querySelectorAll('input[name="chess-opponent"]')) {
    on(input, 'change', () => {
      saved.opponent = input.value;
      selected = -1;
      if (!pending) resetHint();
      save();
      render();
      scheduleReply();
    });
  }

  // --- Init ---
  if (!document.getElementById('chess-p')) root.insertAdjacentHTML('afterbegin', PIECE_SYMBOLS);
  buildBoard();
  const session = saved.session;
  if (session && OPENINGS.some((o) => o.id === session.opening)) openOpening(session.opening, null, session);
  else renderList();

  return () => {
    clearTimeout(timer);
    abort.abort();
    drag?.ghost?.remove();
  };
}
