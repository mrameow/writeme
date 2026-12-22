/* caps.js — bottle caps, the prize. Same shape as in Jentik Nombor: 21 teeth, like a real cap. Radius 0.56 */
import * as THREE from 'three';
import { G, Builder, softEdge } from './art.js';
const CAP = [[0x12793c, 0x35b862], [0xa92f2a, 0xe85d4e], [0x255f9c, 0x4f9fe0], [0xb98222, 0xf4cf5a], [0xb8561a, 0xf58b3a], [0x5f3a91, 0x9a6fd0]];
function crown() {
  const N = 21 * 4, R = [[0.36, 0.19, 0], [0.435, 0.187, 0], [0.48, 0.15, 0.004], [0.505, 0.08, 0.018], [0.54, 0.0, 0.032]], pos = [0, 0.19, 0], idx = [];
  for (const [r, y, w] of R) for (let i = 0; i < N; i++) { const a = i / N * 6.28318, q = r + w * Math.cos(a * 21); pos.push(Math.sin(a) * q, y, Math.cos(a) * q); }
  for (let i = 0; i < N; i++) { idx.push(0, 1 + i, 1 + (i + 1) % N); for (let j = 0; j < R.length - 1; j++) { const a = 1 + j * N + i, b = 1 + j * N + (i + 1) % N, c = a + N, d = b + N; idx.push(a, c, b, b, c, d); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const base = [];
export function makeCap(n) {
  const i = n % CAP.length; if (!base[i]) { const [a, c] = CAP[i], b = new Builder(); b.add(crown(), a, { top: c }); b.add(G.torus(0.36, 0.02, 32), 0xffffff, { p: [0, 0.192, 0], r: [Math.PI / 2, 0, 0], s: [1, 1, 0.5] }); b.add(G.slab(Array.from({ length: 10 }, (_, k) => { const q = k % 2 ? 0.1 : 0.23, t = k / 10 * 6.28318 + Math.PI / 2; return [Math.cos(t) * q, Math.sin(t) * q]; }), 0.02), 0xffffff, { p: [0, 0.195, 0], r: [-Math.PI / 2, 0, 0] }); base[i] = softEdge(b.build({ outline: 0.02 })); }
  return base[i].clone();
}
