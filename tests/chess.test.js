import test from 'node:test';
import assert from 'node:assert/strict';
import { fromFen, fromSan, legalMoves, play, startPosition } from '../games/chess/rules.js';
import { OPENINGS, buildBook, applySan, lineStart, nextLine, otherSide, sharedStart } from '../games/chess/book.js';
import { judge } from '../games/chess/coach.js';

const perft = (pos, depth) =>
  depth ? legalMoves(pos).reduce((sum, m) => sum + perft(play(pos, m), depth - 1), 0) : 1;

test('move generator matches the known perft counts', () => {
  assert.equal(perft(startPosition(), 3), 8902);
  assert.equal(perft(fromFen('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1'), 3), 97862);
  assert.equal(perft(fromFen('8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1'), 4), 43238);
  assert.equal(perft(fromFen('r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1'), 3), 9467);
});

test('opening ids and line names are unique', () => {
  assert.equal(new Set(OPENINGS.map((o) => o.id)).size, OPENINGS.length);
  for (const o of OPENINGS) assert.equal(new Set(o.lines.map((l) => l.name)).size, o.lines.length, o.id);
});

for (const opening of OPENINGS) {
  test(`${opening.id}: moves are legal and explained`, () => {
    opening.start.split(' ').reduce(applySan, startPosition());
    const { nodes, lines } = buildBook(opening); // throws on an illegal move
    for (const [key, node] of nodes) {
      for (const [san, { why }] of node.moves) assert.ok(why.length > 5, `no reason for ${san} in ${key}`);
      for (const [san, { why }] of node.alternatives) {
        assert.ok(why.length > 5, `no reason for ${san} in ${key}`);
        assert.ok(!node.moves.has(san), `${san} is both a book move and an alternative in ${key}`);
      }
    }
    const side = opening.side;
    for (const line of lines) {
      assert.ok(line.end, `${line.name} has no closing text`);
      const plies = line.sans.length;
      assert.equal(plies % 2 === 1 ? 'w' : 'b', side, `${line.name} must end with a move of the student`);
    }
    // A line must not end inside another line, or the trainer could stop too early.
    const ends = lines.map((l) => l.keys.at(-1));
    for (const end of ends) assert.equal(nodes.get(end).moves.size, 0, `a line ends inside another line: ${end}`);
  });
}

function judgeAfter(moves, san, bookSan, laterSans = []) {
  let pos = startPosition();
  const history = [];
  for (const s of moves.split(' ')) {
    const move = fromSan(pos, s);
    history.push(move);
    pos = play(pos, move);
  }
  return judge(pos, fromSan(pos, san), { bookMoves: [fromSan(pos, bookSan)], history, laterSans: new Set(laterSans) });
}

test('coach finds mate, material loss and broken principles', () => {
  const mate = judgeAfter('e4 e5 Qh5 Nc6 Bc4', 'a6', 'g6');
  assert.equal(mate.kind, 'bad');
  assert.match(mate.text[0], /Qxf7#.*mate/);

  const queen = judgeAfter('e4 e5', 'Qg4', 'Nf3');
  assert.equal(queen.kind, 'weak');
  assert.match(queen.text.join(' '), /queen comes out early/);

  const loss = judgeAfter('e4 e5 Nf3 Nc6', 'Ba6', 'Bc4');
  assert.equal(loss.kind, 'bad');
  assert.match(loss.text[0], /loses a piece.*bxa6/);

  const later = judgeAfter('e4 e5', 'd3', 'Nf3', ['d3']);
  assert.equal(later.kind, 'ok');
  assert.match(later.text.join(' '), /but later/);
});

test('guide: every line has its own start, and both sides are linked', () => {
  for (const o of OPENINGS) {
    assert.ok(o.when, o.id);
    const starts = o.lines.map((_, i) => lineStart(o, i).join(' '));
    assert.equal(new Set(starts).size, starts.length, o.id);
  }
  const links = otherSide(OPENINGS.find((o) => o.id === 'four-knights'));
  assert.deepEqual(links.map((r) => [r.opening.id, r.lines.length]), [['open-game', 4]]);
});

test('next line: goes in order, skips learned lines and never repeats the same line', () => {
  const next = (from, learned) => nextLine(5, from, (i) => learned.includes(i));
  assert.equal(next(-1, []), 0);
  assert.equal(next(-1, [0, 1]), 2);
  assert.equal(next(0, [0]), 1);
  assert.equal(next(4, [0, 4]), 1);
  assert.equal(next(2, [0, 1, 3, 4]), 3);
  assert.equal(next(4, [0, 1, 2, 3, 4]), 0);
});

test('a line starts where it leaves the learned lines', () => {
  const book = buildBook(OPENINGS.find((o) => o.id === 'four-knights'));
  assert.equal(sharedStart(book, 1, () => false), 0);
  assert.equal(sharedStart(book, 1, (i) => i === 0), 7); // up to 4. Bb5, then Black plays Nd4
  assert.equal(sharedStart(book, 4, (i) => i === 0), 6); // the user must choose 4. d4
  for (const o of OPENINGS) {
    const b = buildBook(o);
    b.lines.forEach((l, i) => assert.ok(sharedStart(b, i, () => true) < l.sans.length, l.name));
  }
});
