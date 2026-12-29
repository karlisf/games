export function mountMarble(root) {
  'use strict';

  // Logical board coordinates (canvas is scaled to fit its CSS box)
  const W = 360;
  const H = 520;
  const RAIL_L = 28;
  const RAIL_R = W - 28;
  const BAR_L = 46;
  const BAR_R = W - 46;
  const BAR_SPAN = BAR_R - BAR_L;
  const MIN_Y = 58;
  const MAX_Y = H - 44;
  const MAX_TILT = 0.52; // max |rightY - leftY| / BAR_SPAN
  const MAX_DIFF = BAR_SPAN * MAX_TILT;
  const STOP_WIDTH = 10;
  const BALL_R = 12;
  const HOLE_R = 22;

  // Physics (logical units per second)
  // The board stands upright (a ~2 degree backward lean for depth); gravity acts
  // straight down the board plane. Horizontal motion comes only from tilting the bar.
  const G_X = 0;
  const G_Y = 900;
  const ROLL_FRICTION = 1.5;
  const AIR_DRAG = 0.22;
  const BOUNCE = 0.42;
  const HANDLE_KEY_SPEED = 250;
  const HANDLE_MAX_SPEED = 900;
  const POT_DURATION = 0.55;
  const STEP = 1 / 120;

  // Levels: coordinates are fractions of the logical board size
  const LEVELS = [
    {
      goal: { x: 0.50, y: 0.14 },
      holes: [
        { x: 0.20, y: 0.38 },
        { x: 0.80, y: 0.38 },
        { x: 0.30, y: 0.62 },
        { x: 0.72, y: 0.72 },
      ],
      pegs: [
        { x: 0.50, y: 0.48, r: 11 },
        { x: 0.28, y: 0.80, r: 10 },
      ],
    },
    {
      goal: { x: 0.26, y: 0.12 },
      holes: [
        { x: 0.75, y: 0.16 },
        { x: 0.50, y: 0.34 },
        { x: 0.20, y: 0.48 },
        { x: 0.78, y: 0.58 },
        { x: 0.44, y: 0.76 },
      ],
      pegs: [
        { x: 0.55, y: 0.24, r: 12 },
        { x: 0.35, y: 0.56, r: 11 },
        { x: 0.65, y: 0.84, r: 10 },
      ],
    },
    {
      goal: { x: 0.78, y: 0.10 },
      holes: [
        { x: 0.20, y: 0.12 },
        { x: 0.50, y: 0.22 },
        { x: 0.80, y: 0.36 },
        { x: 0.25, y: 0.44 },
        { x: 0.60, y: 0.56 },
        { x: 0.32, y: 0.72 },
        { x: 0.72, y: 0.78 },
      ],
      pegs: [
        { x: 0.42, y: 0.16, r: 11 },
        { x: 0.62, y: 0.46, r: 12 },
        { x: 0.28, y: 0.60, r: 11 },
        { x: 0.52, y: 0.86, r: 10 },
      ],
    },
  ];

  const STORAGE_KEY = 'marble-state-v1';

  // DOM
  const canvas = root.querySelector('#marble-canvas');
  const ctx = canvas.getContext('2d');
  const statusEl = root.querySelector('#marble-status');
  const timerEl = root.querySelector('#marble-timer');
  const potsEl = root.querySelector('#marble-pots');
  const fallsEl = root.querySelector('#marble-falls');
  const bestEl = root.querySelector('#marble-best');
  const restartBtn = root.querySelector('#marble-restart');
  const resetBtn = root.querySelector('#marble-reset');
  const levelInputs = Array.from(root.querySelectorAll('input[name="level"]'));

  let persisted = loadPersisted();
  let levelIndex = persisted.level;
  let level = buildLevel(levelIndex);
  let mounted = true;
  let rafId = null;
  let lastFrameTime = 0;
  let accumulator = 0;
  let lastTimerPaint = -1;
  let resetTimeout = null;
  let heldKeys = new Set();
  const activePointers = new Map();

  // Runtime state
  const bar = { leftY: 0, rightY: 0, leftTarget: 0, rightTarget: 0, leftV: 0, rightV: 0 };
  const ball = { x: W / 2, y: 0, vx: 0, vy: 0, onBar: true };
  let phase = 'playing'; // 'playing' | 'potting' | 'won' | 'lost'
  let elapsed = 0;
  let pot = null;

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function loadPersisted() {
    const base = { pots: 0, falls: 0, best: null, level: 0 };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return base;
      return {
        pots: toCount(p.pots),
        falls: toCount(p.falls),
        best: typeof p.best === 'number' && Number.isFinite(p.best) && p.best > 0 ? p.best : null,
        level: Number.isInteger(p.level) && p.level >= 0 && p.level < LEVELS.length ? p.level : 0,
      };
    } catch {
      return base;
    }
  }

  function toCount(v) {
    return Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
  }

  function savePersisted() {
    persisted.level = levelIndex;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // ignore
    }
  }

  function buildLevel(index) {
    const def = LEVELS[index];
    return {
      goal: { x: def.goal.x * W, y: def.goal.y * H, r: HOLE_R, goal: true },
      holes: def.holes.map((h) => ({ x: h.x * W, y: h.y * H, r: HOLE_R, goal: false })),
      pegs: def.pegs.map((p) => ({ x: p.x * W, y: p.y * H, r: p.r })),
    };
  }

  function barYAt(x) {
    return bar.leftY + ((x - BAR_L) / BAR_SPAN) * (bar.rightY - bar.leftY);
  }

  function barVAt(x) {
    return bar.leftV + ((x - BAR_L) / BAR_SPAN) * (bar.rightV - bar.leftV);
  }

  function enforceTilt(changedSide) {
    bar.leftTarget = clamp(bar.leftTarget, MIN_Y, MAX_Y);
    bar.rightTarget = clamp(bar.rightTarget, MIN_Y, MAX_Y);
    const diff = bar.rightTarget - bar.leftTarget;
    if (diff > MAX_DIFF) {
      if (changedSide === 'left') bar.leftTarget = bar.rightTarget - MAX_DIFF;
      else if (changedSide === 'right') bar.rightTarget = bar.leftTarget + MAX_DIFF;
      else {
        const mid = (bar.leftTarget + bar.rightTarget) / 2;
        bar.leftTarget = mid - MAX_DIFF / 2;
        bar.rightTarget = mid + MAX_DIFF / 2;
      }
    } else if (diff < -MAX_DIFF) {
      if (changedSide === 'left') bar.leftTarget = bar.rightTarget + MAX_DIFF;
      else if (changedSide === 'right') bar.rightTarget = bar.leftTarget + MAX_DIFF;
      else {
        const mid = (bar.leftTarget + bar.rightTarget) / 2;
        bar.leftTarget = mid + MAX_DIFF / 2;
        bar.rightTarget = mid - MAX_DIFF / 2;
      }
    }
    // Re-clamp after tilt adjustment (handles never leave their rails)
    bar.leftTarget = clamp(bar.leftTarget, MIN_Y, MAX_Y);
    bar.rightTarget = clamp(bar.rightTarget, MIN_Y, MAX_Y);
  }

  function resetRound(incrementLevel = false) {
    if (resetTimeout) {
      clearTimeout(resetTimeout);
      resetTimeout = null;
    }
    if (incrementLevel) {
      levelIndex = (levelIndex + 1) % LEVELS.length;
      persisted.level = levelIndex;
      for (const input of levelInputs) {
        input.checked = Number(input.value) === levelIndex;
      }
      level = buildLevel(levelIndex);
      savePersisted();
    }
    const startY = MAX_Y - 4;
    bar.leftY = bar.rightY = bar.leftTarget = bar.rightTarget = startY;
    bar.leftV = bar.rightV = 0;
    ball.x = W / 2;
    ball.y = startY - BALL_R;
    ball.vx = 0;
    ball.vy = 0;
    ball.onBar = true;
    phase = 'playing';
    elapsed = 0;
    pot = null;
    activePointers.clear();
    heldKeys.clear();
    renderStatus();
    renderScores();
  }

  function potBall(hole) {
    if (phase !== 'playing') return;
    phase = 'potting';
    pot = {
      hole,
      t: 0,
      x: ball.x,
      y: ball.y,
      vx: ball.vx * 0.25,
      vy: Math.min(ball.vy, 0) * 0.2 + 30,
      angle: Math.atan2(hole.y - ball.y, hole.x - ball.x),
    };
    activePointers.clear();
    heldKeys.clear();
    renderStatus();
  }

  function stepPot(dt) {
    pot.t += dt / POT_DURATION;
    const hole = pot.hole;
    // Tip over the lip toward the hole center, then drop into the recess
    pot.vy += G_Y * 0.65 * dt;
    pot.x += (hole.x - pot.x) * Math.min(1, 12 * dt) + pot.vx * dt;
    pot.y += pot.vy * dt;
    pot.vx *= 1 - 6 * dt;
    if (pot.t >= 1) finishPot();
  }

  function finishPot() {
    const hole = pot.hole;
    if (hole.goal) {
      persisted.pots += 1;
      if (persisted.best === null || elapsed < persisted.best) {
        persisted.best = elapsed;
      }
      phase = 'won';
      pot = null;
      savePersisted();
      renderStatus();
      renderScores();
    } else {
      persisted.falls += 1;
      phase = 'lost';
      pot = null;
      savePersisted();
      renderStatus();
      renderScores();
      resetTimeout = window.setTimeout(() => {
        resetTimeout = null;
        if (mounted && phase === 'lost') resetRound(false);
      }, 350);
    }
  }

  function step(dt) {
    if (phase === 'potting') {
      stepPot(dt);
      return;
    }
    if (phase === 'lost' || phase === 'won') return;

    // Keyboard handle movement
    const keyDelta = HANDLE_KEY_SPEED * dt;
    let changed = null;
    const leftUp = heldKeys.has('q');
    const leftDown = heldKeys.has('a');
    const rightUp = heldKeys.has('p');
    const rightDown = heldKeys.has('l');

    if (leftUp !== leftDown) {
      bar.leftTarget += (leftUp ? -1 : 1) * keyDelta;
      changed = 'left';
    }
    if (rightUp !== rightDown) {
      bar.rightTarget += (rightUp ? -1 : 1) * keyDelta;
      changed = 'right';
    }
    enforceTilt(changed);

    // Move handles toward targets with a bounded speed (prevents tunneling)
    const prevLeft = bar.leftY;
    const prevRight = bar.rightY;
    const maxStep = HANDLE_MAX_SPEED * dt;
    bar.leftY += clamp(bar.leftTarget - bar.leftY, -maxStep, maxStep);
    bar.rightY += clamp(bar.rightTarget - bar.rightY, -maxStep, maxStep);
    bar.leftV = (bar.leftY - prevLeft) / dt;
    bar.rightV = (bar.rightY - prevRight) / dt;

    if (phase !== 'playing') return;
    elapsed += dt;

    // Gravity + integration
    ball.vy += G_Y * dt;
    ball.vx += G_X * dt;
    ball.vx *= 1 - AIR_DRAG * dt;
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;

    // Bar contact: the marble rides the bar (lifted/lowered with it) and
    // rolls along its slope under gravity, with friction.
    const surfaceY = barYAt(ball.x);
    const surfaceV = barVAt(ball.x);
    ball.y = surfaceY - BALL_R;
    ball.vy = surfaceV;
    ball.onBar = true;
    const slope = (bar.rightY - bar.leftY) / BAR_SPAN;
    const alongX = (G_X + G_Y * slope) / (1 + slope * slope);
    ball.vx += (alongX - ROLL_FRICTION * ball.vx) * dt;

    // End stops keep the marble on the bar
    const minX = BAR_L + STOP_WIDTH + BALL_R;
    const maxX = BAR_R - STOP_WIDTH - BALL_R;
    if (ball.x < minX) {
      ball.x = minX;
      if (ball.vx < 0) ball.vx = -ball.vx * 0.3;
    } else if (ball.x > maxX) {
      ball.x = maxX;
      if (ball.vx > 0) ball.vx = -ball.vx * 0.3;
    }

    // Keep the marble inside the board
    ball.y = clamp(ball.y, MIN_Y - BALL_R, MAX_Y - BALL_R);

    // Obstacles (pegs) push and deflect the marble
    for (const peg of level.pegs) {
      const dx = ball.x - peg.x;
      const dy = ball.y - peg.y;
      const minDist = BALL_R + peg.r;
      const d2 = dx * dx + dy * dy;
      if (d2 < minDist * minDist && d2 > 0.0001) {
        const d = Math.sqrt(d2);
        const nx = dx / d;
        const ny = dy / d;
        ball.x = peg.x + nx * (minDist + 0.3);
        ball.y = peg.y + ny * (minDist + 0.3);
        const vn = ball.vx * nx + ball.vy * ny;
        if (vn < 0) {
          ball.vx -= (1 + BOUNCE) * vn * nx;
          ball.vy -= (1 + BOUNCE) * vn * ny;
        }
      }
    }

    // Check holes (goal first so an overlap always rewards the player)
    const catchRadius = HOLE_R - BALL_R * 0.4;
    const allHoles = [level.goal, ...level.holes];
    for (const hole of allHoles) {
      const dx = ball.x - hole.x;
      const dy = ball.y - hole.y;
      if (dx * dx + dy * dy < catchRadius * catchRadius) {
        potBall(hole);
        break;
      }
    }
  }

  function frame(now) {
    if (!mounted) return;
    if (!lastFrameTime) lastFrameTime = now;
    const delta = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;
    accumulator += delta;
    while (accumulator >= STEP) {
      step(STEP);
      accumulator -= STEP;
    }
    draw();
    const tenths = Math.floor(elapsed * 10) / 10;
    if (tenths !== lastTimerPaint) {
      lastTimerPaint = tenths;
      timerEl.textContent = `${tenths.toFixed(1)}s`;
    }
    rafId = window.requestAnimationFrame(frame);
  }

  // --- Canvas sizing & rendering ---
  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
  }

  function draw() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const sx = canvas.width / W;
    const sy = canvas.height / H;
    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // Board surface (slightly tilted shading)
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#efe6d7');
    bg.addColorStop(0.5, '#e6dac6');
    bg.addColorStop(1, '#d8cab2');
    roundRect(ctx, 6, 6, W - 12, H - 12, 18);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = '#b7a78e';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Subtle plank grain / tilt grooves
    ctx.strokeStyle = 'rgba(130, 105, 72, 0.10)';
    ctx.lineWidth = 1;
    for (let x = 76; x < W - 40; x += 68) {
      ctx.beginPath();
      ctx.moveTo(x, 14);
      ctx.lineTo(x + 10, H - 14);
      ctx.stroke();
    }

    // Side rails (vertical slots for the handles)
    for (const rx of [RAIL_L, RAIL_R]) {
      roundRect(ctx, rx - 7, MIN_Y - 12, 14, MAX_Y - MIN_Y + 24, 7);
      ctx.fillStyle = '#c8b79c';
      ctx.fill();
      ctx.strokeStyle = '#9d8b70';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // slot center line
      ctx.beginPath();
      ctx.moveTo(rx, MIN_Y - 4);
      ctx.lineTo(rx, MAX_Y + 4);
      ctx.strokeStyle = 'rgba(90, 72, 48, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
      // travel ticks
      ctx.strokeStyle = 'rgba(90, 72, 48, 0.25)';
      ctx.lineWidth = 1;
      for (let y = MIN_Y; y <= MAX_Y; y += 40) {
        ctx.beginPath();
        ctx.moveTo(rx - 5, y);
        ctx.lineTo(rx + 5, y);
        ctx.stroke();
      }
    }

    // Holes
    for (const hole of level.holes) drawHole(hole, false);
    drawHole(level.goal, true);

    // Obstacles
    for (const peg of level.pegs) {
      ctx.beginPath();
      ctx.arc(peg.x, peg.y, peg.r, 0, Math.PI * 2);
      const pg = ctx.createRadialGradient(peg.x - peg.r * 0.35, peg.y - peg.r * 0.35, 1, peg.x, peg.y, peg.r);
      pg.addColorStop(0, '#9aa4ad');
      pg.addColorStop(1, '#4c5864');
      ctx.fillStyle = pg;
      ctx.fill();
      ctx.strokeStyle = '#3a444e';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(peg.x - peg.r * 0.3, peg.y - peg.r * 0.3, peg.r * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fill();
    }

    // Bar (rotated to match handle heights)
    const angle = Math.atan2(bar.rightY - bar.leftY, BAR_SPAN);
    const midX = (BAR_L + BAR_R) / 2;
    const midY = (bar.leftY + bar.rightY) / 2;
    const len = Math.hypot(BAR_SPAN, bar.rightY - bar.leftY);

    ctx.save();
    ctx.translate(midX, midY);
    ctx.rotate(angle);
    // Bar beam
    roundRect(ctx, -len / 2, -7, len, 14, 6);
    const barGrad = ctx.createLinearGradient(0, -7, 0, 7);
    barGrad.addColorStop(0, '#8c5c36');
    barGrad.addColorStop(0.5, '#6e4326');
    barGrad.addColorStop(1, '#4f2e19');
    ctx.fillStyle = barGrad;
    ctx.fill();
    ctx.strokeStyle = '#3c2414';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Top highlight
    ctx.beginPath();
    ctx.moveTo(-len / 2 + 8, -4);
    ctx.lineTo(len / 2 - 8, -4);
    ctx.strokeStyle = 'rgba(255, 226, 190, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // End stops (raised blocks keeping the marble on the bar)
    for (const dir of [-1, 1]) {
      const sxPos = dir * (len / 2 - STOP_WIDTH / 2);
      roundRect(ctx, sxPos - STOP_WIDTH / 2, -16, STOP_WIDTH, 23, 3);
      ctx.fillStyle = '#b98a55';
      ctx.fill();
      ctx.strokeStyle = '#5c3b20';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.restore();

    // Handle knobs at each end (visually identifiable grips)
    drawHandle(BAR_L, bar.leftY, 'L');
    drawHandle(BAR_R, bar.rightY, 'R');

    // Marble: riding the bar, or tipping over the rim and falling into a hole
    if (phase === 'potting' && pot) {
      const hole = pot.hole;
      const t = clamp(pot.t, 0, 1);
      ctx.save();
      ctx.beginPath();
      ctx.arc(hole.x, hole.y, hole.r - 1, 0, Math.PI * 2);
      ctx.clip();
      ctx.globalAlpha = clamp(1 - Math.max(0, t - 0.25) / 0.75, 0, 1);
      ctx.translate(pot.x, pot.y);
      ctx.rotate(pot.angle);
      const squash = Math.sin(Math.min(1, t * 2) * Math.PI) * 0.18;
      ctx.scale(1 - squash, 1 + squash);
      drawMarble(0, 0, BALL_R * (1 - t * 0.78));
      ctx.restore();
      // Rim drawn over the marble so it disappears inside the recess
      ctx.beginPath();
      ctx.arc(hole.x, hole.y, hole.r, 0, Math.PI * 2);
      ctx.lineWidth = hole.goal ? 3.5 : 2;
      ctx.strokeStyle = hole.goal ? '#2e9e6b' : '#8b6f4e';
      ctx.stroke();
    } else if (phase === 'playing') {
      drawMarble(ball.x, ball.y, BALL_R);
    }

    // Gravity indicator
    ctx.save();
    ctx.font = '600 10px sans-serif';
    ctx.fillStyle = 'rgba(90, 72, 48, 0.55)';
    ctx.fillText('gravity ↓', W - 72, H - 16);
    ctx.restore();
  }

  function drawMarble(x, y, r) {
    if (r > 9) {
      ctx.beginPath();
      ctx.ellipse(x + 3, y + r - 1, r * 0.9, 4, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(40, 28, 16, 0.25)';
      ctx.fill();
    }
    const mg = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, 1, x, y, r);
    mg.addColorStop(0, '#ffffff');
    mg.addColorStop(0.28, '#bfe6f2');
    mg.addColorStop(0.75, '#3b8fb5');
    mg.addColorStop(1, '#1c5778');
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = mg;
    ctx.fill();
    ctx.strokeStyle = '#154662';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x - r * 0.32, y - r * 0.35, Math.max(1, r * 0.22), 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fill();
  }

  function drawHole(hole, isGoal) {
    const g = ctx.createRadialGradient(hole.x, hole.y - 3, 2, hole.x, hole.y, hole.r);
    g.addColorStop(0, '#14100c');
    g.addColorStop(0.7, '#241c14');
    g.addColorStop(1, '#4a3826');
    ctx.beginPath();
    ctx.arc(hole.x, hole.y, hole.r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(hole.x, hole.y, hole.r, 0, Math.PI * 2);
    ctx.lineWidth = isGoal ? 3.5 : 2;
    ctx.strokeStyle = isGoal ? '#2e9e6b' : '#8b6f4e';
    ctx.stroke();

    if (isGoal) {
      ctx.beginPath();
      ctx.arc(hole.x, hole.y, hole.r + 5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(46, 158, 107, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = '700 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1f7a52';
      ctx.fillText('GOAL', hole.x, hole.y - hole.r - 10);
      ctx.textAlign = 'start';
    }
  }

  function drawHandle(x, y, side) {
    // Outer grip knob
    ctx.beginPath();
    ctx.arc(x, y, 15, 0, Math.PI * 2);
    const hg = ctx.createRadialGradient(x - 4, y - 5, 2, x, y, 15);
    hg.addColorStop(0, '#f3d8a8');
    hg.addColorStop(1, '#b37c3f');
    ctx.fillStyle = hg;
    ctx.fill();
    ctx.strokeStyle = '#6b451d';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Grip stripes (up/down cue)
    ctx.strokeStyle = '#5c3a17';
    ctx.lineWidth = 2;
    for (const dy of [-5, 0, 5]) {
      ctx.beginPath();
      ctx.moveTo(x - 5, y + dy);
      ctx.lineTo(x + 5, y + dy);
      ctx.stroke();
    }

    // Key/label hint next to handle
    ctx.font = '700 10px sans-serif';
    ctx.fillStyle = 'rgba(70, 52, 30, 0.8)';
    ctx.textAlign = side === 'L' ? 'left' : 'right';
    ctx.fillText(side === 'L' ? 'Q/A' : 'P/L', side === 'L' ? x + 19 : x - 19, y + 3);
    ctx.textAlign = 'start';
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  // --- UI updates ---
  function renderStatus() {
    statusEl.className = 'status';
    if (phase === 'potting') {
      statusEl.textContent = pot.hole.goal ? 'Falling into the goal…' : 'Falling into a trap hole…';
      statusEl.classList.add(pot.hole.goal ? 'win' : 'draw');
    } else if (phase === 'won') {
      statusEl.textContent = 'Potted! Goal reached.';
      statusEl.classList.add('win');
    } else if (phase === 'lost') {
      statusEl.textContent = 'Trap hole — resetting…';
      statusEl.classList.add('draw');
    } else {
      statusEl.textContent = 'Lift the marble to the goal hole';
      statusEl.classList.add('o-turn');
    }
  }

  function renderScores() {
    potsEl.textContent = String(persisted.pots);
    fallsEl.textContent = String(persisted.falls);
    bestEl.textContent = persisted.best === null ? '—' : `${persisted.best.toFixed(1)}s`;
  }

  // --- Pointer / touch controls ---
  function toLogical(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * W,
      y: ((e.clientY - rect.top) / rect.height) * H,
    };
  }

  function chooseSide(p) {
    const dLeft = Math.hypot(p.x - BAR_L, p.y - bar.leftY);
    const dRight = Math.hypot(p.x - BAR_R, p.y - bar.rightY);
    const leftTaken = Array.from(activePointers.values()).includes('left');
    const rightTaken = Array.from(activePointers.values()).includes('right');
    if (dLeft < 42 && dRight < 42) {
      if (!leftTaken) return 'left';
      if (!rightTaken) return 'right';
    }
    if (dLeft < 42 && !leftTaken) return 'left';
    if (dRight < 42 && !rightTaken) return 'right';
    if (p.x < W / 2 && !leftTaken) return 'left';
    if (p.x >= W / 2 && !rightTaken) return 'right';
    return leftTaken ? 'right' : 'left';
  }

  function onPointerDown(e) {
    if (phase === 'lost') return;
    e.preventDefault();
    const p = toLogical(e);
    const side = chooseSide(p);
    activePointers.set(e.pointerId, side);
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (side === 'left') bar.leftTarget = clamp(p.y, MIN_Y, MAX_Y);
    else bar.rightTarget = clamp(p.y, MIN_Y, MAX_Y);
    enforceTilt(side);
  }

  function onPointerMove(e) {
    const side = activePointers.get(e.pointerId);
    if (!side) return;
    e.preventDefault();
    const p = toLogical(e);
    if (side === 'left') bar.leftTarget = clamp(p.y, MIN_Y, MAX_Y);
    else bar.rightTarget = clamp(p.y, MIN_Y, MAX_Y);
    enforceTilt(side);
  }

  function onPointerUp(e) {
    activePointers.delete(e.pointerId);
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);

  // --- Keyboard controls ---
  const GAME_KEYS = new Set(['q', 'a', 'p', 'l', 'r']);
  function onKeyDown(e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target;
    const tag = target && target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (target && target.isContentEditable)) return;
    const key = e.key.toLowerCase();
    if (!GAME_KEYS.has(key)) return;
    e.preventDefault();
    if (key === 'r') {
      resetRound(false);
    } else {
      heldKeys.add(key);
    }
  }
  function onKeyUp(e) {
    heldKeys.delete(e.key.toLowerCase());
  }
  function onBlur() {
    heldKeys.clear();
    activePointers.clear();
  }
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  // --- Buttons & level selector ---
  restartBtn.addEventListener('click', () => resetRound(false));
  resetBtn.addEventListener('click', () => {
    persisted.pots = 0;
    persisted.falls = 0;
    persisted.best = null;
    savePersisted();
    resetRound(false);
  });
  for (const input of levelInputs) {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      const next = Number(input.value);
      if (next === levelIndex) return;
      levelIndex = next;
      level = buildLevel(levelIndex);
      persisted.level = levelIndex;
      savePersisted();
      resetRound(false);
    });
  }

  // Resize handling
  let resizeObserver = null;
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(() => resizeCanvas());
    resizeObserver.observe(canvas);
  }
  window.addEventListener('resize', resizeCanvas);

  // --- Init ---
  for (const input of levelInputs) {
    input.checked = Number(input.value) === levelIndex;
  }
  resetRound(false);
  resizeCanvas();
  rafId = window.requestAnimationFrame(frame);

  return () => {
    mounted = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    if (resetTimeout) clearTimeout(resetTimeout);
    if (resizeObserver) resizeObserver.disconnect();
    window.removeEventListener('resize', resizeCanvas);
    document.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('blur', onBlur);
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerUp);
  };
}
