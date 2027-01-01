// Builds a searchable book from the opening texts.
//
// Text format, one move per line:   <move> | <reason>
//   Nf3 | ...    a book move. A "?" after the move marks an opponent mistake that you must punish.
//   ? Qh5 | ...  a common mistake, played instead of the next book move
//   ?! h3 | ... a weaker move, not a clear mistake
//   ~ d3 | ...   a playable move that does not belong to this course
// `from` holds the moves before the text. Another line explains those moves.
//
// The book uses positions, not move orders. Two lines that reach the same position share it.

import { startPosition, fromSan, play, toFen } from './rules.js';
import { WHITE_OPENINGS } from './openings-white.js';
import { BLACK_OPENINGS } from './openings-black.js';

const KINDS = { '?': 'bad', '?!': 'weak', '~': 'ok' };

export const OPENINGS = [...WHITE_OPENINGS, ...BLACK_OPENINGS];

/** Applies a SAN move (without annotation). Throws when the move is illegal. */
export function applySan(pos, san) {
  const move = fromSan(pos, san);
  if (!move) throw new Error(`Illegal move ${san} in ${toFen(pos)}`);
  return play(pos, move);
}

const cache = new Map();

/**
 * nodes: Map<positionKey, { moves: Map<san, { why, mistake }>, alternatives: Map<san, { why, kind }>, lines: Set<number> }>
 * lines: [{ name, end, sans, keys }]   keys[i] is the position before sans[i]; the last key is the final position.
 */
export function buildBook(opening) {
  if (cache.has(opening.id)) return cache.get(opening.id);

  const nodes = new Map();
  const nodeAt = (key) => {
    if (!nodes.has(key)) nodes.set(key, { moves: new Map(), alternatives: new Map(), lines: new Set() });
    return nodes.get(key);
  };

  const lines = opening.lines.map((source, index) => {
    let pos = startPosition();
    const line = { name: source.name, end: source.end, sans: [], keys: [] };
    const step = (san, why, mistake) => {
      const key = toFen(pos);
      const node = nodeAt(key);
      const next = applySan(pos, san);
      node.lines.add(index);
      const known = node.moves.get(san);
      if (!known) node.moves.set(san, { why, mistake });
      else if (!known.why) Object.assign(known, { why, mistake });
      line.sans.push(san);
      line.keys.push(key);
      pos = next;
    };

    for (const san of (source.from || '').split(' ').filter(Boolean)) step(san, '', false);
    for (const row of source.moves.split('\n')) {
      const text = row.trim();
      if (!text) continue;
      const cut = text.indexOf(' | ');
      const head = text.slice(0, cut);
      const why = text.slice(cut + 3);
      const alternative = /^(\?!?|~) (\S+)$/.exec(head);
      if (alternative) {
        applySan(pos, alternative[2]);
        const { alternatives } = nodeAt(toFen(pos));
        if (!alternatives.has(alternative[2])) {
          alternatives.set(alternative[2], { why, kind: KINDS[alternative[1]] });
        }
      } else {
        step(head.replace(/\?$/, ''), why, head.endsWith('?'));
      }
    }
    line.keys.push(toFen(pos));
    nodeAt(toFen(pos)).lines.add(index);
    return line;
  });

  const book = { nodes, lines };
  cache.set(opening.id, book);
  return book;
}

/** The shortest start of a line that no other line of the same opening has. */
export function lineStart(opening, index) {
  const all = buildBook(opening).lines.map((l) => l.sans);
  const own = all[index];
  let n = opening.start.split(' ').length;
  while (n < own.length && all.some((other, i) => i !== index && own.slice(0, n).every((san, k) => san === other[k]))) n++;
  return own.slice(0, n);
}

/** The number of first moves that a line shares with the other lines that pass the filter. */
export function sharedStart({ lines }, index, filter) {
  const own = lines[index].sans;
  let best = 0;
  lines.forEach(({ sans }, i) => {
    if (i === index || !filter(i)) return;
    let n = 0;
    while (n < own.length && own[n] === sans[n]) n++;
    best = Math.max(best, n);
  });
  return best;
}

/** The first line after `from` that is not learned. When there is none, the line after `from`. */
export function nextLine(count, from, isLearned) {
  const order = Array.from({ length: from < 0 ? count : count - 1 }, (_, k) => (from + 1 + k) % count);
  return order.find((i) => !isLearned(i)) ?? order[0];
}

/** Lines of the other colour that go through the start position of this opening. */
export function otherSide(opening) {
  const start = toFen(opening.start.split(' ').reduce(applySan, startPosition()));
  return OPENINGS.filter((o) => o.side !== opening.side)
    .map((o) => ({ opening: o, lines: buildBook(o).lines.flatMap((l, i) => (l.keys.includes(start) ? [i] : [])) }))
    .filter((r) => r.lines.length);
}
