// Explains moves that the opening book does not know.
// Two sources: a short tactical search (does it lose material?) and opening principles.

import { P, N, B, R, Q, K, fileOf, rankOf, inCheck, material, play, search, toSan } from './rules.js';

const HOME_PIECES = [[1, N], [2, B], [5, B], [6, N]];

function lineToSan(pos, moves) {
  const sans = [];
  for (const m of moves) {
    sans.push(toSan(pos, m));
    pos = play(pos, m);
  }
  return { sans, end: pos };
}

function tacticalResult(pos, move) {
  const after = play(pos, move);
  const { score, line, mate } = search(after, 3);
  const { sans, end } = lineToSan(after, line);
  return { score: -score, material: material(end) * pos.turn, sans, line, mate: mate && score > 0 };
}

const worth = (loss) =>
  loss >= 800 ? 'the queen' : loss >= 450 ? 'a rook or more' : loss >= 250 ? 'a piece' : loss >= 150 ? 'material' : 'a pawn';

/** Opening principles that apply to this move. `history` is a list of earlier move objects. */
export function principles(pos, move, history) {
  const good = [];
  const bad = [];
  const type = Math.abs(move.piece);
  const side = pos.turn;
  const backRank = side > 0 ? 0 : 7;
  const canCastle = pos.castle & (side > 0 ? 3 : 12);
  const undeveloped = HOME_PIECES.filter(([f, t]) => pos.b[backRank * 16 + f] === side * t).length;
  const fromHome = rankOf(move.from) === backRank;
  const file = fileOf(move.to);
  const ownRank = side > 0 ? rankOf(move.to) : 7 - rankOf(move.to);

  if (inCheck(play(pos, move))) good.push('It gives check.');
  if (move.castle) good.push('It brings the king to safety.');
  if ((type === N || type === B) && fromHome) good.push('It develops a new piece.');
  if (type === P && (file === 3 || file === 4) && ownRank === 3) good.push('It takes space in the centre.');

  if (type === K && !move.castle && canCastle) bad.push('The king moves, so you lose the right to castle.');
  if (type === R && canCastle && fromHome) bad.push('The rook moves before you castle. You lose the right to castle on that side.');
  if (type === Q && undeveloped >= 2 && !move.captured) bad.push('The queen comes out early. The opponent can develop pieces and attack it at the same time.');
  if (type === N && (file === 0 || file === 7)) bad.push('A knight on the edge controls fewer squares.');
  if ((type === N || type === B) && !fromHome && !move.captured && undeveloped >= 2 && history.some((m) => m.to === move.from && m.piece === move.piece)) {
    bad.push(`You move the same piece again, but ${undeveloped} other pieces still wait at home.`);
  }
  if (type === P && file === 5 && !move.captured && pos.b[backRank * 16 + 4] === side * K) bad.push('This pawn move opens lines to your king.');
  if (type === P && (file === 0 || file === 7) && !move.captured && undeveloped >= 2) bad.push('A pawn move on the edge does not help the centre or your development.');
  if (type === B && (file === 3 || file === 4) && ownRank === 2 && pos.b[(side > 0 ? 1 : 6) * 16 + file] === side * P) {
    bad.push('The bishop blocks your own centre pawn.');
  }
  return { good, bad };
}

/**
 * Judges a move that is not in the book.
 * bookMoves: move objects that the book has here. laterSans: moves of this side later in the same lines.
 */
export function judge(pos, move, { bookMoves, history, laterSans }) {
  const own = tacticalResult(pos, move);
  const book = bookMoves.map((m) => tacticalResult(pos, m)).sort((a, b) => b.score - a.score)[0];
  const loss = book ? Math.min(book.score - own.score, book.material - own.material) : 0;
  const { good, bad } = principles(pos, move, history);
  const san = toSan(pos, move);
  const opponent = pos.turn > 0 ? 'Black' : 'White';
  const text = [];
  let kind = 'ok';
  let reply = null;

  if (own.mate) {
    kind = 'bad';
    reply = own.line[0];
    text.push(own.sans.length === 1
      ? `${opponent} plays ${own.sans[0]}. This is mate.`
      : `${opponent} plays ${own.sans[0]} and forces mate.`);
  } else if (loss >= 80) {
    kind = loss >= 150 ? 'bad' : 'weak'; // one pawn is often a fair price in the opening
    reply = own.line[0];
    text.push(`This loses ${worth(loss)}. The strongest reply is ${own.sans[0]}.`);
    if (own.sans.length > 2) text.push(`Example: ${own.sans.slice(0, 4).join(', ')}.`);
  } else if (bad.length) {
    kind = 'weak';
  }

  text.push(...bad);
  const later = laterSans.has(san);
  if (kind !== 'bad') {
    text.push(...good);
    if (later) text.push('This move belongs to this opening, but later. Something else is more urgent now.');
    else if (kind === 'ok') text.push('It does not lose material, but it does not follow the plan of this opening.');
  }
  return { kind, text, reply };
}

