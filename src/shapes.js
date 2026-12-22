/* shapes.js — the 26 small letters in plain print, stroke by stroke, in writing order.
   ONE set of lines for everything: the outline, the crab's walk, the finger check and the 3D picture.
   Letter space: 100 wide. The four lines of the handwriting page: y 0 = tall top, 50 = top of small letters, 100 = the writing line, 150 = tails. */
export const RULES = [0, 50, 100, 150];
/* The steps follow the teacher's chart (MTS Clear Manuscript): one stroke for every number on the chart, so most letters are
   written without lifting the finger. */
const round = 'M73.5 66.5A25 25 0 1 0 75 75V';           /* a d g q: start at the right, go left and round, up, then down */
const belly = 'V75A25 25 0 0 1 75 75A25 25 0 0 1 25 75';   /* b p: back up the line, then round to the right */
export const SHAPES = {
  a: [round + '50V100'], b: ['M25 0V100' + belly], c: ['M74 59A27 25 0 1 0 74 91'], d: [round + '0V100'], e: ['M26 76H76A25 25 0 1 0 70 92'],
  f: ['M74 14A18 18 0 0 0 40 22V100', 'M22 50H64'], g: [round + '50V127.5A20 21.25 0 0 1 36 135'], h: ['M25 0V100V74A25 23 0 0 1 75 74V100'],
  i: ['M50 50V100', 'M50 28V28.1'], j: ['M58 50V127.5A16 20 0 0 1 27 131.25', 'M58 28V28.1'], k: ['M30 0V100', 'M72 50L32 78L74 100'], l: ['M50 0V100'],
  m: ['M18 50V100V70A16 18 0 0 1 50 70V100V70A16 18 0 0 1 82 70V100'], n: ['M25 50V100V74A25 23 0 0 1 75 74V100'],
  o: ['M71.3 60.1A26 26 0 0 0 28.7 89.9A26 26 0 0 0 71.3 60.1'], p: ['M25 50V150' + belly], q: [round + '50V150L94 126.25'], r: ['M30 50V100V74A22 22 0 0 1 70 60'],
  s: ['M70 56C62 46 32 46 32 62C32 76 70 72 70 87C70 104 36 104 28 92'], t: ['M45 15V100', 'M25 50H68'], u: ['M25 50V76A25 24 0 0 0 75 76V50V100'],
  v: ['M25 50L50 100L75 50'], w: ['M14 50L32 100L50 62L68 100L86 50'], x: ['M28 50L72 100', 'M72 50L28 100'], y: ['M25 50V76A25 24 0 0 0 75 76V50V121C75 140 64 149 50 149C39 149 31 143 23 137'] /* like Azim: a u with a tail, one stroke */, z: ['M28 50H72L28 100H72'],
};
/* a stroke as evenly spaced [x, y] points */
export function sample(d, step = 1.2) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d);
  const len = p.getTotalLength(), n = Math.max(1, Math.round(len / step));
  return Array.from({ length: n + 1 }, (_, i) => { const q = p.getPointAtLength(len * i / n); return [q.x, q.y]; });
}
/* the letter as a small drawing, for buttons and boards */
export const letterSVG = (ch, col = '#3a2413', w = 13) => `<svg viewBox="-2 -10 104 170" aria-hidden="true">${SHAPES[ch].map(d => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`;

/* a whole word as a small drawing, the vowel in its own colour */
export function wordSVG(word, col = '#3a2413', vowel = '#c2351f', w = 13) { const L = layoutWord(word, 0, 100, 1); return `<svg class="word" viewBox="${L.x0 - 9} -10 ${L.x1 - L.x0 + 18} 170" aria-hidden="true">${L.letters.map(l => `<g transform="translate(${l.at(0, 0)[0].toFixed(1)} 0)">${SHAPES[l.ch].map(d => `<path d="${d}" fill="none" stroke="${'aeiou'.includes(l.ch) ? vowel : col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`).join('')}</svg>`; }

/* where a letter lies on the sand. The camera looks straight down, so a letter on the sand is true handwriting on the screen.
   x = its middle, base = where the writing line is, k = size. main.js gives every letter the same base and k, so the four lines never move.
   reach = how far its picture goes (letters3d.js). */
export function layout(ch, cx = 0, base = 0, k = 0.062, reach = null) {
  const raw = SHAPES[ch].map(d => sample(d)), all = raw.flat(), lim = (i, f) => f(...all.map(p => p[i])), x0 = lim(0, Math.min), x1 = lim(0, Math.max), y0 = lim(1, Math.min), y1 = lim(1, Math.max), mx = (x0 + x1) / 2;
  const at = (x, y) => [cx + (x - mx) * k, base + (y - 100) * k];
  return { ch, k, at, cx, cz: at(0, 75)[1], base, pic: reach ? [...at(reach[0], reach[1]), ...at(reach[2], reach[3])] : null, strokes: raw.map(s => s.map(p => at(...p))), x0: at(x0, 0)[0], x1: at(x1, 0)[0], z0: at(0, y0)[1], z1: at(0, y1)[1] };
}
/* a word: its letters side by side on the same four lines. All strokes in one list; owner[i] = the letter that stroke i belongs to */
export const LETTER_GAP = 29, WORD_WIDE = 240; /* the widest word, with a little room */
export function layoutWord(word, cx, base, k) {
  const one = [...word].map(ch => layout(ch, 0, base, k)), w = one.map(l => l.x1 - l.x0), all = w.reduce((a, b) => a + b, 0) + LETTER_GAP * k * (word.length - 1); let x = cx - all / 2;
  const L = one.map((l, i) => { const q = layout(word[i], x + w[i] / 2, base, k); x += w[i] + LETTER_GAP * k; return q; }), z0 = Math.min(...L.map(l => l.z0)), z1 = Math.max(...L.map(l => l.z1));
  return { word, k, cx, cz: base - 25 * k, base, letters: L, owner: L.flatMap((l, i) => l.strokes.map(() => i)), strokes: L.flatMap(l => l.strokes), x0: cx - all / 2, x1: cx + all / 2, z0, z1, pic: [cx - all / 2, z0, cx + all / 2, z1] };
}

/* ---------- the shells a pupil keeps: one outline for the buttons, the icon and the 3D shell (100 x 100, hinge at the bottom) ---------- */
export const RIBS = 9, SHELL_COLORS = [[0xffcdb8, 0xf08d74], [0xffd6e2, 0xe58ba6], [0xffe6b0, 0xe9ab50], [0xe3d5f7, 0xa588cf], [0xc6efe8, 0x5fb3ad]];
export const HINGE = [50, 90];
/* u: 0 = left end of the rim, 1 = right end */
export function rim(u) { const a = (222 - 264 * u) * Math.PI / 180, r = 41 + 3.6 * Math.abs(Math.sin(u * RIBS * Math.PI)); return [50 + r * 1.08 * Math.cos(a), 47 - r * Math.sin(a)]; }
const hex = (c) => '#' + c.toString(16).padStart(6, '0'), P2 = (p) => p.map(v => v.toFixed(1)).join(' ');
export const shellPath = 'M36 82' + Array.from({ length: RIBS * 8 + 1 }, (_, i) => 'L' + P2(rim(i / (RIBS * 8)))).join('') + 'L64 82L68 96H32Z';
export const shellRibs = Array.from({ length: RIBS - 1 }, (_, i) => { const [x, y] = rim((i + 1) / RIBS); return `M${P2([HINGE[0] + (x - 50) * 0.16, HINGE[1] + (y - 90) * 0.12])}L${P2([x, y])}`; }).join('');
export const shellSVG = (n, plain) => { const [a, b] = plain ? ['#cfc6b0', '#a79c84'] : SHELL_COLORS[n % 5].map(hex); return `<svg class="shape" viewBox="-1 -1 102 101" aria-hidden="true"><path d="${shellPath}" fill="${a}" stroke="${plain ? '#7d6d55' : '#3a2413'}" stroke-width="4" stroke-linejoin="round"/><path d="${shellRibs}" stroke="${b}" stroke-width="2.6" stroke-linecap="round" opacity=".6"/></svg>`; };
