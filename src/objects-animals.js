/* objects-animals.js — more little picture models for the word cards: animals, a shell and a leaf.
   Each maker returns one toon mesh facing +Z, scaled to size 1, the same as in objects.js. */
import * as THREE from 'three';
import { PAL, G, Builder } from './art.js';

const PI = Math.PI, V = (a) => new THREE.Vector3(...a), UP = new THREE.Vector3(0, 1, 0);
const INK = 0x1d1512;

/* ---- helpers, the same as in objects.js ---- */
function done(b, ry = 0, rx = 0) {
  const g = b.geometry();
  g.rotateY(ry); g.rotateX(rx);
  g.computeBoundingBox();
  const s = g.boundingBox.getSize(new THREE.Vector3()), k = 1 / Math.max(s.x, s.y, s.z);
  g.scale(k, k, k);
  const o = new Builder(); o.parts = [g];
  return o.build({ outline: 0.018 });
}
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
function eye(b, x, y, z, r = 0.09, yaw = 0) {
  const m = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
  b.add(new THREE.SphereGeometry(r, 12, 8), INK, { s: [0.92, 1.1, 0.6], m });
  b.add(new THREE.SphereGeometry(r * 0.36, 6, 4), 0xffffff, { p: [r * 0.3, r * 0.42, r * 0.58], m });
}
function place(b, p, r, fn) {
  const sub = new Builder(); fn(sub);
  const m = new THREE.Matrix4().compose(V(p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(1, 1, 1));
  for (const g of sub.parts) { g.applyMatrix4(m); b.parts.push(g); }
}
/* ---- helpers for this file ---- */
/* limb with only its far end round, for toes and shins */
function stick(b, a, c, r, color, r2 = r) { bar(b, a, c, r, color, r2, 7); b.add(sph(r2), color, { p: c }); }
/* smooth closed outline through a few [x,y] points; sx = -1 mirrors it */
const smoothPts = (pts, n = 28, sx = 1) => new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(q[0] * sx, q[1], 0)), true).getPoints(n).slice(0, -1).map(q => [q.x, q.y]);
/* curved sheet from f(u,v) -> [x,y,z], u and v from 0 to 1, seen from its front */
function sheet(f, nu, nv) {
  const pos = [], idx = [], w = nu + 1;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) pos.push(...f(i / nu, j / nv));
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * w + i; idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/* a point on the front of an ellipsoid */
const onOval = (c, s, x, y, out = 0) => [x, y, c[2] + out + s[2] * Math.sqrt(Math.max(0, 1 - ((x - c[0]) / s[0]) ** 2 - ((y - c[1]) / s[1]) ** 2))];

/* ================= models ================= */
function frog() {
  const b = new Builder(), gr = 0x62b03c, dk = 0x3f8a2c, belly = 0xe6efad;
  const hc = [0, 0.7, 0.12], hs = [0.5, 0.3, 0.38];
  oval(b, gr, [0, 0.42, -0.08], [0.43, 0.38, 0.42]);
  oval(b, belly, [0, 0.36, 0.13], [0.33, 0.3, 0.27]);
  oval(b, gr, hc, hs);
  b.add(G.tube([-1, -0.75, -0.4, 0, 0.4, 0.75, 1].map(t => onOval(hc, hs, t * 0.36, 0.585 + 0.1 * t * t, 0.004)), 0.017, 20, false, 5), 0x2c5a20);
  for (const x of [-1, 1]) {
    oval(b, gr, [x * 0.26, 0.96, 0.14], [0.17, 0.17, 0.16]);
    oval(b, 0xfff6d0, [x * 0.265, 0.975, 0.215], [0.125, 0.125, 0.1]);
    eye(b, x * 0.265, 0.975, 0.295, 0.078, x * 0.1);
    oval(b, dk, onOval(hc, hs, x * 0.06, 0.8), [0.02, 0.018, 0.014]);
    oval(b, gr, [x * 0.47, 0.29, -0.08], [0.21, 0.28, 0.36], [0.25, 0, x * 0.25]);
    for (const [y, z] of [[0.42, 0.14], [0.28, 0.24]]) oval(b, dk, [x * 0.57, y, z - 0.03], [0.06, 0.05, 0.04], [0, x * 0.6, 0]);
    for (const a of [-0.35, 0.2, 0.75]) stick(b, [x * 0.52, 0.055, 0.15], [x * (0.52 + Math.sin(a) * 0.3), 0.045, 0.15 + Math.cos(a) * 0.3], 0.05, dk, 0.06);
    limb(b, [x * 0.29, 0.45, 0.2], [x * 0.25, 0.09, 0.4], 0.09, gr, 0.07);
    for (const a of [-0.7, 0, 0.7]) stick(b, [x * 0.25, 0.05, 0.4], [x * 0.25 + Math.sin(a) * 0.15, 0.04, 0.42 + Math.cos(a) * 0.14], 0.036, dk, 0.045);
  }
  return done(b, -0.2, 0.08);
}

function crab() {
  const b = new Builder(), red = 0xe8562f, dk = 0xb93a1e, pale = 0xffd9a8;
  const bc = [0, 0.5, 0], bs = [0.6, 0.36, 0.42];
  oval(b, red, bc, bs);
  oval(b, pale, [0, 0.38, 0.06], [0.48, 0.24, 0.37]);
  b.add(G.tube([-1, -0.5, 0, 0.5, 1].map(t => onOval(bc, bs, t * 0.13, 0.53 + 0.05 * t * t, 0.01)), 0.017, 12, false, 5), 0x6b1e10);
  for (const [x, y] of [[-0.3, 0.72], [0.3, 0.72], [0, 0.79]]) oval(b, 0xf58a5c, onOval(bc, bs, x, y, -0.005), [0.05, 0.035, 0.03], [-0.6, 0, 0]);
  /* claw: a fat hand with a V cut in the top */
  const claw = smoothPts([[-0.06, -0.2], [0.1, -0.19], [0.23, -0.02], [0.24, 0.2], [0.13, 0.42], [0.08, 0.27], [0.01, 0.17], [-0.06, 0.26], [-0.12, 0.36], [-0.2, 0.16], [-0.18, -0.06]], 34);
  for (const x of [-1, 1]) {
    bar(b, [x * 0.17, 0.75, 0.2], [x * 0.19, 1.02, 0.26], 0.035, red);
    oval(b, 0xffffff, [x * 0.19, 1.07, 0.27], [0.115, 0.12, 0.1]);
    eye(b, x * 0.185, 1.07, 0.345, 0.07, 0);
    limb(b, [x * 0.45, 0.6, 0.2], [x * 0.82, 0.68, 0.3], 0.075, dk);
    limb(b, [x * 0.82, 0.68, 0.3], [x * 0.86, 0.88, 0.32], 0.075, dk, 0.065);
    place(b, [x * 0.86, 1.08, 0.33], [0, 0, x * 0.12], (s) => s.add(G.slab(claw.map(q => [q[0] * x * -1.15, q[1] * 1.15]), 0.18, 0.012), red));
    /* four legs, fanned from front to back */
    [[0.24, 0.62, 0.3, 0.5, 0.6, 0.02, 0.62], [0.1, 0.8, 0.4, 0.3, 0.86, 0.02, 0.4], [-0.05, 0.9, 0.52, 0.02, 1.07, 0.06, 0.06], [-0.18, 0.92, 0.66, -0.25, 1.2, 0.24, -0.3]].forEach(([z, kx, ky, kz, tx, ty, tz]) => {
      stick(b, [x * 0.4, 0.4, z], [x * kx, ky, kz], 0.058, red, 0.055);
      stick(b, [x * kx, ky, kz], [x * tx, ty, tz], 0.055, dk, 0.018);
    });
  }
  return done(b, 0, 0.12);
}

function duck() {
  const b = new Builder(), w = 0xfffaf0, sh = 0xd9dfe2, or = 0xf59322;
  oval(b, w, [-0.05, 0.52, 0], [0.56, 0.34, 0.36], [0, 0, 0.06]);
  oval(b, w, [0.26, 0.62, 0], [0.27, 0.3, 0.27]);
  b.add(G.tube([[0.28, 0.6, 0], [0.42, 0.88, 0], [0.38, 1.1, 0], [0.42, 1.3, 0]], 0.145, 14, false, 12), w);
  oval(b, w, [0.45, 1.36, 0], [0.24, 0.22, 0.21]);
  /* flat wide bill */
  oval(b, or, [0.74, 1.33, 0], [0.24, 0.05, 0.145], [0, 0, -0.06]);
  oval(b, or, [0.64, 1.37, 0], [0.13, 0.085, 0.115], [0, 0, -0.3]);
  oval(b, 0xd97415, [0.7, 1.285, 0], [0.18, 0.035, 0.11], [0, 0, -0.1]);
  /* tail, with a curl on top */
  oval(b, w, [-0.55, 0.68, 0], [0.28, 0.14, 0.19], [0, 0, -0.55]);
  b.add(G.tube([[-0.5, 0.74, 0], [-0.72, 0.94, 0], [-0.66, 1.1, 0], [-0.5, 1.07, 0], [-0.5, 0.95, 0]], 0.04, 18, false, 6), sh); b.add(sph(0.04), sh, { p: [-0.5, 0.95, 0] });
  for (const z of [-1, 1]) {
    oval(b, sh, [-0.1, 0.6, z * 0.3], [0.36, 0.2, 0.1], [0, 0, -0.16]);
    for (const [x, y, l] of [[-0.36, 0.7, 0.2], [-0.34, 0.6, 0.19], [-0.29, 0.51, 0.16]]) oval(b, sh, [x, y, z * 0.3], [l, 0.055, 0.07], [0, 0, -0.35]);
    eye(b, 0.54, 1.42, z * 0.175, 0.062, z > 0 ? 0.35 : PI - 0.35);
    bar(b, [0.02, 0.28, z * 0.15], [0.04, 0.05, z * 0.15], 0.042, or);
    b.add(G.slab([[-0.08, -0.05], [0.24, -0.14], [0.21, -0.05], [0.27, 0], [0.21, 0.05], [0.24, 0.14], [-0.08, 0.05]], 0.03, 0.015), or, { p: [0.04, 0.03, z * 0.15], r: [-PI / 2, 0, 0] });
  }
  return done(b, -0.4);
}

function chick() {
  const b = new Builder(), y = 0xffd43a, dk = 0xf2b41c, or = 0xf08426;
  oval(b, y, [0, 0.52, -0.04], [0.42, 0.36, 0.4]);
  oval(b, 0xffe680, [0, 0.47, 0.16], [0.28, 0.25, 0.23]);
  oval(b, y, [0, 0.98, 0.05], [0.36, 0.34, 0.34]);
  b.add(G.cone(0.085, 0.19, 10), or, { p: [0, 0.94, 0.45], r: [PI / 2 + 0.12, 0, 0] });
  for (const [x, a] of [[-0.05, 0.45], [0, 0], [0.05, -0.45]]) oval(b, dk, [x * 1.5, 1.36, 0.04], [0.03, 0.1, 0.03], [0, 0, a]);
  b.add(G.cone(0.12, 0.26, 10), dk, { p: [0, 0.66, -0.44], r: [-0.9, 0, 0] });
  for (const x of [-1, 1]) {
    eye(b, x * 0.17, 1.03, 0.345, 0.065, x * 0.35);
    oval(b, 0xffb055, onOval([0, 0.98, 0.05], [0.36, 0.34, 0.34], x * 0.235, 0.91, -0.01), [0.055, 0.04, 0.02], [0, x * 0.7, 0]);
    oval(b, dk, [x * 0.42, 0.54, 0], [0.085, 0.22, 0.2], [0.35, 0, x * 0.42]);
    bar(b, [x * 0.15, 0.24, 0], [x * 0.15, 0.04, 0.03], 0.03, or);
    for (const a of [-0.6, 0, 0.6]) limb(b, [x * 0.15, 0.03, 0.03], [x * 0.15 + Math.sin(a) * 0.17, 0.028, 0.03 + Math.cos(a) * 0.18], 0.028, or, 0.022);
  }
  return done(b, -0.24, 0.05);
}

function moth() {
  const b = new Builder(), wing = 0xb08a5e, dk = 0x6f4e33, pale = 0xe2cba0, fur = 0xcdb08a;
  /* long front wings that sweep down, short back wings under them */
  const fore = [[0.06, 0.4], [0.42, 0.52], [0.86, 0.42], [1.2, 0.12], [1.16, -0.1], [0.8, -0.16], [0.4, -0.14], [0.06, 0.02]];
  const hind = [[0.06, 0.1], [0.45, 0.0], [0.82, -0.18], [0.84, -0.46], [0.56, -0.66], [0.26, -0.5], [0.08, -0.2]];
  const shrink = (pts, k, cx, cy) => pts.map(q => [cx + (q[0] - cx) * k, cy + (q[1] - cy) * k]);
  for (const x of [-1, 1]) {
    b.add(G.slab(smoothPts(hind, 20, x), 0.05, 0.015), dk, { p: [0, 0, -0.08] });
    b.add(G.slab(smoothPts(shrink(hind, 0.84, 0.35, -0.25), 20, x), 0.05, 0.012), pale, { p: [0, 0, -0.06] });
    b.add(G.slab(smoothPts(fore, 22, x), 0.05, 0.015), dk);
    b.add(G.slab(smoothPts(shrink(fore, 0.87, 0.5, 0.15), 22, x), 0.05, 0.012), wing, { p: [0, 0, 0.02] });
    /* bent bands and a spot on each wing */
    const band = (pts, r, c, z) => b.add(G.tube(pts.map(q => [q[0] * x, q[1], z]), r, 7, false, 5), c);
    band([[0.87, 0.3], [0.94, 0.12], [0.86, -0.06]], 0.036, pale, 0.048); band([[0.36, 0.4], [0.43, 0.18], [0.36, -0.04]], 0.036, dk, 0.048);
    band([[0.3, -0.4], [0.54, -0.46], [0.71, -0.3]], 0.036, wing, -0.033);
    for (const [r, c, z] of [[0.11, dk, 0.05], [0.075, pale, 0.065], [0.04, INK, 0.08]]) b.add(G.cyl(r, r, 0.03, 11), c, { p: [x * 0.64, 0.17, z], r: [PI / 2, 0, 0] });
    /* feathery feelers */
    const st = [[0.07, 0.66, 0.1], [0.2, 0.88, 0.12], [0.4, 1.02, 0.12], [0.6, 1.04, 0.12]], cv = new THREE.CatmullRomCurve3(st.map(q => V([q[0] * x, q[1], q[2]])));
    b.add(new THREE.TubeGeometry(cv, 12, 0.02, 5), dk);
    for (let i = 1; i <= 8; i++) {
      const t = 0.1 + i * 0.105, p = cv.getPoint(t), d = cv.getTangent(t), l = 0.13 * Math.sin(PI * Math.min(1, 0.2 + t * 0.78));
      for (const s of [-1, 1]) bar(b, [p.x, p.y, p.z], [p.x + (d.x * 0.5 - d.y * s) * l, p.y + (d.y * 0.5 + d.x * s) * l, p.z], 0.013, dk, 0.009, 3);
    }
    eye(b, x * 0.1, 0.59, 0.21, 0.058, x * 0.4);
  }
  /* fat furry body */
  for (let i = 0; i < 5; i++) oval(b, i % 2 ? 0x9a744c : fur, [0, 0.02 - i * 0.125, 0.06], [0.165 - i * 0.02, 0.1, 0.15 - i * 0.018]);
  oval(b, fur, [0, 0.26, 0.08], [0.21, 0.24, 0.18]);
  oval(b, 0xe9d6b4, [0, 0.56, 0.1], [0.16, 0.14, 0.14]);
  for (let i = 0; i < 9; i++) { const a = PI * (i / 8); oval(b, 0xf0dfc0, [Math.cos(a) * 0.17, 0.44 - Math.sin(a) * 0.07, 0.1 + Math.sin(a) * 0.12], [0.04, 0.09, 0.045], [0.3 * Math.sin(a), 0, Math.cos(a) * 0.5]); }
  return done(b, 0, -0.12);
}

function bee() {
  const b = new Builder(), y = 0xffc928, blk = 0x33251c, wing = 0xd3ecf7;
  /* striped tail end: rings of one egg shape, lying along x */
  const n = 6;
  for (let i = 0; i < n; i++) b.add(new THREE.SphereGeometry(1, 20, 3, 0, PI * 2, PI * i / n, PI / n), i % 2 ? y : blk, { p: [-0.32, 0.5, 0], s: [0.33, 0.56, 0.33], r: [0, 0, PI / 2 + 0.12] });
  b.add(G.cone(0.045, 0.16, 8), blk, { p: [-0.92, 0.43, 0], r: [0, 0, PI / 2 + 0.12] });
  oval(b, 0xf0b01e, [0.24, 0.6, 0], [0.29, 0.29, 0.29]);
  oval(b, y, [0.6, 0.62, 0], [0.27, 0.28, 0.28]);
  for (const z of [-1, 1]) {
    eye(b, 0.74, 0.68, z * 0.2, 0.085, z > 0 ? 0.75 : PI - 0.75);
    b.add(G.tube([[0.68, 0.85, z * 0.09], [0.76, 1.05, z * 0.13], [0.92, 1.12, z * 0.16]], 0.022, 10, false, 5), blk);
    oval(b, blk, [0.92, 1.12, z * 0.16], [0.045, 0.045, 0.045]);
    [[0.4, 0.5], [0.24, 0.24], [0.08, -0.08]].forEach(([x, tx]) => {
      limb(b, [x, 0.4, z * 0.15], [(x + tx) / 2 + 0.03, 0.22, z * 0.27], 0.03, blk);
      limb(b, [(x + tx) / 2 + 0.03, 0.22, z * 0.27], [tx, 0.07, z * 0.25], 0.03, blk, 0.024);
    });
    /* two wings on each side */
    place(b, [0.22, 0.84, z * 0.1], [z * 0.5, 0, 0], (s) => {
      s.add(sph(1, 0.3), wing, { p: [-0.16, 0.36, 0], s: [0.21, 0.42, 0.025], r: [0, 0, 0.42] });
      s.add(sph(1, 0.3), 0xb9dcee, { p: [-0.38, 0.17, -z * 0.03], s: [0.14, 0.31, 0.022], r: [0, 0, 1.05] });
    });
  }
  return done(b, -0.5);
}

function goat() {
  const b = new Builder(), br = 0xa9683a, w = 0xfff4e2, hoof = 0x4a382c, horn = 0x8b7b68;
  oval(b, br, [-0.05, 0.86, 0], [0.55, 0.32, 0.28]);
  oval(b, w, [-0.12, 0.8, 0], [0.24, 0.335, 0.295]);
  oval(b, br, [0.32, 0.92, 0], [0.24, 0.29, 0.25]);
  limb(b, [0.36, 0.98, 0], [0.62, 1.32, 0], 0.18, br, 0.13);
  for (const z of [-1, 1]) {
    for (const x of [-0.42, 0.32]) {
      limb(b, [x, 0.72, z * 0.16], [x + (x < 0 ? -0.03 : 0.01), 0.36, z * 0.16], 0.115, br, 0.07);
      bar(b, [x + (x < 0 ? -0.03 : 0.01), 0.38, z * 0.16], [x + 0.01, 0.08, z * 0.16], 0.066, w, 0.058);
      b.add(G.cyl(0.062, 0.08, 0.12, 10), hoof, { p: [x + 0.02, 0.06, z * 0.16] });
    }
    b.add(G.tube([[0.64, 1.5, z * 0.07], [0.6, 1.72, z * 0.1], [0.46, 1.86, z * 0.15], [0.3, 1.87, z * 0.19]], 0.05, 14, false, 8), horn);
    limb(b, [0.3, 1.87, z * 0.19], [0.2, 1.82, z * 0.21], 0.05, horn, 0.038);
    stick(b, [0.2, 1.82, z * 0.21], [0.12, 1.74, z * 0.225], 0.038, horn, 0.018);
    place(b, [0.6, 1.43, z * 0.13], [z * 0.35, 0, 0], (s) => {
      oval(s, br, [-0.04, 0, z * 0.15], [0.085, 0.055, 0.18]);
      oval(s, 0xf0b9a0, [-0.015, 0.012, z * 0.16], [0.07, 0.035, 0.13]);
    });
    eye(b, 0.82, 1.47, z * 0.125, 0.058, z > 0 ? 0.5 : PI - 0.5);
    oval(b, hoof, [1.045, 1.31, z * 0.055], [0.022, 0.018, 0.02]);
  }
  oval(b, br, [0.76, 1.43, 0], [0.25, 0.165, 0.155], [0, 0, -0.38]);
  oval(b, w, [0.94, 1.31, 0], [0.13, 0.11, 0.115], [0, 0, -0.38]);
  stick(b, [0.89, 1.24, 0], [0.86, 1.02, 0], 0.08, w, 0.028);
  oval(b, br, [-0.62, 1.1, 0], [0.07, 0.17, 0.075], [0, 0, 0.5]);
  oval(b, w, [-0.68, 1.2, 0], [0.05, 0.09, 0.055], [0, 0, 0.5]);
  return done(b, -0.5);
}

function shell() {
  const b = new Builder(), ribs = 9, half = 1.2;
  /* a fan with fat ribs, growing from the small end at the bottom */
  const fan = (side) => (u, v) => {
    const a = (u * 2 - 1) * half * (side ? -1 : 1), rib = Math.abs(Math.cos(u * ribs * PI + PI / 2)), k = 0.06 + v * 0.94;
    const R = k * (0.98 + 0.07 * rib * v) * (1 - 0.1 * (a / half) ** 2);
    const dome = Math.sin(PI * Math.min(1, k * 0.93)) * 0.3 * Math.cos(a / half * PI / 2) ** 0.6;
    return [Math.sin(a) * R, Math.cos(a) * R, side ? -dome * 0.5 : dome + 0.055 * rib * k + 0.01];
  };
  const bands = [0xffe9d2, 0xf7a58c, 0xffd3b8, 0xee8570, 0xffd9c0, 0xf39a82];
  const paint = (x, y) => { const k = Math.hypot(x, y) / (1 - 0.1 * (Math.atan2(x, y) / half) ** 2); return bands[Math.min(5, Math.floor(k * 5.6))]; };
  b.add(sheet(fan(0), ribs * 8, 17), 0xffffff, { paint });
  b.add(sheet(fan(1), 36, 6), 0xf3b59d);
  /* the two little ears and the hinge */
  b.add(G.slab([[-0.27, -0.05], [0.27, -0.05], [0.24, 0.17], [-0.24, 0.17]], 0.07, 0.03), 0xf09079, { p: [0, 0, -0.03] });
  oval(b, 0xffe0c8, [0, 0.03, 0.05], [0.13, 0.085, 0.07]);
  return done(b, -0.15, -0.05);
}

function leaf() {
  const b = new Builder(), gr = 0x5cb03c, dk = 0x4a9a30, rib = 0xc9e58a, L = 1.7;
  const width = (t) => 0.56 * Math.sin(PI * Math.pow(t, 0.72)) ** 0.85 * (1 - 0.12 * t);
  const zAt = (x, t) => 0.16 * Math.sin(PI * t) + 0.35 * Math.abs(x) * (1 - 0.35 * Math.abs(x)) - 0.12;
  const at = (s, t, out = 0) => { const x = s * width(t); return [x, t * L, zAt(x, t) + out]; };
  place(b, [0, 0, 0], [0, 0, -0.5], (s) => {
    s.add(sheet((u, v) => at(u * 2 - 1, v), 16, 26), gr, { paint: (x) => (x < 0 ? gr : dk) });
    s.add(sheet((u, v) => at(1 - u * 2, v, -0.035), 10, 20), 0x3f7f2c);
    s.add(G.tube([[0.1, -0.42, -0.1], [0.03, -0.2, -0.1], ...[0, 0.2, 0.4, 0.6, 0.8, 0.97].map(t => at(0, t, 0.005))], 0.034, 30, false, 7), rib);
    s.add(sph(0.034), rib, { p: [0.1, -0.42, -0.1] });
    for (const t of [0.1, 0.24, 0.38, 0.52, 0.65]) for (const x of [-1, 1])
      s.add(G.tube([0, 0.3, 0.6, 0.86].map(k => at(x * k, t + 0.13 * k, 0.006)), 0.016, 8, false, 5), rib);
  });
  return done(b, 0, -0.1);
}

export const ANIMALS = { frog, crab, duck, chick, moth, bee, goat, shell, leaf };
