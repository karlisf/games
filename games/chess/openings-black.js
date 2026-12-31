// Openings for Black. The text format is described in book.js.

export const BLACK_OPENINGS = [
  {
    id: 'open-game',
    name: 'Classical 1...e5',
    side: 'b',
    against: 'e4',
    start: 'e4 e5',
    when: 'White plays 1. e4 and you want an equal share of the centre.',
    idea: 'Take your share of the centre. Learn a safe answer to every common attack of White.',
    plans: ['Protect e5 with Nc6.', 'Develop with Nf6 and castle quickly.', 'Play d5 when it is safe.'],
    lines: [
      { name: "Stop the Scholar's Mate", moves: `
        e4 | White takes the centre.
        e5 | You take an equal share of the centre and open your bishop and queen.
        Qh5 | White attacks e5 and f7 with the queen. The plan is a quick mate on f7.
        ? g6 | It attacks the queen, but White plays Qxe5+ and then takes the rook on h8.
        ? Ke7 | White plays Qxe5 mate.
        ~ Nf6 | It gives up the e5 pawn for quick development. Nc6 keeps the pawn.
        Nc6 | Protects e5 first. This is the most urgent threat.
        Bc4 | Now White threatens Qxf7 mate.
        ? Nf6 | It attacks the queen, but it does not stop Qxf7 mate.
        ? d6 | It does not protect f7. White plays Qxf7 mate.
        ~ Qe7 | It protects f7, but the queen blocks your bishop.
        g6 | Now it is correct. It blocks the queen, and e5 is protected.
        Qf3 | White threatens mate on f7 again.
        ? Bg7 | It does not stop the threat. White plays Qxf7 mate.
        ? Nd4 | It attacks the queen, but White plays Qxf7 mate.
        Nf6 | Blocks the queen and develops. The attack is over.
        Ne2 | White develops. The queen on f3 took the best square of this knight.
        ~ d6 | Solid. But Bg7 prepares to castle.
        Bg7 | Completes the kingside. You can castle now.
      `, end: 'White wasted time with the queen. You are ready to castle, and Nd4 or d5 can win more time.' },
      { name: 'Against the Italian Game', from: 'e4 e5', moves: `
        Nf3 | White attacks e5.
        ? f6 | It weakens your king. White can play Nxe5, and after fxe5 comes Qh5+ with a strong attack.
        ~ d6 | The Philidor Defence. It is solid, but it shuts in your bishop on f8.
        Nc6 | Protects e5 and develops a piece.
        Bc4 | The Italian bishop points at f7.
        ~ h6 | It stops Ng5, but you lose a move for development.
        ~ Be7 | Solid and passive. Bc5 is more active.
        ? Nd4 | A trick that fails if White simply takes: Nxd4. Then you have weak pawns and no development.
        Bc5 | An active square. The bishop looks at f2, and your queen still guards g5.
        c3 | White prepares d4.
        ? h6 | Too slow. White plays d4 with a big centre.
        Nf6 | Attacks e4, so White must be careful with d4.
        d3 | White protects e4 and chooses a quiet game.
        ?! Ng4 | One knight and one bishop are not enough. White answers with d4 and opens the centre while you are not castled.
        d6 | Protects e5 and opens your bishop on c8.
        O-O | White castles.
        O-O | Your king is safe.
        h3 | White stops Ng4 and Bg4.
        a6 | Makes a safe square on a7 for your bishop.
        Re1 | White supports e4.
        Ba7 | The bishop moves away before b4 or d4 attacks it. It still looks at f2.
      `, end: 'You are solid and equal. Next: h6, Re8 and Be6. Play d5 when it is well supported.' },
      { name: 'Against the Fried Liver', from: 'e4 e5 Nf3 Nc6 Bc4', moves: `
        Nf6 | Active, but you must know the answer to Ng5.
        Ng5 | White attacks f7 two times.
        ? Be7 | It does not protect f7. White takes there and wins at least a pawn while your king is unsafe.
        ? h6 | Too late. White plays Nxf7 and attacks the queen and the rook.
        d5 | The only good defence. It blocks the bishop.
        exd5 | White takes the pawn.
        ? Nxd5 | It looks natural, but White gets a strong attack with d4 or Nxf7. This is the Fried Liver.
        ~ Nd4 | A sharp alternative. Na5 is easier to learn.
        Na5 | Attacks the bishop. You give a pawn to get time and activity.
        Bb5+ | White saves the bishop with check.
        ~ Bd7 | Playable, but White keeps the extra pawn more easily.
        c6 | Blocks the check and opens lines.
        dxc6 | White is two pawns ahead for a moment.
        bxc6 | You take back and attack the bishop.
        Be2 | White goes back.
        h6 | Chases the knight and gains time.
        Nf3 | The knight goes back and attacks e5.
        ? Bd6 | It protects e5, but the bishop blocks your d-file. The push e4 is better, because it attacks the knight.
        e4 | Gains time again. White has moved this knight four times.
        Ne5 | White finds an active square.
        ~ Bc5 | Also active. Bd6 attacks the knight at once.
        Bd6 | Attacks the knight and develops.
      `, end: 'You are a pawn behind, but White has few developed pieces. Castle, play Re8 and attack the kingside.' },
      { name: 'Against the Ruy Lopez', from: 'e4 e5 Nf3 Nc6', moves: `
        Bb5 | White puts pressure on the knight that protects e5.
        ~ Nf6 | The Berlin Defence. It is very good, but a6 is the classical way.
        ~ d6 | Solid, but your knight is pinned.
        a6 | Asks the bishop to decide. If Bxc6 dxc6 and Nxe5, then Qd4 wins the pawn back.
        Ba4 | White keeps the pressure.
        ~ b5 | It is possible. But develop first and keep this push for the right moment.
        Nf6 | Develops and attacks e4.
        O-O | White lets you take on e4, because the e-file will open.
        ~ Nxe4 | The Open Ruy Lopez. It is good, but sharp.
        Be7 | Prepares to castle and closes the e-file.
        Re1 | White protects e4 and now threatens Bxc6 with Nxe5.
        ?! O-O | You forget the threat. White plays Bxc6 and Nxe5 and wins a pawn.
        b5 | Stops the threat on time.
        Bb3 | White moves the bishop to the diagonal to f7.
        ~ O-O | Very good too. It keeps the option d5.
        d6 | Protects e5 and opens your other bishop.
        c3 | White prepares d4.
        ~ Bg4 | A bit early. White plays d3 or h3 and the pin gives you nothing.
        O-O | Your king is safe. You are ready for the battle in the centre.
      `, end: 'You are solid. A common plan is Na5, c5 and Qc7 to fight against d4.' },
      { name: 'Against the Scotch Game', from: 'e4 e5 Nf3 Nc6', moves: `
        d4 | White opens the centre at once.
        ?! d6 | Too passive. White can play d5, chase your knight and gain space.
        exd4 | Take. This is the only good way to keep the balance.
        Nxd4 | White has a strong knight in the centre.
        ?! Nxd4 | You bring the white queen to a perfect square in the centre.
        ~ Bc5 | A main move too. It attacks the knight.
        Nf6 | Develops and attacks e4.
        Nc3 | White protects e4.
        ~ Bc5 | Playable. Bb4 puts more pressure on e4.
        Bb4 | Pins the knight and attacks e4 again.
        Nxc6 | White must trade, because e4 was in danger.
        ~ dxc6 | It leads to an endgame after Qxd8+. bxc6 keeps more play.
        bxc6 | Takes toward the centre. The c6 pawn supports d5.
        Bd3 | White protects e4.
        ~ O-O | Good too. d5 solves all problems at once.
        d5 | The freeing move. You strike in the centre.
        exd5 | White takes.
        cxd5 | You take back and have a healthy centre.
      `, end: 'You are equal and your pieces are active. Castle and play Bg4, Re8 or c6.' },
      { name: 'Against the Four Knights: Bb5', from: 'e4 e5 Nf3 Nc6', moves: `
        Nc3 | White develops and protects e4.
        ~ Bb4 | Playable. It leads to a Three Knights Game.
        ?! Bc5 | White can play Nxe5, and after Nxe5 the push d4 attacks your bishop and your knight.
        Nf6 | The Four Knights. You develop and attack e4.
        Bb5 | White puts pressure on the knight that protects e5.
        ~ Nd4 | The Rubinstein. It is very good, but it is sharper than Bb4.
        ~ d6 | Solid, but your knight on c6 is pinned.
        ~ Bc5 | Playable, but you must know the trick Nxe5 with d4.
        Bb4 | You do the same to White. It is simple and safe.
        O-O | White castles.
        O-O | You castle too.
        d3 | White protects e4.
        d6 | Protects e5 and opens your bishop on c8.
        Bg5 | White pins your knight. Now Nd5 is a threat.
        ?! Bg4 | Do not copy any longer. White plays Nd5 first and gets the attack.
        Bxc3 | Remove the knight before it jumps to d5.
        bxc3 | White takes back.
        Qe7 | Protects the knight on f6 and makes d8 free for your other knight.
      `, end: 'You are solid. Your plan is Nd8 and Ne6. From e6 the knight attacks the bishop on g5 and controls d4.' },
      { name: 'Against the Halloween Gambit', from: 'e4 e5 Nf3 Nc6 Nc3 Nf6', moves: `
        Nxe5? | White gives a knight for a pawn and wants to chase your knights with the centre pawns.
        ? Bb4 | You do not take the free piece. White can save the knight and keeps the extra pawn.
        Nxe5 | Take the knight. You are a piece ahead for one pawn.
        d4 | White attacks your knight.
        ?! Nc6 | You keep the piece, but White plays d5 and chases the knight again.
        Ng6 | A safe square. White cannot attack the knight quickly with a centre pawn.
        e5 | White attacks your other knight.
        ? Nh5 | White plays Qxh5 and wins the knight.
        Ng8 | Go home. It looks passive, but you keep the extra piece and have no weak points.
        Bc4 | White develops and points at f7.
        ? N8e7 | It blocks your bishop and your queen. White gets time for an attack on f7.
        d5 | Give one pawn back. You close the diagonal to f7 and open your bishop on c8.
        Bxd5 | White takes the pawn.
        c6 | Attacks the bishop and controls d5.
        Bb3 | White keeps the bishop on the diagonal to f7.
        Be6 | Blocks the diagonal and offers a trade. Trades help you, because you have an extra piece.
      `, end: 'You are a knight ahead for two pawns. Trade pieces, finish your development and castle. Do not try to win more pawns.' },
      { name: 'Four Knights: the fork trick', from: 'e4 e5 Nf3 Nc6 Nc3 Nf6', moves: `
        Bc4 | A natural move that is common at this level. It allows a tactic.
        ~ Bc5 | A normal move, but you miss the fork trick.
        ~ Bb4 | A normal move, but you miss the fork trick.
        Nxe4 | The fork trick. You give the knight for a moment, because d5 will attack two pieces.
        Nxe4 | White takes the knight.
        d5 | The fork. The pawn attacks the bishop and the knight, so you win a piece back.
        Bd3 | White saves the bishop and protects the knight.
        ?! f5 | It gives White time to save the knight. Take it now.
        dxe4 | You take the piece back.
        Bxe4 | White takes the pawn. The material is equal.
        Bd6 | Protects e5 and prepares to castle.
        d4 | White opens the centre.
        ~ exd4 | It is playable, but White can take on c6 with check and damage your pawns.
        Nxd4 | You trade a pair of knights and avoid doubled pawns.
        Nxd4 | White takes back.
        exd4 | You take the knight.
        Qxd4 | White takes the pawn. The material is equal again.
        O-O | Your king is safe. If White takes on h7, your king takes the bishop.
      `, end: 'You are equal, with easy development and the bishop pair ready. Next: Qe7 or Re8 against the bishop on e4.' },
      { name: 'Against the Scotch Four Knights', from: 'e4 e5 Nf3 Nc6 Nc3 Nf6', moves: `
        d4 | White opens the centre.
        ?! d6 | Too passive. White can take on e5 or push d5 and gains space.
        ~ Bb4 | Playable, but White can take on e5. Take on d4 first.
        exd4 | Take. This is the simple way to keep the balance.
        Nxd4 | White takes back. You have the same position as in the Scotch Game.
        Bb4 | Pins the knight and attacks e4 again.
        Nxc6 | White must trade, because e4 is in danger.
        bxc6 | Takes toward the centre. The c6 pawn supports d5.
        Bd3 | White protects e4.
        d5 | The freeing move. You strike in the centre.
        exd5 | White takes.
        cxd5 | You take back and have a healthy centre.
      `, end: 'You are equal and your pieces are active. Castle, protect d5 with c6 if necessary, and use the open b-file and e-file.' },
      { name: "Against the King's Gambit", from: 'e4 e5', moves: `
        f4 | White offers a pawn to open the f-file.
        ? f6 | It weakens your king and does not develop.
        ~ d5 | A sharp counter-gambit. Taking the pawn is simple and good.
        exf4 | Take the pawn. White must show that the attack is real.
        Nf3 | White stops Qh4+.
        ~ g5 | The old main move. It keeps the pawn, but the game becomes very sharp.
        ~ d6 | Solid. It prepares g5.
        d5 | Strikes back in the centre. You return the pawn for quick development.
        exd5 | White takes.
        ~ Qxd5 | It is playable, but Nc3 attacks your queen.
        Nf6 | Develops and attacks d5.
        Bc4 | White protects d5.
        Nxd5 | You win the pawn back.
        O-O | White castles.
        ~ Be6 | It supports the knight. Be7 is quicker for your king.
        Be7 | Closes the e-file and prepares to castle.
        d4 | White takes the centre.
        O-O | Your king is safe, and you still have the f4 pawn.
      `, end: 'You are safe and active. The knight on d5 protects f4. Next: c6 or Be6 and Nc6.' },
    ],
  },

  {
    id: 'caro-kann',
    name: 'Caro-Kann Defence',
    side: 'b',
    against: 'e4',
    start: 'e4 c6',
    when: 'White plays 1. e4 and you want a solid game.',
    idea: 'Support d5 with the c-pawn. You get a solid position and a free light-squared bishop.',
    plans: ['Move the c8 bishop out before you play e6.', 'Attack the white centre with c5.', 'Keep a solid pawn structure.'],
    lines: [
      { name: 'Advance Variation: 3.e5', moves: `
        e4 | White takes the centre.
        c6 | The Caro-Kann. You prepare d5 and keep the diagonal of your c8 bishop open.
        d4 | White takes the full centre.
        ?! e6 | It blocks your bishop and leaves you passive. The idea of c6 is d5.
        d5 | Attacks e4. White must decide.
        e5 | White closes the centre and gains space.
        ~ c5 | A modern and good move. Bf5 is easier to learn.
        ~ e6 | It shuts in your best bishop. Move the bishop first.
        Bf5 | The main idea of this opening. The bishop gets out before e6 closes the door.
        Nf3 | White develops calmly.
        e6 | Now it is time. It supports d5 and opens the f8 bishop.
        Be2 | White prepares to castle.
        ~ Nd7 | Good too. c5 attacks the centre at once.
        ?! Bb4+ | White plays c3 and gains time against your bishop.
        c5 | Attacks the base of the white pawn chain.
        Be3 | White protects d4.
        ~ Qb6 | It attacks b2, but White can answer with the sharp Nc3.
        cxd4 | Opens the position for your pieces.
        Nxd4 | White takes back and attacks your bishop.
        ? Be7 | You forget the bishop on f5. White takes it and damages your pawns.
        Ne7 | Protects the bishop and develops. The knight can later go to c6 or g6.
        O-O | White castles.
        Nbc6 | Develops and attacks the knight on d4.
      `, end: 'You have good pieces and clear pressure on d4 and e5. Finish with Be4 or Bg6, Be7 and O-O.' },
      { name: 'Exchange Variation', from: 'e4 c6 d4 d5', moves: `
        exd5 | White trades and opens the position.
        ~ Qxd5 | White attacks the queen with Nc3 or gains space with c4.
        cxd5 | Take with the pawn. You get an extra pawn in the centre.
        Bd3 | White stops Bf5.
        ~ Nf6 | Also good. Nc6 attacks d4 immediately.
        Nc6 | Develops and attacks d4.
        c3 | White protects d4.
        ~ e5 | It opens the centre, but your d5 pawn becomes weak.
        Nf6 | Develops and controls e4.
        Bf4 | White takes a good diagonal.
        ~ e6 | It is solid, but it shuts in your bishop on c8.
        Bg4 | The bishop comes out before e6. It also attacks the queen.
        Qb3 | White attacks b7, because your bishop left.
        ?! b6 | It weakens c6 and the light squares.
        ~ Na5 | It attacks the queen, but Qa4+ comes with check.
        Qd7 | Protects b7 and keeps the pieces together.
        Nd2 | White develops.
        e6 | Now you can close the diagonal. The bishop is already outside.
      `, end: 'You are equal. Play Bd6 to trade bishops, castle, and push the b-pawn to b4 (the minority attack).' },
      { name: 'Classical: 3.Nc3', from: 'e4 c6 d4 d5', moves: `
        Nc3 | White protects e4.
        ? Nf6 | White plays e5 and chases the knight. Your position becomes cramped.
        dxe4 | Take, so that White cannot gain space with e5.
        Nxe4 | White takes back with a strong knight.
        ~ Nf6 | Playable. After Nxf6+ your pawns are doubled.
        ~ Nd7 | A main move too. It prepares Nf6.
        Bf5 | The bishop comes out and attacks the knight.
        Ng3 | The knight moves away and attacks your bishop.
        ?! e6 | You must save the bishop first. White takes it and damages your pawns.
        Bg6 | A safe square on the good diagonal.
        h4 | White threatens h5 to trap your bishop.
        ? e6 | You forget the threat. White plays h5 and traps the bishop.
        ? Nf6 | White plays h5. The bishop has no good square.
        h6 | Makes a safe square on h7. This move is necessary.
        Nf3 | White wants to play Ne5.
        ~ Nf6 | Playable. White gets a strong knight on e5.
        Nd7 | Stops Ne5 and develops.
        h5 | White takes space.
        Bh7 | The bishop is safe.
        Bd3 | White wants to trade your good bishop.
        Bxd3 | Trade. If not, White controls the diagonal.
        Qxd3 | White takes back.
        e6 | Opens the f8 bishop. Your position is very solid.
      `, end: 'You have no weak points. Next: Ngf6, Be7 or Qc7, castle, and then attack the centre with c5.' },
      { name: 'Panov Attack: 4.c4', from: 'e4 c6 d4 d5 exd5 cxd5', moves: `
        c4 | White attacks d5 and wants open lines.
        ~ dxc4 | It helps White to develop: Bxc4 comes with gain of time.
        Nf6 | Protects d5 and develops.
        Nc3 | White adds pressure on d5.
        ~ Nc6 | A main move too, but it needs more theory.
        ? Bf5 | It leaves b7. White can play Qb3 and attack both b7 and d5.
        e6 | Makes d5 solid. Here the bishop on c8 must wait a little.
        Nf3 | White develops.
        ~ Bb4 | Active and good. Be7 is the easy choice.
        Be7 | Prepares to castle.
        cxd5 | White releases the tension.
        ~ exd5 | It is playable and equal. The knight on d5 is more active.
        Nxd5 | The knight blocks the isolated pawn on d4. This is your long-term target.
        Bd3 | White aims at h7.
        O-O | Your king is safe.
      `, end: 'White has an isolated pawn on d4. Block it, trade pieces and attack it. Next: Nc6, b6 and Bb7.' },
      { name: 'Against 2.Bc4', from: 'e4 c6', moves: `
        Bc4 | A common move at this level. It does not fit well against c6.
        ~ e6 | It is safe, but you miss a chance to gain time.
        d5 | Attacks the bishop and the centre at the same time.
        exd5 | White takes.
        cxd5 | You take back and attack the bishop again.
        Bb3 | The bishop goes back. White has lost time.
        ?! d4 | The pawn goes too far and becomes weak. It also opens the diagonal of the white bishop.
        Nf6 | Develops and protects d5.
        d4 | White takes a share of the centre.
        ~ Bg4 | Good too. White can answer with Ne2 or f3. This course develops the knight first.
        Nc6 | Develops and attacks d4.
        Nf3 | White develops.
        Bg4 | Now the pin is useful. It adds pressure on d4.
      `, end: 'You are already comfortable. Continue with e6, Bd6 and O-O. The white bishop on b3 looks at a wall.' },
    ],
  },

  {
    id: 'scandinavian',
    name: 'Scandinavian Defence',
    side: 'b',
    against: 'e4',
    start: 'e4 d5',
    when: 'White plays 1. e4 and you want little theory.',
    idea: 'Attack e4 on move one. White has few choices, so you have little theory to learn.',
    plans: ['Put the queen on a5.', 'Make a retreat square with c6.', 'Move the bishop out before e6.'],
    lines: [
      { name: 'Main line: 3...Qa5', moves: `
        e4 | White takes the centre.
        d5 | The Scandinavian. You attack e4 at once.
        exd5 | White takes the pawn.
        ~ Nf6 | A good alternative. You win the pawn back later.
        ~ c6 | This is a gambit. You give a pawn for quick development. This course takes the pawn back.
        Qxd5 | You take the pawn back. The queen is out early, so you must know the next move.
        Nc3 | White attacks your queen and develops.
        ?! Qe5+ | White blocks with Be2 and then gains more time with Nf3 or d4.
        ? Qc6 | White plays Bb5 and pins your queen to the king.
        ~ Qd8 | Safe, but it is passive.
        ~ Qd6 | A modern and good move. Qa5 is the classical one.
        Qa5 | The queen is safe here and pins ideas against the knight on c3.
        d4 | White takes the centre.
        ~ c6 | Good too. It only changes the order of the moves.
        ?! e5 | It opens the centre when White has better development.
        Nf6 | Develops and controls e4 and d5.
        Nf3 | White develops.
        ?! Ne4 | You move the same piece again. White can protect c3 with Bd2 or play Bd3.
        c6 | Makes a retreat for the queen on c7 or d8. It also controls d5.
        Bc4 | White points at f7.
        ?! b5 | It weakens c6. White plays Bb3 or Bd3 and has a better structure.
        Bf5 | The bishop comes out before e6.
        Bd2 | White prepares to attack your queen by moving the knight on c3.
        e6 | Closes the diagonal to f7 and opens the f8 bishop.
        Nd5 | A discovered attack on your queen.
        ? Qxd2+ | You get a bishop and a knight for the queen. That is not enough.
        Qd8 | The safe retreat. This is why you played c6.
        Nxf6+ | White trades.
        ~ gxf6 | A main move too. It gives a strong centre but a weaker king.
        Qxf6 | Takes back with a solid position.
      `, end: 'Your structure is like the Caro-Kann: solid with no weak pawns. Next: Nd7, Bd6 and O-O.' },
      { name: 'White plays 4.b4', from: 'e4 d5 exd5 Qxd5 Nc3 Qa5', moves: `
        b4? | White offers a pawn to attack your queen.
        ?! Qb6 | Safe, but you can simply take the pawn.
        ? Qe5+ | White blocks the check and gains time against your queen.
        Qxb4 | Take the pawn. The queen is safe if you know where to go.
        Rb1 | White attacks the queen with the rook.
        ~ Qa5 | It is possible, but Rb5 attacks the queen again.
        Qd6 | A central and safe square. White cannot chase the queen easily.
        Nf3 | White develops.
        Nf6 | Develops. You are a pawn ahead.
      `, end: 'You are a pawn ahead. White has some activity. Play c6 and e6, develop and castle.' },
      { name: 'White advances: 2.e5', from: 'e4 d5', moves: `
        e5 | White does not trade. This is a better French or Caro-Kann for you.
        ~ c5 | Good too. It attacks d4 before White plays it.
        ?! e6 | It shuts in your bishop. Move the bishop first.
        Bf5 | The bishop gets out before e6.
        d4 | White supports e5.
        e6 | Supports d5 and opens the f8 bishop.
        Nf3 | White develops.
        c5 | Attacks the base of the pawn chain. In the Caro-Kann this takes two moves, but here only one.
        c3 | White supports d4.
        Nc6 | More pressure on d4.
        Bb5 | White pins the knight.
        ~ a6 | Playable, but it asks the bishop to take. After Bxc6+ your pawns are weaker.
        Qb6 | Breaks the pressure, attacks the bishop and looks at b2.
      `, end: 'You have an easy game with pressure on d4 and b2. Next: Nge7, cxd4 and Be7.' },
      { name: 'White plays 3.Nf3', from: 'e4 d5 exd5 Qxd5', moves: `
        Nf3 | White does not attack the queen.
        ~ Nf6 | Solid. Bg4 is more active.
        Bg4 | Pins the knight to the queen.
        Be2 | White breaks the pin.
        ?! Bxf3 | You give a bishop for a knight without need. White takes with the bishop and attacks your queen.
        Nc6 | Develops and prepares to castle long.
        O-O | White castles.
        Nf6 | Develops the last knight.
        d4 | White takes the centre.
        O-O-O | Your king is safe and the rook attacks d4 at once.
      `, end: 'You have active pieces and pressure on d4. The kings are on opposite sides, so play fast: e5 or Qh5.' },
    ],
  },

  {
    id: 'french',
    name: 'French Defence',
    side: 'b',
    against: 'e4',
    start: 'e4 e6',
    when: 'White plays 1. e4 and you want a closed, solid game.',
    idea: 'Build a solid chain with e6 and d5. Then attack the white centre with c5.',
    plans: ['Play c5 to attack d4.', 'Put pressure on d4 with Nc6 and Qb6.', 'Find a good role for the c8 bishop.'],
    lines: [
      { name: 'Advance Variation: 3.e5', moves: `
        e4 | White takes the centre.
        e6 | The French. You prepare d5.
        d4 | White takes the full centre.
        ~ c5 | It leads to a different opening. In the French, d5 comes first.
        d5 | Attacks e4.
        e5 | White closes the centre and gains space.
        ~ Ne7 | Too passive. Attack the pawn chain at once.
        ?! f6 | It weakens your king. White can play Bd3 with the threat Qh5+.
        c5 | Attacks d4, the base of the chain. This is the most important move in the French.
        c3 | White supports d4.
        ~ cxd4 | It is early. It frees the c3 square for the white knight.
        Nc6 | More pressure on d4.
        Nf3 | White protects d4 again.
        ~ Bd7 | Good too. Qb6 puts pressure on d4 and b2.
        Qb6 | Attacks d4 and b2 at the same time.
        Be2 | White prepares to castle.
        ? c4 | You release the pressure on d4. White gets a free hand on the kingside.
        cxd4 | Opens the c-file. Now d4 needs permanent protection.
        cxd4 | White takes back.
        ?! Bb4+ | White can block with Nc3 and develop a piece.
        Nh6 | The knight goes to f5 to attack d4 again.
        Nc3 | White develops.
        ? Qxb2 | The pawn is protected. White plays Bxb2 and wins your queen.
        Nf5 | Three pieces now attack d4.
      `, end: 'The pressure on d4 ties down White. Next: Bd7, Be7 or Bb4, and castle.' },
      { name: 'Trap on d4: 6.Bd3', from: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6', moves: `
        Bd3 | White puts the bishop on an active square. d4 has one protector less.
        cxd4 | Opens the game in the centre.
        cxd4 | White takes back. The d4 pawn looks free.
        ? Nxd4 | The trap. After Nxd4 Qxd4, White plays Bb5+ and wins your queen.
        Bd7 | Correct. You stop the check on b5 first. Now you really threaten to take on d4.
        O-O | White offers the pawn.
        Nxd4 | Now you can take.
        Nxd4 | White trades.
        Qxd4 | You are a pawn ahead. White has quicker development.
        Nc3 | White wants to attack your queen with Nb5.
        ?! Qxe5 | It wins a second pawn, but White gets a dangerous attack with Re1.
        a6 | Stops Nb5 and keeps the extra pawn. This is the safe choice.
      `, end: 'You are a pawn ahead. Play Ne7 and Nc6, develop calmly and do not take more pawns.' },
      { name: 'Exchange Variation', from: 'e4 e6 d4 d5', moves: `
        exd5 | White trades. The position becomes symmetrical.
        ?! Qxd5 | White attacks the queen with Nc3 and gains time.
        exd5 | Take with the pawn. Your c8 bishop is now free.
        Nf3 | White develops.
        ~ Nf6 | Good too. Bd6 takes an active diagonal first.
        Bd6 | An active square that points at h2.
        Bd3 | White does the same.
        ~ Ne7 | Good too. The knight avoids a pin.
        ~ Bg4 | You can wait with this move. White can castle, and b7 is weaker.
        Nf6 | Develops and prepares to castle.
        O-O | White castles.
        O-O | You also castle.
        Bg5 | White pins your knight.
        Bg4 | You do the same.
      `, end: 'The position is equal. Fight for the open e-file with Re8. Nbd7 and c6 make you solid.' },
      { name: 'Classical: 3.Nc3 Nf6', from: 'e4 e6 d4 d5', moves: `
        Nc3 | White protects e4.
        ~ Bb4 | The Winawer. It is very good but complicated.
        ~ dxe4 | The Rubinstein. It is solid and simple, but a little passive.
        ?! c5 | Too early. White takes on d5 and you get a weak pawn.
        Nf6 | Attacks e4 again. White must decide.
        Bg5 | White pins the knight.
        ~ Bb4 | Sharp. Be7 is simpler.
        ~ dxe4 | Solid. It releases the tension.
        Be7 | Breaks the pin. Now you threaten to win the e4 pawn.
        e5 | White gains space and attacks the knight.
        ~ Ng8 | You go home and lose all your time.
        ~ Ne4 | Playable. After the trades, your e4 pawn needs care.
        Nfd7 | The normal retreat. From here the knight supports c5 and attacks e5.
        Bxe7 | White trades bishops.
        Qxe7 | Takes back with development.
        f4 | White supports e5.
        ~ a6 | A main move that stops Nb5. You can also castle at once.
        O-O | King first. c5 comes next.
        Nf3 | White develops.
        c5 | Attacks d4. This is always your plan in the French.
      `, end: 'Your plan is clear: Nc6, take on d4 and attack the centre. The move f6 is also useful later.' },
      { name: 'Tarrasch: 3.Nd2', from: 'e4 e6 d4 d5', moves: `
        Nd2 | White protects e4 and avoids the pin Bb4.
        ~ Nf6 | Good, but it needs more theory after e5.
        c5 | Now it is good. The knight on d2 does not attack d5.
        exd5 | White opens the centre.
        ~ Qxd5 | A main move too. It avoids the isolated pawn.
        exd5 | You take back and open the diagonal for the c8 bishop.
        Ngf3 | White develops.
        ~ c4 | You release the pressure on d4. White breaks the chain with b3.
        Nc6 | Develops and attacks d4.
        Bb5 | White pins the knight.
        ~ Qe7+ | It is playable, but the queen blocks your bishop.
        Bd6 | Develops and prepares to castle.
        dxc5 | White gives you an isolated pawn on d5.
        Bxc5 | You take back with an active bishop.
        O-O | White castles.
        Ne7 | Protects the knight on c6 and prepares to castle.
      `, end: 'You have an isolated pawn, but your pieces are free and active. Castle and use the e-file.' },
    ],
  },

  {
    id: 'sicilian-dragon',
    name: 'Sicilian Dragon',
    side: 'b',
    against: 'e4',
    start: 'e4 c5',
    when: 'White plays 1. e4 and you want a sharp game.',
    idea: 'Fight for d4 with a side pawn. Put the bishop on g7, where it controls the long diagonal.',
    plans: ['Trade the c-pawn for the d-pawn.', 'Put the bishop on g7.', 'Use the c-file for your rooks.'],
    lines: [
      { name: 'Classical Dragon', moves: `
        e4 | White takes the centre.
        c5 | The Sicilian. You control d4 with a side pawn.
        Nf3 | White prepares d4.
        ~ Nc6 | A good Sicilian move. The Dragon in this course starts with d6.
        ~ e6 | A good Sicilian move. The Dragon in this course starts with d6.
        ?! Nf6 | White plays e5 and chases your knight.
        d6 | Controls e5, so that Nf6 is safe next.
        d4 | White opens the centre.
        ~ Nf6 | Playable. But White can also take on c5. Trade at once and you avoid that choice.
        cxd4 | You trade a side pawn for a centre pawn. This is the main idea of the Sicilian.
        Nxd4 | White has a strong knight.
        ~ e5 | White plays Bb5+ and your d6 pawn is weak.
        ~ g6 | White can answer with c4 and a strong grip on the centre. Attack e4 first.
        Nf6 | Attacks e4. White must block the c-pawn with Nc3.
        Nc3 | White protects e4.
        ~ a6 | The Najdorf. It is a very good but different system.
        ? Nxe4 | White takes the knight. You have only one pawn for it.
        g6 | The Dragon. The bishop will go to g7.
        Be2 | White chooses a calm plan.
        Bg7 | The Dragon bishop. It is your best piece.
        O-O | White castles.
        O-O | Your king is safe behind the bishop.
        Be3 | White supports d4.
        ? Ng4 | White takes the knight with the bishop on e2.
        Nc6 | Develops and attacks d4.
      `, end: 'Your bishop on g7 is strong. Next: Bd7, Rc8 and pressure on the c-file. The push d5 is often good.' },
      { name: 'Yugoslav Attack', from: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6', moves: `
        Be3 | White prepares Qd2 and long castling.
        ? Ng4 | White plays Bb5+! You cannot block well, because Qxg4 wins the knight.
        Bg7 | Develops the Dragon bishop.
        f3 | White protects e4 and stops Ng4.
        ~ Nc6 | Good too. Both moves are part of the plan.
        O-O | Your king is safe for now. White will attack it with the h-pawn.
        Qd2 | White prepares Bh6 and long castling.
        Nc6 | Develops and attacks d4.
        Bc4 | White stops d5 and points at f7.
        ? Nxe4 | A wrong tactic. White takes the knight.
        Bd7 | Frees c8 for the rook.
        O-O-O | The kings are on opposite sides. Speed is now most important.
        ~ Ne5 | Good too. It attacks the bishop.
        Rc8 | Puts the rook on the open file against the white king.
      `, end: 'Now it is a race. Play Ne5 and Nc4, and look for the sacrifice Rxc3. Do not wait.' },
      { name: 'Against 2.Bc4', from: 'e4 c5', moves: `
        Bc4 | Very common at this level. The bishop is easy to attack here.
        ?! d6 | It is playable, but it does nothing against the bishop.
        e6 | Closes the diagonal and prepares d5.
        Nf3 | White develops.
        ~ Nc6 | Good, but d5 gains time at once.
        d5 | Attacks the bishop and takes the centre.
        exd5 | White takes.
        exd5 | You take back and attack the bishop again.
        Bb5+ | White moves the bishop a second time.
        ~ Bd7 | It is safe. Nc6 develops a more active piece.
        Nc6 | Blocks the check and develops.
        O-O | White castles.
        ~ Nf6 | Good, but look out for Re1+.
        Bd6 | Develops and prepares Nge7 and castling.
      `, end: 'You have a good centre and easy development. Play Nge7 and O-O. The bishop on c4 only cost White time.' },
      { name: 'Alapin: 2.c3', from: 'e4 c5', moves: `
        c3 | White wants to build a big centre with d4.
        ~ d5 | A main move too. It uses the fact that Nc3 is not possible.
        ~ d6 | White gets a big centre with d4.
        Nf6 | Attacks e4. White cannot protect it with Nc3, because the pawn is there.
        e5 | White chases the knight.
        ?! Ng8 | You lose time. The centre square d5 is free.
        Nd5 | The knight is strong here, because White cannot chase it with Nc3.
        d4 | White builds the centre.
        cxd4 | Trade.
        cxd4 | White takes back.
        d6 | Attacks the e5 pawn at once.
        Nf3 | White protects e5.
        ~ dxe5 | It is early. White takes back with the knight on an active square.
        Nc6 | More pressure on e5 and d4.
      `, end: 'You attack the white centre and have a strong knight. Next: dxe5 or e6, Be7 and O-O.' },
      { name: 'Smith-Morra Gambit declined', from: 'e4 c5', moves: `
        d4 | White opens the centre early.
        cxd4 | Take the pawn.
        c3 | The gambit. White offers a pawn for quick development.
        ~ dxc3 | You win a pawn, but White gets a dangerous attack.
        ~ d5 | A good and simple way to decline.
        Nf6 | A safe answer. You attack e4 and avoid the attack. This becomes the Alapin line.
        e5 | White chases the knight.
        ?! Ng8 | You lose time. The centre square d5 is free.
        Nd5 | A strong square for the knight.
        cxd4 | White takes back.
        d6 | Attacks e5. You now have a position from the Alapin.
        Nf3 | White protects e5.
        Nc6 | More pressure on the centre.
      `, end: 'You avoided the gambit and have a good position. Both lines lead to the same place, so you learn two at once.' },
    ],
  },

  {
    id: 'qgd',
    name: 'Solid 1...d5',
    side: 'b',
    against: 'd4',
    start: 'd4 d5',
    when: 'White plays 1. d4 and you want a solid game.',
    idea: 'Hold the d5 square. This is the classical and safe answer to 1.d4 and the London System.',
    plans: ['Support d5 with e6.', 'Castle early.', 'Free your game with the push c5.'],
    lines: [
      { name: "Queen's Gambit Declined", moves: `
        d4 | White takes the centre.
        d5 | You take the same share and stop e4.
        c4 | The Queen's Gambit. White attacks d5.
        ?! Nf6 | White takes on d5 and then gains time with e4 against your knight.
        ~ c6 | The Slav Defence. It is good and solid. This course plays e6.
        ~ dxc4 | The Queen's Gambit Accepted. It is playable, but you give up the centre.
        e6 | Supports d5 with a pawn. If White takes, you take back with the e-pawn.
        Nc3 | White adds pressure on d5.
        ~ dxc4 | You give up the centre and White gets e4 with a strong position.
        Nf6 | Develops and protects d5 again.
        Bg5 | White pins the knight.
        ~ Bb4 | An active and good move. Be7 is simpler.
        Be7 | Breaks the pin.
        e3 | White opens the f1 bishop.
        O-O | Your king is safe.
        Nf3 | White develops.
        h6 | Asks the bishop to decide and gives your king air.
        Bh4 | White keeps the pin.
        ~ Ne4 | Good too. It trades pieces and frees your position.
        b6 | Solves the problem of the c8 bishop. It will go to b7.
      `, end: 'You are solid. Next: Bb7, Nbd7 and then the freeing push c5.' },
      { name: 'Elephant Trap', from: 'd4 d5 c4 e6 Nc3 Nf6 Bg5', moves: `
        Nbd7 | A normal move that also sets a trap.
        cxd5 | White thinks that d5 is weak.
        ? Nxd5 | White wins your queen with Bxd8.
        exd5 | You take back. The d5 pawn looks free, because your knight is pinned.
        Nxd5? | White falls into the trap.
        ? Be7 | You miss the chance. You are only a pawn behind now.
        Nxd5 | Take! The pin is not real.
        Bxd8 | White takes your queen.
        ? Kxd8 | You must give the check first. It wins the queen back.
        Bb4+ | The key move. White has only one legal answer: to give the queen.
        Qd2 | The only legal move.
        ~ Kxd8 | It also works. The white queen cannot escape the pin.
        Bxd2+ | You win the queen back.
        Kxd2 | White takes back.
        Kxd8 | You take the bishop. Count the pieces: you are a knight ahead for one pawn.
      `, end: 'You are a full piece ahead for a pawn. Trade pieces and win the endgame.' },
      { name: 'Against the London System', from: 'd4 d5', moves: `
        Bf4 | The London System. It is very popular at this level.
        ~ c5 | Good and active. Nf6 is the simple move order.
        Nf6 | Develops and controls e4.
        e3 | White builds the pawn triangle.
        ~ e6 | Solid, but c5 fights for the centre at once.
        c5 | Attacks d4. Do not let White build the setup without pressure.
        c3 | White supports d4.
        ~ Qb6 | A good move that attacks b2.
        ?! c4 | You release the pressure on d4. White can break with b3 or e4.
        Nc6 | More pressure on d4.
        Nd2 | White develops.
        ~ Bf5 | Good too. It brings the bishop out before e6.
        ?! cxd4 | You help White: exd4 opens the e-file for the white rook.
        e6 | Prepares Bd6 to trade the best white piece.
        Ngf3 | White controls e5.
        ~ Be7 | Solid, but the bishop on f4 stays strong.
        Bd6 | Offers a trade of the strong London bishop.
        Bg3 | White keeps the bishop.
        ~ Bxg3 | Playable. But White takes with the h-pawn and gets an open file. Castling short is then more dangerous.
        O-O | Your king is safe. Let White take first.
        Bd3 | White points at h7.
        b6 | Prepares Bb7 and protects c5.
      `, end: 'You are equal. Next: Bb7 and Qe7. The push e5 is a strong idea if White does not play Ne5.' },
      { name: 'Quiet setup: Nf3 and e3', from: 'd4 d5', moves: `
        Nf3 | White develops without c4.
        Nf6 | You do the same.
        e3 | White shuts in the c1 bishop. You do not have to do this.
        ~ e6 | Solid, but it shuts in your bishop.
        ~ c5 | Good and active.
        Bf5 | You bring the bishop out first. This is an advantage over White.
        Bd3 | White wants to trade it.
        ~ Bxd3 | It is fine, but White gets a developed queen.
        e6 | You keep the tension. If White takes, you take with the e-pawn and control e4.
        O-O | White castles.
        Bd6 | Develops to an active square.
      `, end: 'You are fully equal. Next: O-O, Nbd7 and c5.' },
    ],
  },

  {
    id: 'kings-indian',
    name: "King's Indian Defence",
    side: 'b',
    against: 'd4',
    start: 'd4 Nf6 c4 g6',
    when: 'White plays 1. d4 and you want to attack later.',
    idea: 'Let White build a centre. Castle quickly and then attack it with e5 or c5.',
    plans: ['Use the same setup against almost everything.', 'Strike with e5.', 'If the centre closes, attack with f5.'],
    lines: [
      { name: 'Classical main line', moves: `
        d4 | White takes the centre.
        Nf6 | Controls e4 and keeps your plans hidden.
        c4 | White takes more space.
        ~ e6 | It leads to other good defences. The King's Indian needs g6.
        g6 | Prepares the bishop for g7.
        Nc3 | White prepares e4.
        ~ d5 | The Grünfeld Defence. It is good but different.
        Bg7 | The bishop attacks the centre from far away.
        e4 | White has a big centre. You will attack it.
        ~ O-O | It is playable, but White can push e5 at once. d6 is more careful.
        d6 | Stops e5 and prepares your own e5.
        Nf3 | White develops.
        ~ Bg4 | Playable. You usually castle first.
        O-O | King first. Then you attack.
        Be2 | White prepares to castle.
        ~ c5 | It is good and leads to other types of centre.
        e5 | The key push. You fight for d4. The pawn is not really in danger.
        O-O | White castles.
        ~ exd4 | It opens the bishop, but it gives White more space.
        Nc6 | Attacks d4 and asks White to decide.
        d5 | White closes the centre and attacks your knight.
        ?! Nb8 | You lose too much time.
        ?! Nd4 | The square looks active. But White trades knights, and your pawn on d4 becomes weak.
        Ne7 | The knight goes to the kingside, where you will attack.
      `, end: 'The centre is closed. You attack on the kingside: Nd7 or Ne8, then f5. White attacks on the queenside.' },
      { name: 'White trades on e5', from: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5', moves: `
        dxe5 | White tries to win a pawn.
        dxe5 | You take back.
        Qxd8 | White trades queens.
        Rxd8 | You take with the rook on the open file.
        Nxe5 | White takes the pawn. But the diagonal of your bishop can now open.
        ~ Re8 | Possible, but there is a direct tactic.
        Nxe4 | The tactic. You open the diagonal of your bishop and attack the knight on e5.
        Nxe4 | White takes back.
        Bxe5 | You win the piece back. The material is equal and your bishop is very strong.
      `, end: 'You are equal and your bishop on e5 is the best piece on the board. Next: Nc6 and Bf5.' },
      { name: 'Against the London System', from: 'd4 Nf6', moves: `
        Bf4 | White plays the London System.
        ~ d5 | Good, but the King's Indian setup keeps your bishop strong on g7.
        g6 | You can use the same setup.
        e3 | White supports d4.
        Bg7 | The bishop looks at d4 and b2.
        Nf3 | White develops.
        O-O | Your king is safe.
        Be2 | White prepares to castle.
        d6 | Prepares e5 and makes the white bishop on f4 look at a wall.
        O-O | White castles.
        ~ c5 | Good too. It attacks d4.
        ~ Nh5 | It chases the bishop. It is possible.
        Nbd7 | Supports the push e5.
        h3 | White makes a retreat square for the bishop.
        ?! Nh5 | Too late. The bishop goes to h2 and your knight is on the edge.
        Qe8 | Supports e5 from behind.
        c4 | White takes space.
        e5 | The key push. You gain time against the bishop on f4.
      `, end: 'You reached your main goal: e5. The bishop on h2 will be passive. Next: Nh5 or e4 and f5.' },
      { name: 'Four Pawns Attack', from: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6', moves: `
        f4 | White builds a huge centre. It looks dangerous, but it needs support.
        ?! e5 | White takes: fxe5 dxe5 dxe5, and your knight must move.
        O-O | Keep calm and castle.
        Nf3 | White develops.
        ~ Na6 | A good modern move. c5 is more direct.
        c5 | Attack the centre before White supports it.
        d5 | White pushes forward.
        e6 | Attack again. The centre must open while the white king is still there.
        Be2 | White develops.
        exd5 | Opens the e-file.
        cxd5 | White takes back.
        Re8 | Your rook attacks e4 at once.
      `, end: 'The large white centre is now a target. Keep the pressure on e4 and look for b5.' },
      { name: 'Sämisch: 5.f3', from: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6', moves: `
        f3 | White makes e4 very solid and prepares Be3 and Qd2.
        O-O | Castle first.
        Be3 | White prepares Qd2.
        ~ c5 | A strong pawn sacrifice, but it needs more theory.
        e5 | The key push again.
        d5 | White closes the centre.
        ~ c6 | Good too. It attacks d5.
        Nh5 | Frees the f-pawn and looks at f4.
        Qd2 | White prepares long castling.
        f5 | The typical King's Indian push. You attack on the kingside.
      `, end: 'The centre is closed and you attack first. Next: f4 or Nd7 and Ndf6.' },
    ],
  },
];
