/* hand.js — the child's own big hand, seen from above. The chalk tip (or the block it carries) is at 0,0,0.
   The arm comes from the bottom right, so it stays under the writing line and hides as little as possible. */
import * as THREE from 'three';
import { G, Builder, PAL, softEdge } from './art.js';
import { makeChalk } from './kit.js';
export function makeHand() {
  const root = new THREE.Group(), b = new Builder(), S = PAL.skin, V = (a) => new THREE.Vector3(...a), UP = new THREE.Vector3(0, 1, 0);
  const bone = (a, c, r, r2 = r, col = S) => { const p = V(a), d = V(c).sub(p), L = d.length(), m = new THREE.Matrix4().compose(p.clone().addScaledVector(d, 0.5), new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()), new THREE.Vector3(1, 1, 1)); b.add(G.cyl(r2, r, L, 14), col, { m }); b.add(G.ball(r, 14), col, { p: a }); b.add(G.ball(r2, 14), col, { p: c }); };
  const finger = (pts, r) => { for (let i = 1; i < pts.length; i++) bone(pts[i - 1], pts[i], r * (1.06 - 0.06 * i), r * (1.0 - 0.06 * i)); };
  /* palm and wrist */
  b.add(G.ball(1, 24), S, { p: [0.72, 0.5, 1.42], s: [0.55, 0.34, 0.66], r: [0, 0.2, 0] }); b.add(G.ball(1, 18), S, { p: [0.4, 0.42, 1.55], s: [0.36, 0.28, 0.48], r: [0, -0.2, 0] });
  /* little, ring and middle finger curl under, then the pointing finger and the thumb hold the chalk */
  finger([[1.12, 0.48, 1.12], [1.2, 0.46, 0.78], [0.92, 0.24, 0.72]], 0.145); finger([[0.92, 0.58, 0.98], [0.95, 0.56, 0.56], [0.64, 0.28, 0.52]], 0.165); finger([[0.66, 0.66, 0.92], [0.6, 0.68, 0.46], [0.27, 0.34, 0.3]], 0.172);
  finger([[0.38, 0.72, 0.96], [0.24, 0.9, 0.52], [0.1, 0.56, 0.2]], 0.168); finger([[0.24, 0.5, 1.5], [-0.12, 0.58, 0.98], [-0.03, 0.5, 0.42]], 0.18);
  b.add(G.ball(0.1, 12), 0xf0c4a0, { p: [0.12, 0.68, 0.27], s: [0.85, 0.5, 1.15], r: [0.9, 0, 0] }); b.add(G.ball(0.1, 12), 0xf0c4a0, { p: [-0.1, 0.63, 0.5], s: [0.85, 0.5, 1.2], r: [0.35, 0, 0.5] });
  bone([0.82, 0.5, 1.9], [2.0, 0.75, 9], 0.32, 0.5);
  /* a plaited leaf band and beads, as the child wears */
  const at = (z) => { const k = (z - 1.9) / 7.1; return [0.82 + 1.18 * k, 0.5 + 0.25 * k, z, 0.32 + 0.18 * k]; };
  for (const [z, n, R, C] of [[2.75, 13, 0.07, [0x7a4a24, 0xd9ab62]], [3.55, 15, 0.115, [PAL.leaf, PAL.leafLight]], [3.72, 15, 0.115, [PAL.leafLight, PAL.leaf]]]) { const [x, y, zz, r] = at(z); for (let i = 0; i < n; i++) { const a = i / n * 6.283; b.add(G.ball(R, 8), C[i % 2], { p: [x + Math.cos(a) * r * 1.05, y + Math.sin(a) * r * 1.05, zz], s: R > 0.1 ? [1, 1, 1.25] : 1 }); } }
  root.add(softEdge(b.build({ outline: 0.035 })));
  const chalk = makeChalk(); chalk.quaternion.setFromUnitVectors(UP, V([0.2, 0.86, 0.46]).normalize()); chalk.scale.setScalar(1.12); root.add(chalk); root.userData.chalk = chalk;
  root.traverse(o => { o.raycast = () => {}; }); return root;
}

/* two open hands that clap, seen from above. They lean like a roof, so we see the backs of the hands. They meet at 0,0,0. */
export function makeClap() {
  const g = new THREE.Group(), S = PAL.skin;
  const one = (side) => {
    const b = new Builder(), UP = new THREE.Vector3(0, 1, 0), V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
    const bone = (a, c, r, r2 = r) => { const p = V(a), d = V(c).sub(p), L = d.length(); b.add(G.cyl(r2, r, L, 14), S, { m: new THREE.Matrix4().compose(p.clone().addScaledVector(d, 0.5), new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()), new THREE.Vector3(1, 1, 1)) }); b.add(G.ball(r, 14), S, { p: a }); b.add(G.ball(r2, 14), S, { p: c }); };
    const X = (v) => v * side; /* side 1 = right hand, its thumb is towards the middle */
    b.add(G.ball(1, 24), S, { p: [0, 0, 0], s: [0.56, 0.24, 0.62] }); b.add(G.ball(1, 18), S, { p: [X(-0.2), 0, 0.2], s: [0.34, 0.22, 0.42] });
    [[-0.36, -0.36, -0.46, -1.12, 0.15], [-0.12, -0.46, -0.15, -1.32, 0.16], [0.13, -0.44, 0.17, -1.24, 0.155], [0.36, -0.32, 0.48, -0.94, 0.13]].forEach(([x, z, x2, z2, r]) => { bone([X(x), 0.02, z], [X(x2), 0, z2], r, r * 0.9); b.add(G.ball(0.085, 10), 0xf0c4a0, { p: [X(x2), r * 0.72, z2 - 0.03], s: [0.95, 0.45, 1.2] }); });
    bone([X(-0.36), 0.02, 0.22], [X(-0.72), 0.06, -0.12], 0.18, 0.16); bone([X(-0.72), 0.06, -0.12], [X(-0.8), 0.08, -0.46], 0.16, 0.14);
    bone([0, 0, 0.45], [0, 0, 7.5], 0.3, 0.46);
    for (const [z, C] of [[1.5, [PAL.leaf, PAL.leafLight]], [1.68, [PAL.leafLight, PAL.leaf]]]) for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; b.add(G.ball(0.11, 8), C[i % 2], { p: [Math.cos(a) * 0.35, Math.sin(a) * 0.35, z], s: [1, 1, 1.25] }); }
    const roll = new THREE.Group(); roll.add(softEdge(b.build({ outline: 0.035 }))); roll.rotation.z = -0.8 * side; const arm = new THREE.Group(); arm.add(roll); arm.rotation.y = 0.42 * side; g.add(arm); return arm;
  };
  const R = one(1), L = one(-1); g.userData.open = (k) => { R.position.x = 0.36 + k * 0.62; L.position.x = -R.position.x; R.rotation.y = 0.42 - k * 0.16; L.rotation.y = -R.rotation.y; };
  g.userData.open(1); g.traverse(o => { o.raycast = () => {}; }); return g;
}
