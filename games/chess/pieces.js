// Piece drawings as SVG symbols, so that pieces look the same on every device.

const BASE = '<path d="M11 37.5h23v-3.2c0-1-.8-1.8-1.8-1.8H12.8c-1 0-1.8.8-1.8 1.8z"/>';
const SHAPES = {
  p: `<path d="M16.5 32.5c.4-5 3.2-7 3.8-12h4.4c.6 5 3.400 7 3.800 12z"/><path d="M17.500 21.500h10v-2.500h-10z"/><circle cx="22.500" cy="14" r="5.200"/>${BASE}`,
  r: `<path d="M15.500 32.500l1.500-14h11l1.500 14z"/><path d="M12.500 8.500h4.500v3.500h3.300V8.500h4.400V12H28V8.500h4.500V16L29 19H16l-3.500-3z"/>${BASE}`,
  n: `<path d="M14.500 32.500c.2-6.500 7-8.500 6.800-13.200-2 2.400-4.600 2-6.300 4.700-1.600 1.500-5 .6-5-2 .6-3.600 4-6.300 5.200-10L16 7.500l3.800 2.800C28.500 10.300 32.500 18 31.500 32.500z"/><circle class="mark" cx="18.200" cy="15" r="1.100"/>${BASE}`,
  b: `<path d="M17 32.500c.3-2.600 2-3.700 2.200-6h6.600c.2 2.300 1.900 3.400 2.200 6z"/><path d="M22.500 10.500c-5.500 4-7.700 8-6.700 11.500.5 1.700 1.700 2.700 3 3.500h7.400c1.300-.8 2.500-1.800 3-3.500 1-3.500-1.200-7.500-6.700-11.500z"/><circle cx="22.500" cy="8.200" r="2.300"/><path class="line" d="M22.500 15v6.500M19.500 18.200h6"/>${BASE}`,
  q: `<path d="M13.500 32.500L9 15.500l6.800 7.500 1.700-11.500 5 10.500 5-10.500L29.200 23l6.800-7.500-4.500 17z"/><circle cx="9" cy="14" r="2.200"/><circle cx="17.300" cy="9.700" r="2.200"/><circle cx="27.700" cy="9.700" r="2.200"/><circle cx="36" cy="14" r="2.200"/>${BASE}`,
  k: `<path d="M21 5h3v3h3v3h-3v4h-3v-4h-3V8h3z"/><path d="M14 32.500c-1.500-3.500-5-5.500-5-10 0-6 8.500-7.500 13.500-1.500 5-6 13.500-4.500 13.500 1.500 0 4.500-3.500 6.500-5 10z"/><path d="M22.500 21c-3-4-2-7 0-7s3 3 0 7z"/>${BASE}`,
};
const CODES = '.pnbrqk';

export const PIECE_SYMBOLS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${
  Object.entries(SHAPES).map(([id, shape]) => `<symbol id="chess-${id}" viewBox="0 0 45 45">${shape}</symbol>`).join('')
}</svg>`;

export const pieceSvg = (piece) =>
  `<svg class="chess-piece ${piece > 0 ? 'white' : 'black'}" viewBox="0 0 45 45" aria-hidden="true"><use href="#chess-${CODES[Math.abs(piece)]}"/></svg>`;

/** A small static board for the opening cards. */
export function miniBoard(pos, flipped) {
  let out = '';
  for (let sq = 0; sq < 120; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    const x = flipped ? 7 - (sq & 7) : sq & 7;
    const y = flipped ? sq >> 4 : 7 - (sq >> 4);
    if ((x + y) % 2) out += `<rect class="dark" x="${x}" y="${y}" width="1" height="1"/>`;
    const p = pos.b[sq];
    if (p) out += `<use class="chess-piece ${p > 0 ? 'white' : 'black'}" href="#chess-${CODES[Math.abs(p)]}" x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return `<svg class="chess-mini" viewBox="0 0 8 8" aria-hidden="true">${out}</svg>`;
}
