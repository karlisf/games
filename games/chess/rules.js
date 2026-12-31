// Chess rules plus a small tactical search. No dependencies, no DOM.
// Board: 0x88 array. Square = rank * 16 + file, a1 = 0. White pieces > 0, black < 0.

export const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
const LETTERS = '.PNBRQK';
const VALUE = [0, 100, 320, 330, 500, 900, 0];
const MATE = 100000;

const KNIGHT_STEPS = [33, 31, 18, 14, -33, -31, -18, -14];
const DIAGONALS = [17, 15, -17, -15];
const STRAIGHTS = [16, 1, -16, -1];
const ALL_DIRS = [...DIAGONALS, ...STRAIGHTS];

// Castling right bits: 1 = white O-O, 2 = white O-O-O, 4 = black O-O, 8 = black O-O-O
const CASTLE_LOSS = { 0: 2, 4: 3, 7: 1, 112: 8, 116: 12, 119: 4 };

export const fileOf = (sq) => sq & 7;
export const rankOf = (sq) => sq >> 4;
export const sqName = (sq) => 'abcdefgh'[fileOf(sq)] + (rankOf(sq) + 1);
export const parseSq = (name) => (name.charCodeAt(1) - 49) * 16 + name.charCodeAt(0) - 97;
export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export function fromFen(fen) {
  const [placement, turn, castling, ep] = fen.split(' ');
  const pos = { b: new Array(128).fill(0), turn: turn === 'b' ? -1 : 1, castle: 0, ep: -1 };
  placement.split('/').forEach((row, i) => {
    let sq = (7 - i) * 16;
    for (const ch of row) {
      if (ch >= '1' && ch <= '8') sq += Number(ch);
      else {
        const type = LETTERS.indexOf(ch.toUpperCase());
        pos.b[sq++] = ch === ch.toUpperCase() ? type : -type;
      }
    }
  });
  if (castling.includes('K')) pos.castle |= 1;
  if (castling.includes('Q')) pos.castle |= 2;
  if (castling.includes('k')) pos.castle |= 4;
  if (castling.includes('q')) pos.castle |= 8;
  if (ep && ep !== '-') pos.ep = parseSq(ep);
  return pos;
}

export const startPosition = () => fromFen(START_FEN);

export function toFen(pos) {
  const rows = [];
  for (let r = 7; r >= 0; r--) {
    let row = '';
    let gap = 0;
    for (let f = 0; f < 8; f++) {
      const p = pos.b[r * 16 + f];
      if (!p) { gap++; continue; }
      if (gap) { row += gap; gap = 0; }
      const ch = LETTERS[Math.abs(p)];
      row += p > 0 ? ch : ch.toLowerCase();
    }
    rows.push(row + (gap || ''));
  }
  const castling = ['K', 'Q', 'k', 'q'].filter((_, i) => pos.castle & (1 << i)).join('') || '-';
  // Report en passant only when a capture is possible, so that transpositions share a key.
  const ep = pos.ep >= 0 && legalMoves(pos).some((m) => m.ep) ? sqName(pos.ep) : '-';
  return `${rows.join('/')} ${pos.turn > 0 ? 'w' : 'b'} ${castling} ${ep}`;
}

export function attacked(b, sq, by) {
  for (const f of [-1, 1]) {
    const from = sq - by * 16 + f;
    if (!(from & 0x88) && b[from] === by * P) return true;
  }
  for (const s of KNIGHT_STEPS) {
    if (!((sq + s) & 0x88) && b[sq + s] === by * N) return true;
  }
  for (let i = 0; i < 8; i++) {
    const slider = i < 4 ? B : R;
    let to = sq + ALL_DIRS[i];
    if (!(to & 0x88) && b[to] === by * K) return true;
    while (!(to & 0x88)) {
      const p = b[to] * by;
      if (p === slider || p === Q) return true;
      if (p) break;
      to += ALL_DIRS[i];
    }
  }
  return false;
}

export function inCheck(pos, side = pos.turn) {
  const king = pos.b.indexOf(side * K);
  return king >= 0 && attacked(pos.b, king, -side);
}

function pseudoMoves(pos, capturesOnly) {
  const { b, turn } = pos;
  const out = [];
  const add = (from, to, extra) => out.push({ from, to, piece: b[from], captured: b[to], promo: 0, ...extra });
  const addPawn = (from, to, extra) => {
    if (rankOf(to) === 0 || rankOf(to) === 7) {
      for (const promo of [Q, R, B, N]) add(from, to, { promo });
    } else add(from, to, extra);
  };

  for (let from = 0; from < 120; from++) {
    if (from & 0x88) { from += 7; continue; }
    const type = b[from] * turn;
    if (type <= 0) continue;

    if (type === P) {
      const one = from + turn * 16;
      if (!(one & 0x88) && !b[one]) {
        if (!capturesOnly || rankOf(one) === 0 || rankOf(one) === 7) addPawn(from, one);
        const two = one + turn * 16;
        if (!capturesOnly && rankOf(from) === (turn > 0 ? 1 : 6) && !b[two]) add(from, two);
      }
      for (const f of [-1, 1]) {
        const to = one + f;
        if (to & 0x88) continue;
        if (b[to] * turn < 0) addPawn(from, to);
        else if (to === pos.ep) add(from, to, { ep: true, captured: -turn * P });
      }
      continue;
    }

    const steps = type === N ? KNIGHT_STEPS : type === B ? DIAGONALS : type === R ? STRAIGHTS : ALL_DIRS;
    const slides = type === B || type === R || type === Q;
    for (const s of steps) {
      for (let to = from + s; !(to & 0x88); to += s) {
        if (b[to] * turn > 0) break;
        if (b[to] || !capturesOnly) add(from, to);
        if (b[to] || !slides) break;
      }
    }

    if (type === K && !capturesOnly) {
      const home = turn > 0 ? 4 : 116;
      if (from !== home || attacked(b, home, -turn)) continue;
      const rights = turn > 0 ? pos.castle : pos.castle >> 2;
      if (rights & 1 && !b[home + 1] && !b[home + 2] && !attacked(b, home + 1, -turn)) add(home, home + 2, { castle: 1 });
      if (rights & 2 && !b[home - 1] && !b[home - 2] && !b[home - 3] && !attacked(b, home - 1, -turn)) add(home, home - 2, { castle: 2 });
    }
  }
  return out;
}

function make(pos, m) {
  const { b, turn } = pos;
  const undo = { castle: pos.castle, ep: pos.ep };
  b[m.from] = 0;
  b[m.to] = m.promo ? m.promo * turn : m.piece;
  if (m.ep) b[m.to - turn * 16] = 0;
  if (m.castle === 1) { b[m.to - 1] = b[m.to + 1]; b[m.to + 1] = 0; }
  if (m.castle === 2) { b[m.to + 1] = b[m.to - 2]; b[m.to - 2] = 0; }
  pos.castle &= ~((CASTLE_LOSS[m.from] || 0) | (CASTLE_LOSS[m.to] || 0));
  pos.ep = Math.abs(m.piece) === P && Math.abs(m.to - m.from) === 32 ? (m.from + m.to) / 2 : -1;
  pos.turn = -turn;
  return undo;
}

function unmake(pos, m, undo) {
  const { b } = pos;
  pos.turn = -pos.turn;
  pos.castle = undo.castle;
  pos.ep = undo.ep;
  b[m.from] = m.piece;
  b[m.to] = m.ep ? 0 : m.captured;
  if (m.ep) b[m.to - pos.turn * 16] = m.captured;
  if (m.castle === 1) { b[m.to + 1] = b[m.to - 1]; b[m.to - 1] = 0; }
  if (m.castle === 2) { b[m.to - 2] = b[m.to + 1]; b[m.to + 1] = 0; }
}

export function play(pos, m) {
  const next = { ...pos, b: pos.b.slice() };
  make(next, m);
  return next;
}

export function legalMoves(pos) {
  return pseudoMoves(pos, false).filter((m) => {
    const undo = make(pos, m);
    const ok = !inCheck(pos, -pos.turn);
    unmake(pos, m, undo);
    return ok;
  });
}

export function toSan(pos, m) {
  const type = Math.abs(m.piece);
  let san;
  if (m.castle) san = m.castle === 1 ? 'O-O' : 'O-O-O';
  else if (type === P) {
    san = (m.captured ? `${sqName(m.from)[0]}x` : '') + sqName(m.to) + (m.promo ? `=${LETTERS[m.promo]}` : '');
  } else {
    const twins = legalMoves(pos).filter((o) => o.piece === m.piece && o.to === m.to && o.from !== m.from);
    let from = '';
    if (twins.length) {
      if (twins.every((o) => fileOf(o.from) !== fileOf(m.from))) from = sqName(m.from)[0];
      else if (twins.every((o) => rankOf(o.from) !== rankOf(m.from))) from = sqName(m.from)[1];
      else from = sqName(m.from);
    }
    san = LETTERS[type] + from + (m.captured ? 'x' : '') + sqName(m.to);
  }
  const next = play(pos, m);
  if (inCheck(next)) san += legalMoves(next).length ? '+' : '#';
  return san;
}

export function fromSan(pos, san) {
  return legalMoves(pos).find((m) => toSan(pos, m) === san) || null;
}

export function material(pos) {
  let sum = 0;
  for (const p of pos.b) sum += p > 0 ? VALUE[p] : -VALUE[-p];
  return sum;
}

// --- Tactical search: finds material loss and mates a few moves deep ---

function evaluate(pos) {
  let score = 0;
  for (let sq = 0; sq < 120; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    const p = pos.b[sq];
    if (!p) continue;
    const type = Math.abs(p);
    const side = p > 0 ? 1 : -1;
    const centre = 7 - Math.abs(2 * fileOf(sq) - 7) / 2 - Math.abs(2 * rankOf(sq) - 7) / 2; // 0..6
    let v = VALUE[type];
    if (type === P) v += centre * 3;
    else if (type === N) v += centre * 7;
    else if (type === B) v += centre * 4 + (rankOf(sq) === (side > 0 ? 0 : 7) ? -10 : 0);
    else if (type === K) v -= centre * 6;
    score += side * v;
  }
  return score * pos.turn;
}

const byCapture = (a, b) =>
  (b.captured ? 10 * Math.abs(b.captured) - Math.abs(b.piece) : -9) -
  (a.captured ? 10 * Math.abs(a.captured) - Math.abs(a.piece) : -9);

function negamax(pos, depth, alpha, beta, ply) {
  const checked = inCheck(pos);
  const quiet = depth <= 0 && !(checked && ply < 8);
  let best = -MATE + ply;
  let line = [];
  if (quiet) {
    best = evaluate(pos);
    if (best >= beta) return { score: best, line };
    alpha = Math.max(alpha, best);
  }
  let legal = 0;
  for (const m of pseudoMoves(pos, quiet).sort(byCapture)) {
    const undo = make(pos, m);
    if (inCheck(pos, -pos.turn)) { unmake(pos, m, undo); continue; }
    legal++;
    const reply = negamax(pos, depth - 1, -beta, -alpha, ply + 1);
    unmake(pos, m, undo);
    if (-reply.score > best) {
      best = -reply.score;
      line = [m, ...reply.line];
    }
    alpha = Math.max(alpha, best);
    if (alpha >= beta) break;
  }
  if (!legal && !quiet && !checked) best = 0; // stalemate
  return { score: best, line };
}

/** Best play for the side to move. `score` is in centipawns for that side; `mate` is true for a forced mate. */
export function search(pos, depth = 3) {
  const { score, line } = negamax({ ...pos, b: pos.b.slice() }, depth, -Infinity, Infinity, 0);
  return { score, line, mate: Math.abs(score) > MATE - 100 };
}
