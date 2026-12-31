// Openings for White. The text format is described in book.js.

export const WHITE_OPENINGS = [
  {
    id: 'italian',
    name: 'Italian Game',
    side: 'w',
    start: 'e4 e5 Nf3 Nc6 Bc4',
    when: 'You play 1. e4 and Black answers 1...e5 and 2...Nc6.',
    idea: 'Develop fast and aim the bishop at f7, the weakest square near the black king.',
    plans: ['Castle short early.', 'Prepare d4 with the pawn move c3.', 'Watch for tactics on f7.'],
    lines: [
      { name: 'Classical: c3 and d4', moves: `
        e4 | Takes the centre and opens lines for the queen and the light-squared bishop.
        e5 | Black takes an equal share of the centre and stops an easy d4.
        ? Qh5 | The queen comes out too early. Black defends e5 with Nc6 and later gains time with g6 or Nf6.
        ~ Bc4 | The Bishop's Opening. It is a good move, but Nf3 attacks e5 at once and gives Black fewer choices.
        Nf3 | Develops a knight and attacks the pawn on e5. Black must react.
        Nc6 | Defends e5 and develops a piece.
        ? Nxe5 | The pawn on e5 is defended. Black plays Nxe5 and you lose a knight for a pawn.
        Bc4 | The Italian bishop. It points at f7, which only the black king defends. It also clears the way to castle.
        Bc5 | Black copies the idea and points at f2.
        ? Ng5 | Now the black queen on d8 guards g5. Black plays Qxg5 and wins the knight.
        ~ O-O | Safe and good. This course plays c3 first, to prepare d4 without delay.
        c3 | Prepares d4. If Black takes on d4, you take back with a pawn and own the centre.
        Nf6 | Develops and attacks the pawn on e4.
        d4 | Strikes in the centre and attacks the bishop on c5 with a pawn. You gain time.
        exd4 | Black must act, because two pieces were under pressure.
        ~ e5 | A sharp alternative. Black answers with d5 and the game becomes complicated.
        cxd4 | Two pawns side by side on d4 and e4. The bishop on c5 is attacked again.
        ? Bb6 | The bishop is safe, but White rolls forward with d5 and e5 and chases both knights.
        Bb4+ | The check saves the bishop and wins time. Other retreats let White roll the centre forward.
        ?! Kf1 | It avoids the trade, but you lose the right to castle.
        Bd2 | Blocks the check with a developing move. The safe choice.
        Bxd2+ | Black trades, because the bishop on b4 has no better square.
        ?! Qxd2 | Nothing protects e4 now. Black takes the pawn with Nxe4 and attacks your queen.
        Nbxd2 | Takes back, develops the last knight and defends e4. That is three jobs in one move.
        d5 | Black must break the strong pawn pair at once.
        exd5 | Trades, before Black takes on e4.
        Nxd5 | Black puts a knight in front of the d4 pawn. This blockade is Black's main plan.
        O-O | The king is safe. Next come Re1, Qb3 and a knight on e5 or e4.
      `, end: 'You have an open position with active pieces. The d4 pawn is isolated, so play actively: Re1, Qb3, Ne4. Do not trade every piece.' },
      { name: 'Quiet Italian: c3 and d3', from: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6', moves: `
        d3 | Defends e4 and keeps the position closed. You prepare d4 for later, when it is stronger.
        d6 | Defends e5 and opens the diagonal for the other bishop.
        ~ b4 | It chases the bishop, but it does not develop. Finish development first.
        O-O | King safety first. The rook also comes closer to the e-file.
        O-O | Black also castles.
        ?! Bg5 | Black has castled, so the pin is less strong. Black plays h6 and can chase the bishop with g5.
        ?! Re1 | The rook leaves f1, so f2 becomes weak. Black plays Ng4 and attacks f2 with two pieces.
        h3 | Stops Ng4, which attacks f2, and Bg4, which pins your knight.
        a6 | Makes a safe square on a7 for the bishop.
        Bb3 | Moves away before Na5 or b5 attacks the bishop. It keeps the aim at f7.
        Ba7 | The bishop is safe here and still looks at f2.
        Re1 | Now it is safe, because Ng4 is not possible. The rook supports e4 and a later d4.
      `, end: 'A slow and solid position. Move the b1 knight to g3 by d2 and f1. Play d4 when all your pieces are ready.' },
      { name: 'Fried Liver Attack', from: 'e4 e5 Nf3 Nc6 Bc4', moves: `
        Nf6 | Attacks e4, but the black queen no longer guards g5.
        ? Nxe5 | Black takes back with Nxe5. You get one pawn for a knight.
        ~ d3 | Solid and good. Ng5 is the sharp test that many players at this level do not know how to meet.
        Ng5 | Two pieces now attack f7. Black has only one good way to defend.
        d5 | The best defence. It blocks the bishop.
        ? Bxd5 | Black plays Nxd5. Now the black queen also attacks your knight on g5, and you lose a piece.
        exd5 | Takes the pawn and attacks the knight on c6.
        Nxd5? | It looks natural, but it lets White attack the king. Na5 is the correct move.
        Nxf7 | The Fried Liver. The knight attacks the queen and the rook at the same time, so the king must take it.
        Kxf7 | Black takes the knight, but the king is now in the open.
        ? Bxd5+ | You win back a piece, but Black takes with the queen. Your attack ends and you have too little for the knight.
        Qf3+ | Check, and also a second attack on the knight on d5.
        Ke6 | The only way to keep the extra knight. The king stands in the centre.
        ? Bxd5+ | It is too early. Black takes with the queen, and your attack is over. Add more attackers first.
        Nc3 | Adds a third attacker on d5. Development wins this attack, not single checks.
      `, end: 'You gave a knight for a strong attack. The knight on d5 is pinned to the king. Next moves: O-O, d4, Re1. Open lines as fast as possible.' },
      { name: 'Two Knights: Black plays Na5', from: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5', moves: `
        Na5 | The correct answer. Black attacks the bishop and avoids the Fried Liver.
        ~ d3 | It protects the bishop, but Black gets easy play with h6. The check on b5 keeps your extra pawn.
        Bb5+ | Saves the bishop with check. You stay one pawn ahead.
        c6 | Black blocks and offers a pawn to get active pieces.
        dxc6 | Takes the pawn and keeps the pressure.
        bxc6 | Black attacks the bishop and gets open lines.
        ? Bxc6+ | Black plays Nxc6 and wins a bishop for a pawn.
        Be2 | A safe retreat. From here the bishop also covers g4 and helps you to castle.
        h6 | Asks the knight to leave.
        ? Nxf7 | Now the bishop does not support this capture. Black plays Kxf7 and is a piece ahead.
        Nf3 | The knight returns and attacks e5.
        e4 | Black pushes the pawn and attacks the knight again.
        ?! Ng1 | The knight goes home and Black gets a big lead in development.
        Ne5 | An active square. The knight blocks the black pieces.
        Bd6 | Black attacks the knight and develops.
        d4 | Supports the knight and opens the bishop on c1.
      `, end: 'You are one pawn ahead. Black has active pieces. Castle, trade some pieces and keep the extra pawn.' },
      { name: 'Trap: Black plays 3...Nd4', from: 'e4 e5 Nf3 Nc6 Bc4', moves: `
        Nd4? | A trap. Black offers the e5 pawn and hopes that you take it.
        ? Nxe5 | This is the trap. Black plays Qg5 and attacks the knight on e5 and the pawn on g2. After Nxf7, Qxg2 gives Black a winning attack.
        Nxd4 | Simple and strong. You trade the piece that Black moved twice.
        exd4 | Black takes back, but has doubled pawns and no developed pieces.
        O-O | Safe king and a big lead in development. The d4 pawn is weak.
      `, end: 'Black wasted time on a trap. Play c3 or d3, develop quickly and attack the d4 pawn.' },
    ],
  },

  {
    id: 'london',
    name: 'London System',
    side: 'w',
    start: 'd4 d5 Bf4',
    when: 'You play 1. d4. The setup works against almost every answer.',
    idea: 'Use one solid setup against almost everything: pawns on d4, e3 and c3, with the bishop on f4.',
    plans: ['Move the bishop to f4 before you play e3.', 'Put a knight on e5.', 'Attack the king with Bd3 and Qf3 or Qh5.'],
    lines: [
      { name: 'Main setup', moves: `
        d4 | Takes the centre. The queen on d1 already protects this pawn.
        d5 | Black takes the same share of the centre.
        ~ c4 | This is the Queen's Gambit. It is a good opening, but it is a different one.
        ~ Nf3 | A good London move too. This course plays Bf4 first.
        ~ e3 | It is solid, but it locks your bishop on c1 behind the pawns. In the London, the bishop comes out first.
        Bf4 | The London bishop. It leaves before e3 closes the door.
        Nf6 | Develops and controls e4.
        ~ Nc3 | This is the Jobava London. It blocks the c-pawn, which the classical London wants on c3.
        e3 | Supports d4 and opens the way for the bishop on f1.
        c5 | Black attacks your centre from the side.
        ~ dxc5 | A real alternative. You take a pawn and must hold it with b4. The London keeps the strong centre with c3.
        c3 | Supports d4. If Black takes, you take back with the e-pawn and get the half-open e-file.
        Nc6 | Develops and adds pressure on d4.
        ~ Nf3 | Also normal. Nd2 first keeps an answer ready against Qb6.
        Nd2 | Develops and keeps control of e4. The other knight goes to f3 next.
        e6 | Opens the dark-squared bishop, but it shuts in the bishop on c8.
        Ngf3 | Controls e5. This is the future home of a knight.
        Bd6 | Black wants to trade your best bishop.
        ~ Bxd6 | You help Black: after Qxd6 the queen is active and supports e5.
        Bg3 | Keeps the bishop. If Black takes on g3, you take with the h-pawn and open the h-file for your rook.
        O-O | Black castles.
        Bd3 | Points at h7, next to the black king. This is the key attacking piece.
        b6 | Prepares Bb7.
        Ne5 | The London knight. It is well supported and begins the attack on the king.
      `, end: 'You have the ideal London position. Next: f4 to support the knight, Qf3 or Qh5, and an attack on h7. Castle when you need to.' },
      { name: 'Black attacks b2 with Qb6', from: 'd4 d5 Bf4 Nf6 e3 c5 c3', moves: `
        Qb6 | Attacks b2, because the bishop left c1.
        ~ b3 | It protects the pawn, but the c3 pawn then needs care.
        ~ Qc2 | It protects b2. It is playable, but Qb3 asks Black a harder question.
        Qb3 | Protects b2 and offers a queen trade. If Black trades, you get the open a-file.
        c4 | Black refuses the trade and gains space.
        ~ Qxb6 | After axb6 Black gets the open a-file and can push b5 and b4.
        Qc2 | Steps back to a good diagonal. Black has no more pressure on d4.
        Nc6 | Develops.
        Nd2 | Prepares the break e4 and attacks the c4 pawn.
        g6 | Prepares Bf5 against your queen.
        Ngf3 | Finishes the development of the knights.
        Bf5 | Attacks the queen.
        Qc1 | A quiet, safe square. The queen still protects b2.
      `, end: 'Black closed the centre, so you have time. Your plan is Be2, O-O, and the breaks b3 or e4.' },
      { name: "Against the King's Indian setup", from: 'd4', moves: `
        Nf6 | Black waits before a pawn goes to the centre.
        Bf4 | The same London bishop move. The setup does not change.
        g6 | Black will put the bishop on g7.
        e3 | Supports d4 and opens the f1 bishop.
        Bg7 | The bishop looks at d4 and b2.
        Nf3 | Develops and controls e5.
        O-O | Black castles.
        ~ Bd3 | Normal in other lines. Here the g6 pawn blocks its diagonal, so e2 is a calmer square.
        Be2 | A modest square, because the g6 pawn blocks the d3-h7 diagonal.
        d6 | Black prepares e5.
        h3 | Makes a hole on h2. If Black plays Nh5 or e5, your bishop has a safe retreat.
        c5 | Attacks d4.
        ?! dxc5 | It opens the long diagonal for the bishop on g7 and gives up your centre.
        c3 | The solid pawn triangle b2, c3, d4. The bishop on g7 now looks at a wall.
        Nc6 | More pressure on d4, but the pawn is well protected.
        O-O | The king is safe and the setup is complete.
      `, end: 'Your centre is very solid. Next: Nbd2, a4 to gain space, and Re1 with e4 when it is ready.' },
      { name: 'Black copies with Bf5', from: 'd4 d5 Bf4', moves: `
        Bf5 | Black copies your idea. But the b7 pawn is now without its protector.
        ~ e3 | The normal setup move. It is good, but c4 first uses the weakness on b7 faster.
        c4 | Attacks d5. Together with Qb3 it hits both d5 and b7.
        e6 | Supports d5.
        Nc3 | More pressure on d5.
        Nf6 | Develops and protects d5.
        ?! c5 | You release the pressure on d5. Black later breaks with b6 or e5.
        e3 | Opens the f1 bishop and protects c4.
        c6 | Makes the centre solid, and lets the queen protect b7 from b6 or c7.
        Qb3 | Attacks b7. The bishop on f5 cannot go back to help.
        Qb6 | Black protects the pawn and offers a queen trade.
        c5 | Now this push is good. It gains time against the queen.
        Qxb3 | Black must trade or go back.
        axb3 | You get the open a-file for the rook. The b-pawn can go to b4 and b5.
      `, end: 'The queens are gone and you have the easier plan: b4, b5 and pressure on the a-file.' },
    ],
  },

  {
    id: 'queens-gambit',
    name: "Queen's Gambit",
    side: 'w',
    start: 'd4 d5 c4',
    when: 'You play 1. d4 and Black answers 1...d5.',
    idea: 'Offer the c-pawn to pull the black d-pawn away from the centre. You can win the pawn back.',
    plans: ['Put pressure on d5.', 'Win the c4 pawn back without panic.', 'Use the half-open c-file for a rook.'],
    lines: [
      { name: 'Declined: 2...e6', moves: `
        d4 | Takes the centre. The queen already protects this pawn.
        d5 | Black stops e4.
        c4 | The Queen's Gambit. You attack d5 with a side pawn. It is not a real sacrifice, because you can win the pawn back.
        e6 | Supports d5, but it shuts in the bishop on c8.
        ? c5 | You release the pressure on d5. Black gets a free game with b6 or e5.
        ~ Nf3 | Also a main move. Nc3 attacks d5 at once.
        Nc3 | Adds pressure on d5 and prepares e4.
        Nf6 | Develops and protects d5.
        ~ cxd5 | The Exchange Variation. It is good, but it frees the bishop on c8.
        Bg5 | Pins the knight that protects d5. The pressure grows.
        Be7 | Breaks the pin.
        ?! Bxf6 | You give up the bishop for no reason. Black has no problems left.
        e3 | Protects c4 and opens the f1 bishop. The other bishop is already outside the pawns.
        O-O | Black castles.
        Nf3 | Develops and controls e5.
        Nbd7 | Supports the other knight and prepares c5.
        Rc1 | Puts the rook on the file that will open. This makes c5 harder for Black.
        c6 | A solid move that protects d5 again.
        Bd3 | Develops and points at h7.
        dxc4 | Black waited until your bishop moved, so that it must move twice.
        Bxc4 | You win the pawn back and have more space.
      `, end: 'You have more space and easy moves: O-O, Qc2 or Qe2, and e4. The rook on c1 will be strong after the c-file opens.' },
      { name: 'Accepted: Black holds the pawn', from: 'd4 d5 c4', moves: `
        dxc4 | Black takes the pawn and gives up the centre.
        ~ Qa4+ | It wins the pawn back, but the queen comes out early and Black gains time against it.
        ~ e4 | A strong and sharp move. e3 is simpler to learn.
        ~ Nf3 | A main move that stops e5. This course plays e3 to win the pawn back at once.
        e3 | Opens the bishop. It now attacks c4.
        b5? | Black tries to keep the pawn. This is a common mistake.
        ~ b3 | It is possible, but a4 is much stronger.
        a4 | Attacks the base of the pawn chain. Black cannot hold it.
        c6? | Black protects b5, but this loses material.
        axb5 | Opens the long diagonal to the rook on a8.
        cxb5? | Black takes back and walks into the tactic.
        Qf3 | Attacks the rook on a8. The rook has no safe square, so Black loses at least a piece.
      `, end: 'You win material. Black must give a knight or a bishop to save the rook. This is why Black should not hold the c4 pawn.' },
      { name: 'Accepted: normal play', from: 'd4 d5 c4 dxc4 e3', moves: `
        Nf6 | Black develops and lets the pawn go. This is correct.
        ?! Qa4+ | There is no hurry. The bishop can take on c4 with a developing move.
        Bxc4 | You win the pawn back and develop at the same time.
        e6 | Closes the diagonal of your bishop.
        Nf3 | Develops and prepares to castle.
        c5 | Black attacks your centre.
        ~ dxc5 | It leads to an early queen trade and an equal endgame.
        O-O | King safety first. The rook can later go to d1.
        a6 | Prepares b5 against your bishop.
        ~ a4 | A main move too. It stops b5, but it weakens b4.
        Bb3 | Moves early, so that b5 does not win time. The bishop keeps its diagonal.
      `, end: 'You develop faster and have a central pawn majority. Plan: Nc3, Qe2, Rd1 and the push e4 or d5.' },
      { name: 'Slav Defence: 2...c6', from: 'd4 d5 c4', moves: `
        c6 | Supports d5 and keeps the bishop on c8 free.
        ~ Nc3 | Also good. Nf3 first is the most flexible order.
        Nf3 | Develops and stops e5.
        Nf6 | Develops and protects d5.
        ~ e3 | Solid, but it shuts in your bishop on c1.
        Nc3 | More pressure on d5.
        dxc4 | Black takes now, because b5 can protect the pawn.
        ~ e3 | It is playable, but Black keeps the pawn for a while with b5.
        a4 | Stops b5. You will win the pawn back without problems.
        Bf5 | The bishop leaves before e6. It also stops e4.
        e3 | Prepares Bxc4.
        e6 | Opens the other bishop.
        Bxc4 | The pawn is back and you develop.
        Bb4 | Uses the square that a4 made weak, and controls e4.
        O-O | The king is safe. Next you prepare e4 with Qe2.
      `, end: 'The main battle is about the push e4. Prepare it with Qe2 and Rd1.' },
      { name: 'Avoid the Elephant Trap', from: 'd4 d5 c4 e6 Nc3 Nf6 Bg5', moves: `
        Nbd7 | A normal move with a hidden trap.
        ~ e3 | Safe and good. It avoids the trap completely.
        cxd5 | Trades in the centre. You must know what comes next.
        exd5 | Black takes back. The d5 pawn looks free, but it is not.
        ? Nxd5 | The Elephant Trap. Black plays Nxd5! After Bxd8, Bb4+ forces you to give the queen back, and Black is a piece ahead.
        e3 | Correct. You develop and leave the poisoned pawn alone.
        c6 | Protects d5.
        Bd3 | Develops and controls the diagonal to h7.
        Be7 | Breaks the pin.
        Qc2 | Supports the bishop and watches e4 and h7.
      `, end: 'You avoided the trap and have the Exchange structure. Plan: Nf3 or Nge2, castle, and push b4-b5 with a rook on b1.' },
      { name: 'Black plays 2...Nf6', from: 'd4 d5 c4', moves: `
        Nf6? | It protects d5 with a piece. Pawns do this job better.
        ~ Nc3 | A good move, but cxd5 uses the mistake at once.
        cxd5 | Now Black must take back with a piece.
        Nxd5 | The knight stands in the centre, but a pawn can chase it.
        ~ Nf3 | A strong move too. It stops the counter-blow e5.
        e4 | Takes the full centre and attacks the knight. You gain time.
        Nf6 | The knight goes back. Black has made three knight moves.
        Nc3 | Protects e4 and develops.
        e6 | Black opens a bishop.
        Nf3 | Develops and supports the centre.
      `, end: 'You have two pawns in the centre and more space. Develop with Bd3 and O-O, and be ready for e5.' },
    ],
  },

  {
    id: 'vienna',
    name: 'Vienna Game',
    side: 'w',
    start: 'e4 e5 Nc3',
    when: 'You play 1. e4 and Black answers 1...e5.',
    idea: 'Protect e4 first, then attack the centre with f4. Many opponents do not know this opening.',
    plans: ['Play f4 when the black knight is on f6.', 'Use the f-file after you castle.', 'Move the bishop to c4 if Black plays Nc6.'],
    lines: [
      { name: 'Gambit accepted', moves: `
        e4 | Takes the centre and opens lines for the queen and the bishop.
        e5 | Black takes an equal share of the centre.
        ~ Nf3 | This is the most common move, but it blocks the f-pawn. The Vienna keeps that pawn free.
        ? f4 | The King's Gambit. Black can take the pawn safely. The Vienna prepares this push with Nc3 first.
        Nc3 | The Vienna. It protects e4 and keeps the f-pawn free.
        Nf6 | The most natural reply. It attacks e4, but it allows a strong f4.
        ~ Bc4 | A good alternative. But Black can answer Nxe4 with tricky play.
        ~ Nf3 | A solid move. It gives up the f4 idea.
        f4 | The Vienna Gambit. It attacks e5. The knight on f6 will be in danger.
        exf4? | The common mistake. Black takes, but now e5 chases the knight.
        ? Nf3 | You miss the best moment. Push e5 at once, because the knight has no good square.
        e5 | Attacks the knight. It must go back to g8.
        Ng8 | Sad, but necessary. Black has no developed pieces.
        ?! d4 | Good for the centre, but Nf3 first stops the check on h4.
        Nf3 | Develops and stops Qh4+.
        d6 | Black attacks your strong pawn.
        d4 | Supports e5 and attacks f4 with the bishop from c1.
        dxe5 | Black opens the centre.
        ? Nxe5 | A natural capture, but Qh4+ becomes possible.
        Qe2 | Pins the e5 pawn to the king. You will win it back with a better position.
        Be7 | Blocks the e-file.
        Qxe5 | Wins the pawn back and attacks g7.
        Nf6 | Protects g7 and develops.
        Bxf4 | Wins the second pawn back. All your pieces come out quickly.
      `, end: 'You have both pawns back and better development. Castle long and attack on the e-file.' },
      { name: 'Gambit declined: 3...d5', from: 'e4 e5 Nc3 Nf6 f4', moves: `
        d5 | The best answer. Black strikes back in the centre.
        ?! exd5 | Black gets good play with exf4 or e4. Take on e5.
        fxe5 | Opens the f-file and attacks the knight.
        Nxe4 | The knight jumps to an active square.
        ~ Nxe4 | It helps Black. After dxe4 your knight has no good square and the d-file opens.
        ~ Qf3 | A sharp alternative that attacks the knight at once.
        Nf3 | Develops and stops Qh4+, which would be dangerous.
        Be7 | Black prepares to castle.
        d4 | Supports e5 and opens the bishop.
        O-O | Black castles.
        Bd3 | Attacks the knight on e4 and points at h7.
        f5 | Black protects the knight.
        exf6 | Takes en passant and opens the position.
        Bxf6 | Black takes back.
        O-O | The rook now works on the open f-file.
      `, end: 'The position is open and equal. Your rook on f1 and bishop on d3 look at the black king.' },
      { name: 'Black defends with d6', from: 'e4 e5 Nc3 Nf6 f4', moves: `
        d6 | Passive but solid. Black keeps e5.
        ? f5 | You release all the pressure on e5. Black opens the centre with d5.
        ?! fxe5 | It opens the f-file, but it also frees the black pieces.
        Nf3 | Develops and attacks e5 again.
        Nc6 | Protects e5.
        Bb5 | Pins the knight that protects e5.
        Bd7 | Breaks the pin.
        d3 | Protects e4 and opens the bishop on c1. Now you can castle.
      `, end: 'You have more space on the kingside. Castle, then use the f-file with fxe5 or f5.' },
      { name: 'Black plays Nc6 and Nf6', from: 'e4 e5 Nc3', moves: `
        Nc6 | Protects e5. Now f4 at once is less strong.
        ~ Nf3 | A solid move. It leads to the Three or Four Knights Game.
        ~ f4 | It is sharp. Without a knight on f6 to chase, Black can take on f4 more safely.
        Bc4 | Points at f7 and controls d5.
        Nf6 | Develops.
        ?! f4 | Too early here. Black has the strong reply Nxe4.
        d3 | Protects e4 and stops the trick Nxe4 with d5.
        Bc5 | Black develops the bishop to an active square.
        f4 | Now it is good. The centre is protected and the f-file will open.
        d6 | Protects e5.
        ?! fxe5 | It helps Black. After dxe5 the bishop on c8 is free and you do not keep the tension.
        Nf3 | Develops and adds pressure on e5.
      `, end: 'You have active play. Trade the bishop on c5 with Na4 so that you can castle short.' },
      { name: 'Early Qg4 attack', from: 'e4 e5 Nc3 Nc6 Bc4', moves: `
        Bc5 | Black copies. But nothing protects g7 now.
        ~ Nf3 | Safe and good, but it misses a chance to disturb Black.
        Qg4 | An early queen move with a reason: it attacks g7. Black cannot answer with Nf6, because Qxg7 follows.
        g6 | Protects g7, but the dark squares near the king are weak.
        Qf3 | Threatens mate on f7.
        Nf6 | Blocks the mate and develops.
        ~ Nd5 | It is playable. But Black trades with Nxd5, and you have fewer attackers.
        Nge2 | Develops and leaves the f-file free. Bg5 or d3 comes next.
        d6 | Opens the bishop on c8, which can attack your queen from g4.
        d3 | Opens the bishop on c1. Now Bg5 is a real threat, because of the pin on f6.
      `, end: 'Black has weak dark squares. Play Bg5 to pin the knight, and castle long if the centre is closed.' },
      { name: 'Early Qg4: Black plays Qf6', from: 'e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4', moves: `
        Qf6? | Protects g7 and attacks f2. It looks active but it is a big mistake.
        ? Qxd7+ | Black takes your queen with the bishop.
        ? Nf3 | It protects f2, but Black plays d5 and attacks your queen. Nd5 wins material.
        Nd5 | Attacks the queen, and also threatens the fork on c7.
        Qxf2+ | Black takes a pawn with check.
        Kd1 | The king is safe here. The threats on g7 and c7 stay.
      `, end: 'You threaten Qxg7 and Nxc7+. Black cannot stop both, so you win material.' },
    ],
  },

  {
    id: 'scotch',
    name: 'Scotch Game',
    side: 'w',
    start: 'e4 e5 Nf3 Nc6 d4',
    when: 'You play 1. e4 and Black answers 1...e5 and 2...Nc6.',
    idea: 'Open the centre at once. You get free pieces and clear plans.',
    plans: ['Keep a strong knight on d4.', 'Develop quickly in the open centre.', 'Castle before you attack.'],
    lines: [
      { name: 'Classical: 4...Bc5', moves: `
        e4 | Takes the centre and opens lines for the queen and the bishop.
        e5 | Black takes an equal share of the centre.
        Nf3 | Develops and attacks e5.
        Nc6 | Protects e5.
        ~ Bc4 | This is the Italian Game. It is a good opening, but a different one.
        ~ Bb5 | This is the Ruy Lopez. It is a good opening, but a different one.
        d4 | The Scotch. You open the centre at once.
        exd4 | Black must take. If not, dxe5 wins a pawn.
        ?! Bb5 | The pawn on d4 can wait, but Black gets easy development. This course takes back at once.
        ~ Bc4 | The Scotch Gambit. It is good, but it gives a pawn for a while.
        Nxd4 | You have a strong knight in the centre and free bishops.
        Bc5 | Attacks the knight on d4.
        ?! Nf5 | It attacks g7, but the knight leaves the centre. Black plays d5 or Qf6 with a fine game.
        ~ Nxc6 | A main move too. Black should answer with Qf6 first.
        ~ Nb3 | A main move too. It attacks the bishop.
        Be3 | Protects the knight and develops. It also sets a trap on the c5 bishop.
        Qf6 | More pressure on d4.
        ? Nc3 | It forgets the pressure. Black wins a pawn or breaks your structure after Bxd4.
        c3 | Protects d4 firmly.
        Nge7 | Develops and keeps the queen active.
        Bc4 | Develops, points at f7 and prepares to castle.
        O-O | Black castles.
        O-O | Both kings are safe. You can now prepare f4.
      `, end: 'Your centre is strong. Plan: Nd2, f4 and a kingside attack. Keep the knight on d4 well protected.' },
      { name: 'Schmidt: 4...Nf6', from: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', moves: `
        Nf6 | Attacks the pawn on e4.
        ? Bc4 | It leaves e4 without protection. Black takes: Nxe4.
        ~ Nxc6 | The sharp Mieses line with e5 next. Nc3 is easier.
        Nc3 | Protects e4 and develops.
        Bb4 | Pins the knight, so e4 is attacked again.
        ? Bd3 | The knight on d4 loses its protector. Black takes it with Nxd4.
        Nxc6 | Trades the attacked knight and breaks the black pawns.
        bxc6 | Black takes toward the centre.
        Bd3 | Protects e4 and prepares to castle.
        d5 | Black strikes in the centre.
        ?! e5 | The pawn goes too far. Black plays Ng4 and attacks it.
        exd5 | Opens the centre. Now the black king must hurry to safety.
        cxd5 | Black takes back.
        O-O | The king is safe and the pin on c3 is less dangerous.
        O-O | Black castles.
        Bg5 | Pins the knight and puts pressure on d5.
      `, end: 'The position is open and equal. Use the pin on f6. Qf3 is a useful next move.' },
      { name: 'Black plays Qh4', from: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', moves: `
        Qh4 | Attacks e4 with the queen. It wins a pawn, but Black loses time.
        ? Bd3 | It protects e4 but leaves the knight on d4. Black takes it with Nxd4.
        ~ Nb5 | Another strong idea that attacks c7. Nc3 is simpler.
        Nc3 | Protects e4 and develops. Now Nb5 or Nd5 is in the air.
        Bb4 | Pins the knight, so e4 is weak again.
        Be2 | Offers the e4 pawn. You will be far ahead in development.
        Qxe4 | Black takes the pawn. The queen is in the open centre.
        ~ Nxc6 | It removes the tension and helps Black.
        Nb5 | Attacks c7. The fork on c7 would win the rook.
        Bxc3+ | Black trades to reduce the attack.
        ? Nxc3 | The fork on c7 disappears, and Black can take on g2. Take with the pawn and keep the knight on b5.
        bxc3 | Keeps the threat on c7.
        Kd8 | The only good way to protect c7. Black cannot castle now.
        O-O | You are a pawn behind, but the black king is stuck in the centre.
      `, end: 'You have a strong attack for one pawn. Play Re1, Bf4 or Be3 and open the centre.' },
      { name: 'Black trades knights', from: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', moves: `
        Nxd4 | A common move at this level. It brings your queen to a great square.
        Qxd4 | The queen is strong in the centre, because no knight can attack it from c6.
        d6 | Opens the bishop and controls e5 and c5.
        ~ Bc4 | A good move. Nc3 keeps more options for this bishop.
        Nc3 | Develops and controls d5.
        Nf6 | Develops.
        ? e5 | It opens the centre too early. After dxe5 the queens go off and your advantage is gone.
        Bc4 | An active square that points at f7.
        Be7 | Prepares to castle.
        O-O | You also prepare to use the central files.
        O-O | Black castles.
        Bf4 | Every piece is developed. The rooks go to d1 and e1.
      `, end: 'You have more space and every piece is active. Put the rooks on d1 and e1 and prepare e5.' },
    ],
  },

  {
    id: 'ruy-lopez',
    name: 'Ruy Lopez',
    side: 'w',
    start: 'e4 e5 Nf3 Nc6 Bb5',
    when: 'You play 1. e4 and Black answers 1...e5 and 2...Nc6.',
    idea: 'Put pressure on the knight that protects e5. Build a strong centre step by step.',
    plans: ['Castle early.', 'Play Re1, c3 and then d4.', 'Keep the light-squared bishop.'],
    lines: [
      { name: 'Closed: main line', moves: `
        e4 | Takes the centre and opens lines for the queen and the bishop.
        e5 | Black takes an equal share of the centre.
        Nf3 | Develops and attacks e5.
        Nc6 | Protects e5.
        ~ Bc4 | This is the Italian Game. It is a good opening, but a different one.
        ~ d4 | This is the Scotch Game. It is a good opening, but a different one.
        Bb5 | The Ruy Lopez. You put pressure on the knight that protects e5.
        a6 | Asks the bishop: trade or go back?
        ~ Bxc6 | The Exchange Variation. It is playable, but Black gets the bishop pair. You do not really win e5, because Black has Qd4.
        ?! Bc4 | You lose time. Black got a6 for free compared with the Italian Game.
        Ba4 | Keeps the pressure and the bishop.
        Nf6 | Develops and attacks e4.
        ~ d3 | It protects e4 and is solid. Castling is more active.
        O-O | You do not need to protect e4 now. If Black takes it, you open the e-file with Re1 or d4.
        Be7 | Prepares to castle and closes the e-file.
        ? Nxe5 | Black takes back with Nxe5. You lose a knight for a pawn.
        Re1 | Protects e4. Now Bxc6 and Nxe5 is a real threat.
        b5 | Stops the threat.
        Bb3 | The bishop goes to the diagonal that points at f7.
        d6 | Protects e5 and opens the bishop on c8.
        ?! d4 | Too early. After the trades on d4, Black attacks your queen with c5 and then traps your bishop with c4.
        c3 | Prepares d4, and gives the bishop a safe square on c2.
        O-O | Black castles.
        ~ d4 | Playable, but Bg4 pins your knight and puts pressure on d4.
        h3 | Stops Bg4. Now d4 comes with full force.
      `, end: 'This is the most famous position in this opening. Next: d4, Nbd2, Nf1 and Ng3. Your centre gives you more space.' },
      { name: 'Berlin: 3...Nf6', from: 'e4 e5 Nf3 Nc6 Bb5', moves: `
        Nf6 | Attacks e4 instead of the bishop.
        ~ d3 | A solid and popular move. Castling keeps more active options.
        O-O | Offers e4, because the open e-file will help you.
        Nxe4 | Black takes the pawn, but the king is still in the centre.
        ~ d4 | The other main line. It leads to an endgame without queens.
        Re1 | Attacks the knight on the open file. You will win the pawn back.
        Nd6 | Goes back and attacks your bishop.
        ~ Bxc6 | You win the pawn back later, but you give up the bishop.
        Nxe5 | Wins the pawn back. A discovered check on the e-file is in the air.
        Be7 | Black closes the e-file just in time.
        Bf1 | Saves the bishop. It looks passive, but it protects the king and will come out later.
        Nxe5 | Black trades.
        Rxe5 | The rook takes back on a strong file.
        O-O | Black castles.
        d4 | Takes the centre and opens the bishop on c1.
      `, end: 'The position is calm and a little better for you. You have more space. Develop with Nc3, Bf4 and Re1.' },
      { name: 'Steinitz: 3...d6', from: 'e4 e5 Nf3 Nc6 Bb5', moves: `
        d6 | Protects e5, but it pins the knight on c6 to the king.
        ~ O-O | Good, but d4 uses the pin at once.
        ~ Bxc6+ | It breaks the pawns, but d4 keeps more pressure.
        d4 | Attacks e5 while the knight on c6 is pinned.
        Bd7 | Breaks the pin.
        Nc3 | Develops and protects e4.
        Nf6 | Develops and attacks e4.
        O-O | The king is safe and the rook goes to e1.
        Be7 | Prepares to castle.
        Re1 | Protects e4 and creates pressure on e5.
        exd4 | Black must release the centre. If Black castles, you win a pawn on e5.
        Nxd4 | You have a strong knight and more space.
      `, end: 'You have more space and free pieces. Black is solid but passive. Trade on c6 only if it helps you.' },
    ],
  },

  {
    id: 'four-knights',
    name: 'Four Knights Game',
    side: 'w',
    start: 'e4 e5 Nf3 Nc6 Nc3 Nf6',
    when: 'You play 1. e4 and Black answers 1...e5, 2...Nc6 and 3...Nf6.',
    idea: 'Develop both knights first and keep a safe centre. The rules are simple and there are few early traps.',
    plans: ['Move the bishop to b5, or open the centre with d4.', 'Castle early.', 'Pin the knight on f6 with Bg5.'],
    lines: [
      { name: 'Spanish: Black copies with Bb4', moves: `
        e4 | Takes the centre and opens lines for the queen and the bishop.
        e5 | Black takes an equal share of the centre.
        Nf3 | Develops and attacks e5.
        Nc6 | Protects e5.
        ~ Bc4 | This is the Italian Game. It is a good opening, but a different one.
        ~ Bb5 | This is the Ruy Lopez. It is a good opening, but a different one.
        ~ d4 | This is the Scotch Game. It is a good opening, but a different one.
        Nc3 | Develops the second knight and protects e4.
        Nf6 | Now all four knights are out. Black attacks e4, but your knight protects it.
        ? Nxe5 | The Halloween Gambit. Black plays Nxe5 and is a knight ahead. Your centre pawns do not give enough for it.
        ?! Bc4 | It looks natural, but it allows the fork trick. Black plays Nxe4, and after Nxe4 the pawn move d5 attacks your bishop and your knight.
        ~ d3 | Solid, but passive. It gives Black an easy game.
        Bb5 | The Spanish Four Knights. You put pressure on the knight that protects e5.
        Bb4 | Black copies your move and puts pressure on your knight.
        ~ d3 | It protects e4 and is solid. Castle first, because your king needs safety.
        O-O | King safety first. The pin on your knight also ends.
        O-O | Black copies again.
        ~ Bxc6 | A solid alternative. Black takes back with the d-pawn and gets the bishop pair.
        d3 | Protects e4 and opens the diagonal of the bishop on c1.
        d6 | Black does the same.
        Bg5 | Pins the knight on f6. Now Nd5 is a threat, because it attacks the pinned knight again.
        Bxc3 | Black removes the knight, so that it cannot go to d5.
        bxc3 | You take toward the centre. The c3 pawn supports d4, and you have the bishop pair.
        Qe7 | Black protects the knight and makes d8 free for the other knight.
        Re1 | Supports e4 and prepares d4.
      `, end: 'You have the bishop pair and a strong centre. Next: d4. Black often plays Nd8 and Ne6 to attack your bishop on g5.' },
      { name: 'Rubinstein: 4...Nd4', from: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5', moves: `
        Nd4 | Black attacks your bishop and offers the e5 pawn. This is a strong idea.
        ~ Ba4 | A main move, but Black gets active play with Bc5. The trade is simpler.
        ?! Nxe5 | Black plays Qe7 and wins the pawn back with active pieces.
        Nxd4 | The simple answer. You trade the piece that Black moved twice.
        exd4 | Black takes back and attacks your knight.
        e5 | A counterattack. You attack the knight on f6 and do not move your own knight.
        dxc3 | Black takes the knight.
        exf6 | You take a knight too. The material stays equal.
        Qxf6 | The safe way for Black.
        dxc3 | You take the pawn and open the bishop on c1.
        Qe5+ | Black gives a check to trade queens.
        ~ Be2 | It keeps the queens, but the bishop gets a passive square.
        Qe2 | Blocks the check and offers a trade.
      `, end: 'The position is equal and safe. After the queen trade, take with the king or the bishop, play Be3 and castle long if you can.' },
      { name: 'Black plays 4...Bc5', from: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5', moves: `
        Bc5 | A natural move, but the bishop can become a target of the push d4.
        ~ Nxe5 | The same trick one move early. It is good, but castle first to keep your king safe.
        O-O | King safety first. Now you threaten a tactic on e5.
        O-O | Black castles and does not see the threat.
        ~ d3 | It is solid, but you miss the tactic on e5.
        Nxe5 | The centre trick. You give the knight and win a piece back with a pawn fork.
        Nxe5 | Black takes the knight.
        d4 | The fork. The pawn attacks the bishop and the knight at the same time.
        Bd6 | Black protects the knight.
        ~ dxe5 | It wins the piece back at once, but Bxe5 gives Black easy play. The push f4 gains more space.
        f4 | Better than taking at once. The pawns push the black pieces back.
        Nc6 | The knight goes back.
        e5 | The next fork. You attack the bishop and the knight on f6, so you win a piece back.
      `, end: 'You get the piece back and have a strong centre with more space. Do not hurry: take the piece and develop your bishop on c1.' },
      { name: 'Black plays 4...a6', from: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5', moves: `
        a6 | Black plays as in the Ruy Lopez. But here e4 already has protection, so you can win the e5 pawn for a moment.
        ~ Ba4 | Playable. But you miss the chance to put Black under pressure.
        Bxc6 | Removes the knight that protects e5.
        dxc6 | Black takes back and opens the queen.
        ~ d3 | Safe, but Black has the bishop pair and no problems.
        Nxe5 | Takes the pawn. In the Ruy Lopez, Qd4 then attacks e5 and e4. Here your knight on c3 protects e4.
        Nxe4 | The best answer. Black gives a knight to win a piece back with the queen.
        Nxe4 | You take the knight.
        Qd4 | The queen attacks both of your knights.
        O-O | You give one knight back and castle. The black king is still on the open e-file.
        Qxe5 | Black takes a knight. The material is equal.
        d4 | Attacks the queen and opens the bishop on c1. You develop with gain of time.
      `, end: 'You are ahead in development and Black must be careful on the e-file. Next: Re1, then Bg5 or Bf4.' },
      { name: 'Scotch Four Knights: 4.d4', from: 'e4 e5 Nf3 Nc6 Nc3 Nf6', moves: `
        d4 | Opens the centre. This is the active choice, if you do not want the slow Bb5.
        exd4 | Black takes.
        ~ Nd5 | The Belgrade Gambit. It is tricky, but you give a pawn for a while.
        Nxd4 | You have a strong knight in the centre.
        Bb4 | Pins the knight on c3, so e4 is attacked.
        ? Bd3 | The knight on d4 loses its protector. Black takes it with Nxd4.
        Nxc6 | Trades the attacked knight. Now you have time to protect e4.
        bxc6 | Black takes toward the centre.
        Bd3 | Protects e4 and prepares to castle.
        d5 | Black strikes in the centre.
        ?! e5 | The pawn goes too far. Black plays Ng4 and attacks it.
        exd5 | Opens the centre.
        cxd5 | Black takes back.
        O-O | The king is safe and the pin on c3 is less dangerous.
        O-O | Black castles.
        Bg5 | Pins the knight and puts pressure on d5.
        c6 | Black protects d5.
        Qf3 | Attacks the pinned knight again and brings the queen near the black king.
      `, end: 'The position is open and equal, but you have active pieces. Next: Rae1 or Rad1, and use the pin on f6.' },
    ],
  },
];
