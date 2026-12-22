/* house.js — inside a wooden house in a Semai village: plank floor, woven bamboo walls, bamboo posts, a pandan mat.
   The camera also looks straight down in here, so there is no roof: only the beams at the back. */
import * as THREE from 'three';
import { G, Builder, toon, canvasTex, rng, PAL } from './art.js';

const PI = Math.PI, X0 = -10.5, X1 = 10.5, ZB = -6.2, ZF = 11, H = 7;
/* split bamboo woven over and under */
function weave(x, w, h, n, [a, b, line], lo = 0.5) {
  const s = w / n, m = Math.round(h / s), R = rng(9); x.fillStyle = line; x.fillRect(0, 0, w, h);
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
    const over = (i + j) % 2 === 0, X = i * s, Y = j * s, g = x.createLinearGradient(X, Y, over ? X + s : X, over ? Y : Y + s); g.addColorStop(0, a); g.addColorStop(0.5, b); g.addColorStop(1, a); x.fillStyle = g; x.fillRect(X + 1.5, Y + 1.5, s - 3, s - 3);
    x.globalAlpha = lo; x.strokeStyle = line; x.lineWidth = 1.2; for (let k = 1; k < 4; k++) { const q = k * s / 4 + (R() - 0.5) * 2; x.beginPath(); if (over) { x.moveTo(X + 2, Y + q); x.lineTo(X + s - 2, Y + q); } else { x.moveTo(X + q, Y + 2); x.lineTo(X + q, Y + s - 2); } x.stroke(); } x.globalAlpha = 1;
  }
}
function planks(x, w, h) {
  const R = rng(4), rows = 8, ph = h / rows, C = ['#a87748', '#b58352', '#9d6d40', '#ae7d4d'];
  for (let j = 0; j < rows; j++) { let X = -R() * w * 0.4; const Y = j * ph; while (X < w) { const l = w * (0.42 + R() * 0.3); x.save(); x.beginPath(); x.rect(X, Y, l, ph); x.clip(); x.fillStyle = C[R() * 4 | 0]; x.fillRect(X, Y, l, ph);
    for (let k = 0; k < 9; k++) { const y = Y + R() * ph, a = X + R() * l * 0.5; x.strokeStyle = R() < 0.6 ? 'rgba(92,56,28,.34)' : 'rgba(226,178,120,.4)'; x.lineWidth = 1.5 + R() * 2.5; x.beginPath(); x.moveTo(a, y); x.bezierCurveTo(a + l * 0.2, y - 6 + R() * 12, a + l * 0.4, y - 6 + R() * 12, a + l * 0.6, y); x.stroke(); }
    x.fillStyle = 'rgba(240,200,145,.35)'; x.fillRect(X, Y, l, 4); x.restore(); x.fillStyle = '#5f3c20'; x.fillRect(X, Y, 4, ph); x.fillRect(X, Y + ph - 5, l, 5); for (const q of [0.22, 0.78]) for (const e of [16, l - 14]) { x.beginPath(); x.arc(X + e, Y + ph * q, 3.4, 0, 7); x.fill(); } X += l; } }
}
/* the window is also the shop: x from, x to, sill, top, wall */
export const WINDOW = { x0: -5.7, x1: -1.7, y0: 2.3, y1: 5.3, z: ZB };
export const MAT = { x: 0, z: 0.5, w: 15.6, d: 9.6 };
function matTex(x, w, h) {
  const n = 104, s = w / n, m = Math.round(h / s), t = h / m; const A = ['#dfc690', '#d6ba80'], RED = '#c59a66';
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const e = Math.min(i, n - 1 - i, j, m - 1 - j), band = e === 4 || e === 5 || e === 9 || e === 10; x.fillStyle = band || (e > 5 && e < 9 && (i + j) % 6 < 3) ? RED : A[(i + j) % 2]; x.fillRect(i * s, j * t, s + 1, t + 1); x.strokeStyle = 'rgba(140,98,48,.20)'; x.lineWidth = 2; x.beginPath(); if ((i + j) % 2) { x.moveTo(i * s, j * t); x.lineTo(i * s + s, j * t); } else { x.moveTo(i * s, j * t); x.lineTo(i * s, j * t + t); } x.stroke(); }
  x.strokeStyle = '#a5753c'; x.lineWidth = 14; x.strokeRect(5, 5, w - 10, h - 10);
}
const flat = (w, d, map, y, x = 0, z = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-PI / 2), toon(0xffffff, { map })); m.position.set(x, y, z); m.receiveShadow = true; m.raycast = () => {}; return m; };
/* a bamboo pole with its rings, from a to b */
export function pole(b, a, c, r = 0.16, col = 0xd0a55a, gap = 1.25) {
  const A = new THREE.Vector3(...a), d = new THREE.Vector3(...c).sub(A), L = d.length(), m = new THREE.Matrix4().compose(A, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1));
  b.add(G.cyl(r, r, L, 12), col, { p: [0, L / 2, 0], m }); for (let y = gap * 0.6; y < L; y += gap) { b.add(G.cyl(r * 1.13, r * 1.13, 0.07, 12), 0xe9cb86, { p: [0, y, 0], m }); b.add(G.cyl(r * 1.04, r * 1.04, 0.05, 12), 0x94692f, { p: [0, y - 0.07, 0], m }); }
}
/* open rattan basket */
export function basket(r = 1, h = 0.95) {
  const b = new Builder(), rows = 8, n = 22; for (let j = 0; j < rows; j++) { const t = j / (rows - 1), q = r * (0.74 + 0.26 * Math.sin(t * 1.7)); for (let i = 0; i < n; i++) { const a = (i + (j % 2) * 0.5) / n * PI * 2; b.add(G.rbox(q * 0.31, h / rows * 1.06, 0.07, 0.02), (i + j) % 2 ? 0xb9843f : 0xd9ac62, { p: [Math.cos(a) * q, h * (t * 0.93 + 0.05), Math.sin(a) * q], r: [0, -a + PI / 2, 0] }); } }
  b.add(G.torus(r, 0.075, 30), 0xe0b86f, { p: [0, h, 0], r: [PI / 2, 0, 0] }); b.add(G.cyl(r * 0.8, r * 0.7, 0.04, 20), 0x7a5429, { p: [0, 0.1, 0] });
  for (const s of [-1, 1]) b.add(G.torus(0.24, 0.055, 14, PI), 0xe0b86f, { p: [s * r * 1.02, h, 0], r: [0, PI / 2, 0] });
  return b.build({ outline: 0.02 });
}

export function buildHouse(scene) {
  const w = new THREE.Group(); scene.add(w); scene.background = new THREE.Color(0x6b4526);
  w.add(new THREE.HemisphereLight(0xfff3dc, 0xb08a60, 1.55)); const sun = new THREE.DirectionalLight(0xffe9c0, 1.75); sun.position.set(-6, 13, 5); sun.target.position.set(0, 0, 0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9, near: 1, far: 30 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; w.add(sun, sun.target);
  const fl = canvasTex(1024, 1024, planks, { repeat: [2, 2] }); fl.anisotropy = 8; w.add(flat(X1 - X0 + 3, ZF - ZB, fl, 0, 0, (ZF + ZB) / 2));
  const mt = canvasTex(1560, 960, matTex); mt.anisotropy = 8; w.add(flat(MAT.w, MAT.d, mt, 0.03, MAT.x, MAT.z));

  /* walls */
  const wt = canvasTex(512, 512, (x) => weave(x, 512, 512, 8, ['#a77a42', '#cfa566', '#6f4a26'])), wall = (W, h) => { const t = wt.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(W / 3.6, h / 3.6); t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(W, h), toon(0xffffff, { map: t })); m.receiveShadow = true; m.raycast = () => {}; return m; };
  const put = (W, h, x, y, z, ry = 0) => { const m = wall(W, h); m.position.set(x, y, z); m.rotation.y = ry; w.add(m); };
  const { x0: wx0, x1: wx1, y0: wy0, y1: wy1 } = WINDOW; /* the window */
  put(wx0 - X0, H, (X0 + wx0) / 2, H / 2, ZB); put(X1 - wx1, H, (X1 + wx1) / 2, H / 2, ZB); put(wx1 - wx0, wy0, (wx0 + wx1) / 2, wy0 / 2, ZB); put(wx1 - wx0, H - wy1, (wx0 + wx1) / 2, (H + wy1) / 2, ZB);
  put(X1 - X0, 5, 0, H + 2.5, ZB - 0.02); /* phones see above the beam */
  put(ZF - ZB, H, X0, H / 2, (ZF + ZB) / 2, PI / 2); put(ZF - ZB, H, X1, H / 2, (ZF + ZB) / 2, -PI / 2);
  /* outside: morning light, hills and trees */
  const out = new THREE.Mesh(new THREE.PlaneGeometry(9, 5), new THREE.MeshBasicMaterial({ map: canvasTex(720, 400, (x) => { const R = rng(6), g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#bfe6ee'); g.addColorStop(1, '#fdf6d8'); x.fillStyle = g; x.fillRect(0, 0, 720, 400); [['#b5d5ae', 150, 40], ['#8cbf7d', 205, 48], ['#5f9d55', 265, 56]].forEach(([c, y, a]) => { x.fillStyle = c; for (let i = 0; i < 24; i++) { x.beginPath(); x.arc(i * 32 + R() * 20, y + R() * a, 34 + R() * 26, 0, 7); x.fill(); } x.fillRect(0, y + a, 720, 400); }); }) })); out.position.set(-3.7, 3.1, ZB - 3); out.scale.set(1.5, 1, 1); w.add(out);

  const b = new Builder(), WOOD = 0x9a6b3a;
  for (const x of [X0 + 0.15, -0.9, 3.6, X1 - 0.15]) pole(b, [x, 0, ZB + 0.15], [x, H, ZB + 0.15], 0.2);
  for (const z of [-1.6, 3.4]) for (const s of [-1, 1]) pole(b, [s * (X1 - 0.12), 0, z], [s * (X1 - 0.12), H, z], 0.18);
  for (const y of [0.16, H - 0.4]) { pole(b, [X0, y, ZB + 0.16], [X1, y, ZB + 0.16], 0.14, 0xc3944a, 1.7); for (const s of [-1, 1]) pole(b, [s * (X1 - 0.16), y, ZB], [s * (X1 - 0.16), y, ZF], 0.14, 0xc3944a, 1.7); }
  /* window frame, a sill, and the shutter pushed up with a stick */
  for (const y of [wy0, wy1]) pole(b, [wx0 - 0.25, y, ZB + 0.1], [wx1 + 0.25, y, ZB + 0.1], 0.13); for (const x of [wx0, wx1]) pole(b, [x, wy0, ZB + 0.1], [x, wy1, ZB + 0.1], 0.13);
  /* a shelf with a pot and a cup, and a hanging basket: where they belong, by the wall */
  b.add(G.rbox(3.4, 0.14, 0.95, 0.04), WOOD, { p: [6.9, 3.3, ZB + 0.55], top: 0xbd8a50 }); for (const x of [5.6, 8.2]) pole(b, [x, 3.25, ZB + 0.9], [x, 2.5, ZB + 0.12], 0.07);
  b.add(G.lathe([[0, 0], [0.34, 0.02], [0.48, 0.28], [0.42, 0.55], [0.3, 0.66], [0.36, 0.76]], 20), 0x8f4a2c, { p: [6.3, 3.37, ZB + 0.55], top: 0xb5653c }); for (const [x, h] of [[7.45, 0.75], [7.95, 0.55]]) { b.add(G.cyl(0.19, 0.19, h, 14), 0xb9c36a, { p: [x, 3.37 + h / 2, ZB + 0.55] }); b.add(G.cyl(0.16, 0.16, 0.02, 14), 0x6d5a2c, { p: [x, 3.38 + h, ZB + 0.55] }); }
  const m = b.build({ outline: 0 }); m.raycast = () => {}; w.add(m);

  /* sunlight falling through the window onto the floor and mat */
  const beam = canvasTex(512, 256, (x) => { x.clearRect(0, 0, 512, 256); x.filter = 'blur(6px)'; x.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(30 + i * 100, 12); x.lineTo(118 + i * 100, 12); x.lineTo(138 + i * 100, 244); x.lineTo(50 + i * 100, 244); x.fill(); } });
  const sunny = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 5).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: beam, color: 0xffe2a0, transparent: true, opacity: 0.13, depthWrite: false, blending: THREE.AdditiveBlending })); sunny.position.set(-4.6, 0.05, -2.2); sunny.rotation.y = -0.3; sunny.raycast = () => {}; w.add(sunny);
  /* dust in the light */
  const N = 26, R = rng(12), pos = new Float32Array(N * 3), seed = Array.from({ length: N }, () => [-7 + R() * 6, 0.4 + R() * 3.4, -5 + R() * 5, R() * 6]); const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xfff0c0, size: 0.05, transparent: true, opacity: 0.6, depthWrite: false })); dust.raycast = () => {}; dust.frustumCulled = false; w.add(dust);
  return { sun, tick: (t) => { seed.forEach(([x, y, z, s], i) => { pos[i * 3] = x + Math.sin(t * 0.2 + s) * 0.5; pos[i * 3 + 1] = y + Math.sin(t * 0.3 + s * 2) * 0.3; pos[i * 3 + 2] = z + Math.cos(t * 0.17 + s) * 0.4; }); dg.attributes.position.needsUpdate = true; } };
}
