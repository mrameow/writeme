/* kit.js — the things pupils use: letter blocks, their tray, the word strip, cards, the wooden card box, the blackboard and chalk */
import * as THREE from 'three';
import { G, Builder, toon, canvasTex, softEdge, rng } from './art.js';
import { SHAPES, layoutWord } from './shapes.js';
import { pole } from './house.js';
const PI = Math.PI, VOWEL = '#c2351f', INK = '#3a2413';
const plane = (w, d, mat) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-PI / 2), mat); m.receiveShadow = true; return m; };
/* letters on a canvas, drawn with the lines pupils write */
export function ink(x, word, cx, base, k, wide = 13, col = null) { x.lineCap = x.lineJoin = 'round'; for (const l of layoutWord(word, cx, base, k).letters) { const [px, py] = l.at(0, 0); x.save(); x.translate(px, py); x.scale(k, k); x.lineWidth = wide; x.strokeStyle = col || ('aeiou'.includes(l.ch) ? VOWEL : INK); for (const d of SHAPES[l.ch]) x.stroke(new Path2D(d)); x.restore(); } }

/* ---------- letter blocks: 1 wide ---------- */
const BODY = [0xd9503c, 0x3f88c5, 0xec8a34, 0x5aa748, 0xf0b93a, 0x8a62b5], bodies = [], faces = {}; let top = null;
export const BLOCK_H = 0.62;
/* the letter on a block, as in the old Write Me: the Azim font, one size and one writing line for all 26, filling most of the face */
let fit = null;
function drawFace(x, ch) {
  x.clearRect(0, 0, 192, 192); x.fillStyle = '#fff6df'; x.beginPath(); x.roundRect(4, 4, 184, 184, 26); x.fill(); x.font = '200px Azim'; x.lineJoin = 'round';
  if (!fit) { const m = [...'abcdefghijklmnopqrstuvwxyz'].map(c => x.measureText(c)), up = Math.max(...m.map(q => q.actualBoundingBoxAscent)), down = Math.max(...m.map(q => q.actualBoundingBoxDescent)), wide = Math.max(...m.map(q => q.actualBoundingBoxRight + q.actualBoundingBoxLeft)); fit = { up, down, k: Math.min(162 / (up + down), 158 / wide) }; }
  const m = x.measureText(ch), k = fit.k; x.save(); x.translate(96, 96 + (fit.up - fit.down) / 2 * k); x.scale(k, k); x.fillStyle = x.strokeStyle = 'aeiou'.includes(ch) ? VOWEL : INK; x.lineWidth = 5 / k; const at = -(m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2; x.fillText(ch, at, 0); x.strokeText(ch, at, 0); x.restore();
}
/* blocks made before the font was ready are drawn again */
export function redrawFaces() { fit = null; for (const ch in faces) { const t = faces[ch].map; drawFace(t.image.getContext('2d'), ch); t.needsUpdate = true; } }
export function makeBlock(ch) {
  const i = (ch.charCodeAt(0) - 97) % BODY.length;
  if (!bodies[i]) { const b = new Builder(); b.add(G.rbox(1, BLOCK_H, 1, 0.08), BODY[i], { p: [0, BLOCK_H / 2, 0] }); for (const s of [-1, 1]) { b.add(G.box(0.68, 0.36, 0.01), 0xf6e6c2, { p: [0, BLOCK_H / 2, s * 0.5] }); b.add(G.box(0.01, 0.36, 0.68), 0xf6e6c2, { p: [s * 0.5, BLOCK_H / 2, 0] }); } bodies[i] = softEdge(b.build({ outline: 0.028 })); top = new THREE.PlaneGeometry(0.86, 0.86).rotateX(-PI / 2); }
  if (!faces[ch]) { faces[ch] = toon(0xffffff, { map: canvasTex(192, 192, (x) => drawFace(x, ch)), transparent: true }); faces[ch].map.anisotropy = 8; }
  const g = new THREE.Group(), f = new THREE.Mesh(top, faces[ch]); f.position.y = BLOCK_H + 0.004; f.receiveShadow = true; g.add(bodies[i].clone(), f); g.userData.ch = ch; return g;
}
export function makeTray(w, d) {
  const b = new Builder(), C = 0x8f5f33, t = 0.24; b.add(G.box(w, 0.1, d), 0x7a4f2b, { p: [0, 0.05, 0] });
  for (const s of [-1, 1]) { b.add(G.rbox(w + t * 2, 0.42, t, 0.06), C, { p: [0, 0.21, s * (d / 2 + t / 2)], top: 0xb98450 }); b.add(G.rbox(t, 0.42, d, 0.06), C, { p: [s * (w / 2 + t / 2), 0.21, 0], top: 0xb98450 }); }
  return b.build({ outline: 0 });
}
/* the strip with one hollow for each letter */
export function makeStrip(n, pitch) {
  const g = new THREE.Group(), b = new Builder(), w = n * pitch + 0.25; b.add(G.rbox(w, 0.16, pitch + 0.22, 0.05), 0xa8743f, { p: [0, 0.08, 0], top: 0xcf9d60 }); g.add(b.build({ outline: 0 }));
  g.userData.holes = Array.from({ length: n }, (_, i) => { const m = plane(pitch * 0.88, pitch * 0.88, new THREE.MeshBasicMaterial({ color: 0x6b4323 })); m.position.set((i - (n - 1) / 2) * pitch, 0.166, 0); g.add(m); return m; }); return g;
}

/* ---------- cards: 1 wide, 1.34 high, lying flat, the top edge away from us ---------- */
export const CARD_H = 1.34, LEVEL = [['#5aa748', '#a7d58c'], ['#8e9aa3', '#e3e9ed'], ['#c98f1d', '#ffe07a'], ['#7a4fb5', '#ffb3e0']];
/* the word on a card: Azim, like the blocks. Every word has the same size and writing line, only a very wide one is smaller. Vowels are red */
function cardWord(x, word, cx) {
  x.font = '200px Azim'; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round'; const m = [...'bdfhklgjpqy'].map(c => x.measureText(c)), up = Math.max(...m.map(q => q.actualBoundingBoxAscent)), down = Math.max(...m.map(q => q.actualBoundingBoxDescent)), wide = x.measureText(word).width, k = Math.min(100 / up, 48 / down, 300 / wide);
  x.save(); x.translate(cx - wide * k / 2, 432); x.scale(k, k); x.lineWidth = 5 / k; [...word].forEach((ch, i) => { x.fillStyle = x.strokeStyle = 'aeiou'.includes(ch) ? VOWEL : INK; const at = x.measureText(word.slice(0, i)).width; x.fillText(ch, at, 0); x.strokeText(ch, at, 0); }); x.restore();
}
export function makeCard(word, picture, level = 0, have = 0, need = 0) {
  const g = new THREE.Group(), b = new Builder(), [edge, light] = LEVEL[level]; b.add(G.rbox(1, 0.05, CARD_H, 0.022), edge, { p: [0, 0.025, 0] }); g.add(softEdge(b.build({ outline: 0.018 })));
  const t = canvasTex(384, 514, (x, w, h) => { const q = x.createLinearGradient(0, 0, w, h); q.addColorStop(0, light); q.addColorStop(0.5, edge); q.addColorStop(1, light); x.fillStyle = level ? q : edge; x.fillRect(0, 0, w, h); x.fillStyle = '#fffaf0'; x.beginPath(); x.roundRect(24, 24, w - 48, h - 48, 30); x.fill(); x.fillStyle = '#e9f3dc'; x.beginPath(); x.roundRect(42, 42, w - 84, 270, 22); x.fill(); need ? x.drawImage(picture, 79, 82, 226, 226) : x.drawImage(picture, 62, 47, 260, 260); /* room for the dots */ cardWord(x, word, w / 2);
    /* small dots: copies of this card, until the next level */ for (let i = 0; i < need; i++) { x.beginPath(); x.arc(w / 2 + (i - (need - 1) / 2) * 34, 66, 11, 0, 7); x.fillStyle = i < have ? '#ffc933' : '#fffaf0'; x.fill(); x.lineWidth = 4; x.strokeStyle = '#3a2413'; x.stroke(); } }); t.anisotropy = 8;
  const f = plane(0.97, CARD_H - 0.03, toon(0xffffff, { map: t })); f.position.y = 0.053; g.add(f); g.userData.word = word; return g;
}

/* ---------- the wooden box: cols x rows cards lie inside. Its lid opens away from us ---------- */
export const CELL = [1.16, 1.5];
/* the back of a card and the pack are woven, like a mengkuang mat */
function weave(x, w, h, a, b, n) { x.fillStyle = b; x.fillRect(0, 0, w, h); const s = w / n; x.fillStyle = a; for (let j = 0; j * s < h; j++) for (let i = 0; i < n; i++) if ((i + j) % 2) { x.beginPath(); x.roundRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3, 5); x.fill(); } }
function star(x, cx, cy, r, col) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - PI / 2, q = i % 2 ? r * 0.48 : r; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } x.closePath(); x.fillStyle = col; x.fill(); }
let backMat = null;
export function addBack(card) { backMat ||= toon(0xffffff, { map: canvasTex(256, 343, (x, w, h) => { x.fillStyle = '#7a4d22'; x.fillRect(0, 0, w, h); x.save(); x.beginPath(); x.roundRect(14, 14, w - 28, h - 28, 20); x.clip(); weave(x, w, h, '#e6c78a', '#c9975a', 9); x.restore(); x.fillStyle = '#fff6df'; x.beginPath(); x.arc(w / 2, h / 2, 62, 0, 7); x.fill(); star(x, w / 2, h / 2 + 3, 46, '#e08a2c'); }) }); const p = plane(0.97, CARD_H - 0.03, backMat); p.rotation.z = PI; p.position.y = -0.003; card.add(p); return card; }
export function makePack([a, d]) {
  const g = new THREE.Group(), b = new Builder(); b.add(G.rbox(1.7, 0.3, 2.0, 0.1), d, { p: [0, 0.15, 0] }); b.add(G.rbox(1.84, 0.16, 0.42, 0.07), 0xc99350, { p: [0, 0.32, -0.8] }); g.add(softEdge(b.build({ outline: 0.02 })));
  const f = plane(1.56, 1.4, toon(0xffffff, { map: canvasTex(256, 230, (x, w, h) => { weave(x, w, h, a, d, 8); x.fillStyle = '#fff6df'; x.beginPath(); x.arc(w / 2, h / 2 + 8, 62, 0, 7); x.fill(); star(x, w / 2, h / 2 + 11, 46, '#ffc933'); }) })); f.position.set(0, 0.304, 0.22); g.add(f); return g;
}
export function makeBox(cols, rows) {
  const g = new THREE.Group(), W = cols * CELL[0] + 0.16, D = rows * CELL[1] + 0.16, Hh = 0.95, t = 0.13, b = new Builder(), C = 0x9a6334, T = 0xc08a4e;
  b.add(G.box(W, 0.1, D), 0x6f4524, { p: [0, 0.05, 0] }); b.add(G.box(W, 0.04, D), 0xb7894f, { p: [0, 0.5, 0] });
  for (const s of [-1, 1]) { for (let k = 0; k < 2; k++) { b.add(G.rbox(W + t * 2, Hh / 2 - 0.02, t, 0.035), C, { p: [0, Hh * (k + 0.5) / 2, s * (D / 2 + t / 2)], top: T }); b.add(G.rbox(t, Hh / 2 - 0.02, D, 0.035), C, { p: [s * (W / 2 + t / 2), Hh * (k + 0.5) / 2, 0], top: T }); } for (const q of [-1, 1]) b.add(G.rbox(0.3, Hh + 0.03, 0.05, 0.02), 0x6f4524, { p: [s * (W / 2 - 0.05), Hh / 2, q * (D / 2 + t + 0.015)] }); }
  for (let i = 1; i < cols; i++) b.add(G.box(0.05, 0.14, D), C, { p: [(i - cols / 2) * CELL[0], 0.58, 0], top: T }); for (let j = 1; j < rows; j++) b.add(G.box(W, 0.14, 0.05), C, { p: [0, 0.58, (j - rows / 2) * CELL[1]], top: T });
  /* the front catch, tied with rattan */ b.add(G.torus(0.13, 0.035, 16), 0xe0b86f, { p: [0, Hh * 0.62, D / 2 + t + 0.04] });
  g.add(softEdge(b.build({ outline: 0.02 })));
  const lid = new THREE.Group(), l = new Builder(), LD = D + t * 2; for (let k = 0; k < 3; k++) l.add(G.rbox(W + t * 2 + 0.12, 0.12, LD / 3 - 0.02, 0.035), C, { p: [0, 0.06, LD * (k + 0.5) / 3], top: T }); for (const s of [-1, 1]) l.add(G.rbox(0.26, 0.07, LD - 0.1, 0.025), 0x6f4524, { p: [s * W * 0.34, 0.14, LD / 2] });
  lid.add(softEdge(l.build({ outline: 0.02 }))); lid.position.set(0, Hh, -D / 2 - t); g.add(lid);
  const cells = []; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) cells.push(new THREE.Vector3((i - (cols - 1) / 2) * CELL[0], 0.56, (j - (rows - 1) / 2) * CELL[1]));
  g.userData = { lid, cells, W, D, H: Hh, open(k) { lid.rotation.x = -k * 1.95; } }; return g;
}

/* ---------- blackboard ---------- */
export function makeSlate(w, d, px = 190) {
  const g = new THREE.Group(), b = new Builder(), t = 0.26, C = 0x9a6334, T = 0xcb9558; for (const s of [-1, 1]) { b.add(G.rbox(w + t * 2, 0.24, t, 0.06), C, { p: [0, 0.12, s * (d / 2 + t / 2)], top: T }); b.add(G.rbox(t, 0.24, d + 0.02, 0.06), C, { p: [s * (w / 2 + t / 2), 0.12, 0], top: T }); } b.add(G.box(w, 0.1, d), 0x2e3a38, { p: [0, 0.05, 0] }); g.add(softEdge(b.build({ outline: 0.025 })));
  const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(d * px); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = plane(w, d, new THREE.MeshBasicMaterial({ map: tex })); m.position.y = 0.112; g.add(m); g.userData = { c, tex, face: m, w, d }; return g;
}
export function slateBack(x, W, H) { x.globalAlpha = 1; x.fillStyle = '#33433f'; x.fillRect(0, 0, W, H); const R = rng(8); for (let i = 0; i < 26; i++) { x.save(); x.translate(R() * W, R() * H); x.rotate(-0.4 + R() * 0.5); x.fillStyle = `rgba(214,226,218,${0.012 + R() * 0.025})`; x.beginPath(); x.ellipse(0, 0, 60 + R() * W * 0.18, 14 + R() * 40, 0, 0, 7); x.fill(); x.restore(); } }
/* chalk is grainy: a stroke is painted with this speckled pattern */
let grain = null;
export function chalkStyle(x, col = '#fbf7ea') { if (!grain) grain = {}; if (!grain[col]) { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'), R = rng(3); q.fillStyle = col; q.fillRect(0, 0, 128, 128); q.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { q.globalAlpha = 0.25 + R() * 0.55; q.fillRect(R() * 128, R() * 128, 1 + R() * 2.2, 1 + R() * 2.2); } grain[col] = c; } return x.createPattern(grain[col], 'repeat'); }
export function makeChalk() { const b = new Builder(); b.add(G.cyl(0.13, 0.115, 0.95, 14), 0xf3ecdc, { p: [0, 0.475, 0], top: 0xffffff }); const g = new THREE.Group(); g.add(softEdge(b.build({ outline: 0.02 }))); return g; }
export { pole };
