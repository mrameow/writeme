/* objects-things.js — picture models for things: mug, tap, milk, drum, sock, ring, tree, boat, corn, rain, coin, chair.
   Same rules as objects.js: each maker returns one toon mesh facing +Z, scaled to size 1. */
import * as THREE from 'three';
import { PAL, G, Builder, hash3 } from './art.js';

const PI = Math.PI, V = (a) => new THREE.Vector3(...a), UP = new THREE.Vector3(0, 1, 0);

/* rotate the whole model, bring it to size 1 */
function done(b, ry = 0, rx = 0) {
  const g = b.geometry();
  g.rotateY(ry); g.rotateX(rx);
  g.computeBoundingBox();
  const s = g.boundingBox.getSize(new THREE.Vector3()), k = 1 / Math.max(s.x, s.y, s.z);
  g.scale(k, k, k);
  const o = new Builder(); o.parts = [g];
  return o.build({ outline: 0.018 });
}

/* ---- helpers, the same as in objects.js ---- */
const sph = (r, size = r) => { const n = size < 0.07 ? 8 : size < 0.15 ? 11 : size < 0.3 ? 14 : 18; return new THREE.SphereGeometry(r, n, Math.round(n * 0.65)); };
const oval = (b, color, p, s, r) => b.add(sph(1, Math.max(...s)), color, { p, s, r });
function bar(b, a, c, r, color, r2 = r, seg = r < 0.03 ? 5 : 8) {
  const d = V(c).sub(V(a)), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize());
  const m = new THREE.Matrix4().compose(V(a).add(V(c)).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
  b.add(G.cyl(r2, r, len, seg), color, { m });
}
function limb(b, a, c, r, color, r2 = r) {
  bar(b, a, c, r, color, r2, r < 0.06 ? 7 : 12);
  b.add(sph(r), color, { p: a }); b.add(sph(r2), color, { p: c });
}
function place(b, p, r, fn) {
  const sub = new Builder(); fn(sub);
  const m = new THREE.Matrix4().compose(V(p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(1, 1, 1));
  for (const g of sub.parts) { g.applyMatrix4(m); b.parts.push(g); }
}
const hoop = (R, r, seg = 24, arc = PI * 2) => new THREE.TorusGeometry(R, r, r < 0.04 ? 5 : 8, seg, arc);

/* ---- helpers only used here ---- */
/* curved sheet from f(u, v), both 0..1; flip turns its face the other way */
function sheet(f, nu, nv, flip = false) {
  const g = new THREE.PlaneGeometry(1, 1, nu, nv), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...f(p.getX(i) + 0.5, p.getY(i) + 0.5));
  if (flip) { const x = g.index; for (let i = 0; i < x.count; i += 3) { const t = x.getX(i); x.setX(i, x.getX(i + 1)); x.setX(i + 1, t); } }
  g.computeVertexNormals(); return g;
}
/* tube that changes thickness (rad) and colour (col) along its way, both given 0..1 */
function sweep(b, pts, rad, col, seg = 32, round = 16) {
  const curve = new THREE.CatmullRomCurve3(pts.map(V)), g = new THREE.TubeGeometry(curve, seg, 1, round), p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const t = Math.floor(i / (round + 1)) / seg, c = curve.getPointAt(t), r = rad(t);
    p.setXYZ(i, c.x + n.getX(i) * r, c.y + n.getY(i) * r, c.z + n.getZ(i) * r);
  }
  b.add(g, 0xffffff);
  const a = b.parts[b.parts.length - 1].attributes.color, c = new THREE.Color();
  for (let i = 0; i < a.count; i++) { c.set(col((Math.floor(i / (6 * round)) + 0.5) / seg)); a.setXYZ(i, c.r, c.g, c.b); }
}
/* flat painted spot, facing +Z: sits on a surface without its own dark edge */
const spot = (seg = 14) => new THREE.CircleGeometry(1, seg);
/* drop of water, point up, height about 1 */
const drop = (seg = 14) => G.lathe([[0.001, 0], [0.14, 0.03], [0.26, 0.12], [0.32, 0.27], [0.3, 0.42], [0.2, 0.62], [0.09, 0.83], [0.001, 1]], seg);
function water(b, x, y, z, h, seg) {
  b.add(drop(seg), 0x2f8fd6, { p: [x, y, z], s: h, top: 0x7cc8f0 });
  oval(b, 0xffffff, [x - h * 0.12, y + h * 0.32, z + h * 0.26], [h * 0.05, h * 0.09, h * 0.035], [0, -0.4, 0]);
}

/* ================= things ================= */
function mug() { /* an old enamel mug: white with blue specks, a blue lip and a big handle */
  const b = new Builder(), w = 0xf6faff, bl = 0x2b5fa8;
  b.add(G.lathe([[0.001, 0], [0.5, 0], [0.55, 0.04], [0.55, 0.96]], 36), w);
  b.add(G.lathe([[0.5, 0.96], [0.48, 0.3], [0.001, 0.28]], 36), 0xa9bdd6); /* empty inside, in shade */
  b.add(hoop(0.53, 0.05, 36), bl, { p: [0, 0.96, 0], r: [PI / 2, 0, 0] });
  b.add(hoop(0.525, 0.04, 36), bl, { p: [0, 0.04, 0], r: [PI / 2, 0, 0] });
  b.add(G.tube([[0.5, 0.82, 0], [0.8, 0.86, 0], [1.0, 0.68, 0], [0.98, 0.36, 0], [0.78, 0.18, 0], [0.5, 0.2, 0]], 0.08, 28, false, 10), bl);
  let n = 0;
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) {
    const a = (i + (j % 2) * 0.5 + hash3(i, j, 1) * 0.45) / 9 * PI * 2, y = 0.19 + j * 0.195 + hash3(i, j, 2) * 0.09, r = 0.022 + hash3(i, j, 3) * 0.024;
    if (n++ % 7 !== 3) b.add(spot(12), 0x3f78c0, { p: [Math.sin(a) * 0.555, y, Math.cos(a) * 0.555], r: [0, a, 0], s: [r * 1.15, r * 1.3, 1] });
  }
  return done(b, 0.3, 0.3);
}

function tap() {
  const b = new Builder(), m = 0xb9c4cc, d = 0x8896a0, red = PAL.red;
  bar(b, [-0.82, 0.8, 0], [-0.74, 0.8, 0], 0.3, d, 0.27, 24);
  bar(b, [-0.75, 0.8, 0], [0, 0.8, 0], 0.13, m, 0.13, 18);
  bar(b, [-0.55, 0.8, 0], [-0.43, 0.8, 0], 0.18, d, 0.18, 6);
  b.add(G.tube([[-0.1, 0.8, 0], [0.22, 0.82, 0], [0.46, 0.72, 0], [0.54, 0.48, 0], [0.54, 0.34, 0]], 0.13, 22, false, 16), m);
  b.add(G.cyl(0.17, 0.17, 0.13, 20), d, { p: [0.54, 0.33, 0] });
  b.add(G.cyl(0.115, 0.115, 0.02, 16), 0x3c474f, { p: [0.54, 0.262, 0] });
  oval(b, m, [0, 0.82, 0], [0.21, 0.2, 0.2]);
  b.add(G.cyl(0.12, 0.16, 0.18, 18), d, { p: [0, 1.02, 0] });
  bar(b, [0, 1.05, 0], [0, 1.28, 0], 0.06, m, 0.06, 12);
  /* cross handle */
  for (const r of [0, PI / 2]) place(b, [0, 1.29, 0], [0, r + 0.5, 0], (s) => limb(s, [-0.3, 0, 0], [0.3, 0, 0], 0.075, red));
  oval(b, red, [0, 1.31, 0], [0.13, 0.11, 0.13]);
  water(b, 0.54, -0.27, 0, 0.42, 16);
  return done(b, 0.25, 0.12);
}

function milk() { /* a glass of milk with its carton behind */
  const b = new Builder(), gl = 0x9fd3ea, gd = 0x6fb4d6, w = 0xf4f9ff;
  place(b, [0.24, 0, 0.2], [0, 0, 0], (s) => {
    s.add(G.lathe([[0.001, 0], [0.27, 0], [0.3, 0.03], [0.308, 0.13]], 28), gd);
    s.add(G.lathe([[0.308, 0.13], [0.373, 0.83]], 28), w);
    s.add(G.lathe([[0.373, 0.83], [0.39, 1.0], [0.355, 1.0], [0.34, 0.82]], 28), gl);
    s.add(hoop(0.373, 0.022, 32), gd, { p: [0, 1.0, 0], r: [PI / 2, 0, 0] });
    s.add(G.cyl(0.345, 0.345, 0.02, 28), w, { p: [0, 0.89, 0] });
  });
  place(b, [-0.36, 0, -0.3], [0, 0.3, 0], (s) => {
    const c = 0x3a86cc, D = 0.3;
    s.add(G.box(D * 2, 1.0, D * 2), c, { p: [0, 0.5, 0] });
    s.add(G.box(D * 2 + 0.012, 0.16, D * 2 + 0.012), w, { p: [0, 0.09, 0] });
    s.add(G.slab([[-D, 0], [D, 0], [0.03, 0.3], [-0.03, 0.3]], D * 2), 0x2f6fb0, { p: [0, 1.0, 0], r: [0, PI / 2, 0] });
    s.add(G.box(D * 2, 0.16, 0.06), w, { p: [0, 1.36, 0] });
    /* a big white drop of milk */
    s.add(drop(16), w, { p: [-0.05, 0.4, D], s: [0.52, 0.5, 0.1] });
  });
  return done(b, 0, 0.2);
}

function drum() { /* a hand drum: skin on top, rope lacing down the sides */
  const b = new Builder(), wood = 0xb5532c, rope = 0xf8e7bd, skin = 0xf7e6c0, dk = 0x7a3318, N = 9;
  const R = (y) => 0.5 + 0.09 * Math.sin(y / 0.95 * PI);
  b.add(G.lathe([[0.001, 0], [0.5, 0], ...[0.1, 0.25, 0.4, 0.55, 0.7, 0.85].map(y => [R(y), y]), [0.5, 0.95], [0.001, 0.95]], 36), wood);
  b.add(G.lathe([[0.535, 0.86], [0.545, 0.95], [0.5, 1.0], [0.3, 1.015], [0.001, 1.02]], 36), skin);
  b.add(hoop(0.545, 0.045, 36), dk, { p: [0, 0.87, 0], r: [PI / 2, 0, 0] });
  b.add(hoop(0.52, 0.05, 36), dk, { p: [0, 0.07, 0], r: [PI / 2, 0, 0] });
  b.add(spot(32), 0xeccd92, { p: [0, 1.024, 0], r: [-PI / 2, 0, 0], s: [0.27, 0.27, 1] });
  const at = (a, y, o = 0.012) => [Math.sin(a) * (R(y) + o), y, Math.cos(a) * (R(y) + o)];
  for (let i = 0; i < N; i++) {
    const a = i / N * PI * 2, h = PI / N;
    for (const s of [-1, 1]) b.add(G.tube([at(a, 0.86, 0.04), at(a + s * h * 0.33, 0.62), at(a + s * h * 0.67, 0.34), at(a + s * h, 0.09, 0.05)], 0.023, 8, false, 5), rope);
    oval(b, PAL.yellow, at(a, 0.86, 0.05), [0.045, 0.045, 0.045]);
  }
  return done(b, 0.1, 0.42);
}

function sock() {
  const b = new Builder(), red = 0xe0503f, w = 0xfff3dc, y = 0xf5b82e;
  const pts = [[-0.22, 1.35, 0], [-0.22, 1.0, 0], [-0.22, 0.62, 0], [-0.13, 0.33, 0], [0.12, 0.19, 0], [0.42, 0.15, 0], [0.72, 0.14, 0]];
  const rad = (t) => t > 0.85 ? 0.235 * Math.sqrt(Math.max(0.0001, 1 - ((t - 0.85) / 0.15) ** 2)) : 0.27 - 0.035 * Math.min(1, t / 0.4) + 0.045 * Math.exp(-(((t - 0.55) / 0.12) ** 2));
  const k = new Builder();
  sweep(k, pts, rad, (t) => t > 0.82 ? y : t < 0.12 ? red : Math.floor((t - 0.12) / 0.0875) % 2 ? red : w, 64, 18);
  oval(k, y, [-0.235, 0.255, 0], [0.225, 0.215, 0.222], [0, 0, -0.75]);
  /* turned-over top, open and dark inside */
  k.add(G.lathe([[0.27, 0], [0.315, 0.03], [0.32, 0.24], [0.29, 0.28], [0.24, 0.26], [0.235, 0.2], [0.001, 0.18]], 24), y, { p: [-0.22, 1.16, 0] });
  k.add(G.cyl(0.24, 0.24, 0.02, 24), 0x8c2a20, { p: [-0.22, 1.36, 0] });
  for (const g of k.parts) { g.scale(1, 1, 0.8); b.parts.push(g); }
  return done(b, -0.25, 0.22);
}

function ringThing() { /* a finger ring with a big red stone */
  const b = new Builder(), gold = 0xf2b52c, dk = 0xd18f18;
  b.add(new THREE.TorusGeometry(0.5, 0.085, 12, 48), gold, { p: [0, 0.5, 0], s: [1, 1, 1.35] });
  b.add(G.cyl(0.24, 0.12, 0.17, 16), dk, { p: [0, 1.07, 0] });
  const gem = 0xe23a4e;
  b.add(G.cyl(0.33, 0.13, 0.22, 8), gem, { p: [0, 1.24, 0], flat: true, top: 0xf0566a });
  b.add(G.cyl(0.2, 0.33, 0.14, 8), 0xff8794, { p: [0, 1.42, 0], flat: true });
  b.add(G.cyl(0.195, 0.195, 0.012, 8), 0xffc4ca, { p: [0, 1.493, 0], flat: true });
  for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + PI / 4; limb(b, [Math.sin(a) * 0.17, 1.08, Math.cos(a) * 0.17], [Math.sin(a) * 0.325, 1.37, Math.cos(a) * 0.325], 0.035, gold); }
  return done(b, 0.42, 0.24);
}

/* round clump with soft bumps, smooth all over */
function leafy(r, seed) {
  const g = new THREE.SphereGeometry(r, 16, 11), p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { const x = n.getX(i), y = n.getY(i), z = n.getZ(i), k = 1 + 0.055 * Math.sin(x * 8 + seed * 2) * Math.sin(y * 8 + seed) + 0.055 * Math.sin(z * 8 + seed * 3) * Math.cos(y * 6); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); }
  return g;
}
function tree() { /* a big forest tree with wide roots */
  const b = new Builder(), bark = 0x9a6638, dk = 0x7c4e28;
  b.add(G.lathe([[0.27, 0], [0.19, 0.12], [0.145, 0.3], [0.125, 0.6], [0.12, 1.0]], 14), bark);
  for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + 0.25, c = i % 2 ? bark : dk; limb(b, [Math.sin(a) * 0.08, 0.36, Math.cos(a) * 0.08], [Math.sin(a) * 0.24, 0.09, Math.cos(a) * 0.24], 0.07, c, 0.075); limb(b, [Math.sin(a) * 0.24, 0.09, Math.cos(a) * 0.24], [Math.sin(a) * 0.42, 0.035, Math.cos(a) * 0.42], 0.075, c, 0.035); }
  for (const [x, y, z] of [[-0.42, 1.1, 0.12], [0.45, 1.12, 0.08], [0.05, 1.25, -0.2]]) bar(b, [0, 0.66, 0], [x, y, z], 0.075, bark, 0.05);
  const A = 0x3f8a35, B = 0x57a53c, C = 0x7cc04a;
  for (const [x, y, z, r, c, i] of [[-0.5, 1.12, 0.05, 0.36, A, 1], [0.52, 1.14, 0.02, 0.36, A, 2], [0, 1.2, -0.28, 0.46, A, 3], [0.03, 1.13, 0.28, 0.36, B, 4], [-0.34, 1.47, 0.08, 0.39, B, 5], [0.36, 1.47, 0.08, 0.38, B, 6], [0.02, 1.75, 0, 0.4, C, 7], [-0.62, 1.22, 0.24, 0.2, B, 8], [0.62, 1.24, 0.22, 0.2, B, 9]])
    b.add(leafy(r * 1.04, i), c, { p: [x, y, z], s: [1.06, 0.9, 1], top: c === A ? 0x5aa03c : c === B ? 0x82c04c : 0xa4d65e });
  return done(b, 0, 0.08);
}

function boat() { /* a wooden river boat, with its paddle */
  const b = new Builder(), out = 0xa8622c, inn = 0xd9a05a, rim = 0xf0c27a, L = 1.15;
  const w = (t) => 0.36 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 2.6)), 0.75), keel = (t) => 0.3 * Math.pow(Math.abs(t), 4), top = (t) => 0.4 + 0.24 * Math.pow(Math.abs(t), 2.4);
  const hull = (k, up) => (u, v) => { const t = u * 2 - 1, a = (v - 0.5) * PI; return [t * L * (up ? 0.97 : 1), top(t) - (top(t) - keel(t) - up) * Math.cos(a), w(t) * k * Math.sin(a)]; };
  b.add(sheet(hull(1, 0), 32, 12), out);
  b.add(sheet(hull(0.88, 0.07), 32, 10, true), inn);
  for (const s of [-1, 1]) {
    const e = []; for (let i = 0; i <= 16; i++) { const t = i / 8 - 1; e.push([t * L, top(t), s * w(t) * 0.96]); }
    b.add(G.tube(e, 0.034, 32, false, 6), rim);
    const p = []; for (let i = 0; i <= 12; i++) { const t = (i / 6 - 1) * 0.86, a = 1.02; p.push([t * L, top(t) - (top(t) - keel(t)) * Math.cos(a), s * w(t) * Math.sin(a) * 1.005]); }
    b.add(G.tube(p, 0.014, 24, false, 5), 0x7b431c);
    oval(b, rim, [s * L, top(1) + 0.01, 0], [0.06, 0.07, 0.06]);
  }
  for (const t of [-0.45, 0.42]) b.add(G.box(0.2, 0.045, w(t) * 1.8), rim, { p: [t * L, 0.37, 0] });
  /* paddle, resting across the side */
  const P = [-0.28, 0.98, -0.3], Q = [0.42, 0.18, 0.62];
  bar(b, P, Q, 0.034, 0x8a4a20, 0.034, 8);
  limb(b, [P[0] - 0.09, P[1] - 0.005, P[2] - 0.02], [P[0] + 0.09, P[1] + 0.01, P[2] + 0.02], 0.04, 0x8a4a20);
  const q = new THREE.Quaternion().setFromUnitVectors(UP, V(P).sub(V(Q)).normalize());
  b.add(G.slab([[-0.05, 0.12], [-0.13, -0.04], [-0.14, -0.26], [-0.07, -0.38], [0.07, -0.38], [0.14, -0.26], [0.13, -0.04], [0.05, 0.12]], 0.03, 0.015), 0xe8553a, { m: new THREE.Matrix4().compose(V(Q), q, new THREE.Vector3(1, 1, 1)) });
  return done(b, -0.4, 0.3);
}

function corn() {
  const b = new Builder(), R = (y) => 0.27 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, (y - 0.35) / 1.2), 2.4)));
  place(b, [0, 0, 0], [0, 0, -0.3], (s) => {
    const pr = [[0.001, 0.1]]; for (let i = 0; i <= 12; i++) { const y = 0.15 + i / 12 * 1.4; pr.push([Math.max(0.001, R(y) * 0.95), y]); }
    s.add(G.lathe(pr, 18), 0xe79a17);
    for (let j = 0; j < 13; j++) {
      const y = 0.42 + j * 0.088, r = R(y);
      for (let i = 0; i < 11; i++) { const a = (i + (j % 2) * 0.5) / 11 * PI * 2, k = Math.max(0.45, r / 0.27); s.add(new THREE.SphereGeometry(1, 6, 3), (i * 5 + j * 3) % 7 ? 0xffcf33 : 0xffe06a, { p: [Math.sin(a) * r * 0.97, y, Math.cos(a) * r * 0.97], r: [0, a, 0], s: [0.079 * k, 0.05, 0.055] }); }
    }
    oval(s, 0xffd84a, [0, 1.53, 0], [0.075, 0.06, 0.075]);
    /* green husk, peeled back */
    const husk = (az, h, spread, c, c2, half0 = 0.85, lift = 0) => {
      const f = (o) => (u, v) => { const x = v * 2 - 1, r = 0.12 + lift + 0.2 * Math.sin(Math.min(1, u * 2.6) * PI / 2) + spread * u * u * u, wide = half0 * Math.pow(Math.sin(PI * Math.min(1, 0.16 + u * 0.84)), 0.7) * 0.3 / Math.max(0.3, r), a = az + x * wide, rr = r + o * (1 - x * x); return [Math.sin(a) * rr, u * h - spread * 0.5 * u * u * u, Math.cos(a) * rr]; };
      s.add(sheet((u, v) => f(0.03)(v, u), 6, 12), c, { top: c2 }); s.add(sheet((u, v) => f(-0.02)(v, u), 6, 12, true), 0xb9d977);
    };
    husk(PI, 1.05, 0.1, 0x4f9a37, 0x74b844, 1.5);
    husk(-1.55, 1.12, 0.55, 0x4f9a37, 0x86c44e, 1.25, 0.02);
    husk(1.55, 1.05, 0.5, 0x4f9a37, 0x86c44e, 1.25, 0.02);
    husk(0, 0.62, 0.06, 0x5fa93f, 0x9ad05a, 1.5, 0.04);
    oval(s, 0x4f9a37, [0, 0.1, 0], [0.2, 0.15, 0.2]); bar(s, [0, -0.14, 0], [0, 0.08, 0], 0.075, 0x86ad4c, 0.09, 12);
  });
  return done(b, 0, 0.08);
}

function rain() { /* a rain cloud with falling drops */
  const b = new Builder(), lo = 0x6489b4, hi = 0xb2cdea;
  for (const [x, y, z, r] of [[-0.62, 1.1, 0, 0.27], [-0.3, 1.27, 0, 0.36], [0.16, 1.36, -0.02, 0.43], [0.56, 1.14, 0, 0.32], [-0.1, 1.06, 0.12, 0.31], [0.26, 1.05, 0.14, 0.29], [-0.38, 1.03, 0.1, 0.25]])
    b.add(sph(1, 1), lo, { p: [x, y, z], s: [r, r * 0.9, r * 0.85], top: hi });
  for (const [x, y] of [[-0.6, 0.38], [-0.2, 0.42], [0.2, 0.4], [0.6, 0.42], [-0.4, 0.02], [0, 0], [0.4, 0.03]]) water(b, x, y, 0.05, 0.3, 12);
  return done(b, 0, 0.05);
}

function coin() { /* a gold coin with a star */
  const b = new Builder(), g = 0xf4b92e, dk = 0xd9931a, hi = 0xffdf73, F = [PI / 2, 0, 0], T = 0.09;
  b.add(G.cyl(0.6, 0.6, T * 2, 80), dk, { r: F, paint: (x, y) => Math.round(Math.atan2(y, x) / PI * 40) % 2 ? 0xc8820f : 0xf7bf3c });
  for (const s of [-1, 1]) {
    b.add(hoop(0.55, 0.055, 48), hi, { p: [0, 0, s * T] });
    b.add(G.cyl(0.52, 0.52, 0.02, 40), g, { p: [0, 0, s * (T + 0.002)], r: F });
    const star = []; for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2 + PI / 2, r = i % 2 ? 0.17 : 0.37; star.push([Math.cos(a) * r, Math.sin(a) * r]); }
    b.add(G.slab(star, 0.03, 0.022), hi, { p: [0, 0, s * (T + 0.018)] });
  }
  return done(b, 0.42, 0.1);
}

function chair() {
  const b = new Builder(), w = 0xc07a3a, lt = 0xe0a058, dk = 0x96592a;
  for (const x of [-1, 1]) {
    bar(b, [x * 0.38, 0, 0.36], [x * 0.35, 0.72, 0.33], 0.05, w, 0.06, 10);
    limb(b, [x * 0.38, 0.02, -0.4], [x * 0.35, 0.74, -0.33], 0.05, w, 0.055);
    limb(b, [x * 0.35, 0.74, -0.33], [x * 0.37, 1.56, -0.45], 0.055, w, 0.055);
    bar(b, [x * 0.37, 0.3, 0.34], [x * 0.37, 0.3, -0.37], 0.035, dk);
  }
  bar(b, [-0.36, 0.42, 0.34], [0.36, 0.42, 0.34], 0.035, dk);
  bar(b, [-0.36, 0.42, -0.36], [0.36, 0.42, -0.36], 0.035, dk);
  b.add(G.rbox(0.94, 0.11, 0.88, 0.04), lt, { p: [0, 0.77, 0] });
  /* back: two rails and three slats */
  const z = (y) => -0.33 - (y - 0.74) * 0.146;
  b.add(G.rbox(0.72, 0.2, 0.07, 0.03), lt, { p: [0, 1.45, z(1.45)], r: [-0.145, 0, 0] });
  b.add(G.box(0.7, 0.09, 0.055), lt, { p: [0, 1.0, z(1.0)], r: [-0.145, 0, 0] });
  for (const x of [-0.18, 0, 0.18]) bar(b, [x, 1.0, z(1.0)], [x, 1.4, z(1.4)], 0.035, w);
  return done(b, -0.5, 0.2);
}

export const THINGS = { mug, tap, milk, drum, sock, ring: ringThing, tree, boat, corn, rain, coin, chair };
