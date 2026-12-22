/* Draws the logo (#wide) and the app icon (#icon) in 3D: a ginger village cat with a stick of chalk.
   Every part is a real Three.js model. The parts are drawn one after another, each with a dark edge round it.
   Places are written in picture points (x to the right, y down), 100 points = 1 unit. See make.sh */
import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
const icon = location.hash === '#icon', W = icon ? 1024 : 1600, H = icon ? 1024 : 1080, DOWN = icon ? 0 : 22, Q = 2, INK = '#3a2413';
const V = (x, y, z = 0) => new THREE.Vector3((x - W / 2) / 100, (H / 2 - y - DOWN) / 100, z);
const el = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const clamp = (x) => Math.min(1, Math.max(0, x)), bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));

/* ---- stage ---- */
const out = el(W * Q, H * Q), O = out.getContext('2d');
document.body.style.cssText = 'margin:0;overflow:hidden'; out.style.cssText = `display:block;width:${W}px;height:${H}px`; document.body.append(out);
const R = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); R.setSize(W * Q, H * Q, false);
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, W / H, 1, 80); cam.position.set(0, 0, H / 200 / Math.tan(11 * Math.PI / 180)); 
scene.add(new THREE.HemisphereLight(0xffffff, 0xdcbda6, 1.9));
const sun = new THREE.DirectionalLight(0xfff8ec, 2.0); sun.position.set(-5, 9, 13); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.normalBias = .05; sun.shadow.bias = -.001;
Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 8, bottom: -8, near: 1, far: 40 }); scene.add(sun);

/* soft toon: three tones like the game, with soft steps between them */
const ramp = (() => { const n = 128, d = new Uint8Array(n * 4), st = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }; for (let i = 0; i < n; i++) { const x = i / n, v = 140 + 62 * st(.28, .62, x) + 53 * st(.62, .95, x); d.set([v, v, v, 255], i * 4); } const t = new THREE.DataTexture(d, n, 1); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
const toon = (color, o = {}) => new THREE.MeshToonMaterial({ color, gradientMap: ramp, ...o });
/* shiny only on the round upper edges, so the flat faces keep their full colour */
const shiny = (o) => { const m = new THREE.MeshPhongMaterial({ shininess: 60, specular: 0x777777, ...o }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <specularmap_fragment>', 'float specularStrength = smoothstep(.42, .7, normalize(vNormal).y);'); }; return m; };
const mesh = (geo, mat, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { const m = new THREE.Mesh(geo, typeof mat === 'object' ? mat : toon(mat)); m.position.set(...p); m.rotation.set(...r); typeof s === 'number' ? m.scale.setScalar(s) : m.scale.set(...s); m.castShadow = m.receiveShadow = true; return m; };
const group = (...a) => { const g = new THREE.Group(); a.flat().forEach(o => g.add(o)); return g; };
const put = (o, x, y, z = 0, s = 1, r = [0, 0, 0]) => { o.position.copy(V(x, y, z)); o.scale.setScalar(s); o.rotation.set(...r); scene.add(o); return o; };
const ball = (r = 1) => new THREE.SphereGeometry(r, 48, 36);
const tube = (pts, r, n = 48) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), n, r, 18);
const rod = (pts, r, mat) => [mesh(tube(pts, r), mat), mesh(ball(r), mat, pts[0]), mesh(ball(r), mat, pts.at(-1))];
/* picture on the front of a model: w x h units, drawn with 100 points to a unit, 0,0 in the middle */
const front = (geo, w, h, draw) => {
  const c = el(w * 200, h * 200), g = c.getContext('2d'); g.scale(2, 2); g.translate(w * 50, h * 50); g.lineCap = g.lineJoin = 'round'; draw(g, w * 100, h * 100);
  const p = geo.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / w + .5; uv[i * 2 + 1] = p.getY(i) / h + .5; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
/* draw some models on the picture, with a dark edge w points wide; the others only throw their shadows */
const shotC = el(W * Q, H * Q), sc = shotC.getContext('2d'), inkC = el(W * Q, H * Q), ic = inkC.getContext('2d');
const layer = (w, ...objs) => {
  const on = new Set(); objs.flat().forEach(o => o.traverse(m => on.add(m)));
  scene.traverse(m => { if (m.isMesh) m.material.colorWrite = m.material.depthWrite = on.has(m); }); R.render(scene, cam);
  sc.clearRect(0, 0, W * Q, H * Q); sc.drawImage(R.domElement, 0, 0);
  if (w) { ic.globalCompositeOperation = 'source-over'; ic.clearRect(0, 0, W * Q, H * Q); ic.drawImage(shotC, 0, 0); ic.globalCompositeOperation = 'source-in'; ic.fillStyle = INK; ic.fillRect(0, 0, W * Q, H * Q); for (let r = w; r > 0; r -= 6) for (let a = 0; a < 48; a++) O.drawImage(inkC, Math.cos(a * Math.PI / 24) * r * Q, Math.sin(a * Math.PI / 24) * r * Q); }
  O.drawImage(shotC, 0, 0);
};

/* ---- letters: trace the font, then make it thick with round edges ---- */
const FS = 520;
const trace = (ch, grow) => {
  const S = 800, c = el(S, S), g = c.getContext('2d', { willReadFrequently: true }); g.font = `800 ${FS}px Baloo`; g.textAlign = 'center'; g.lineJoin = 'round'; g.filter = `blur(${grow ? 3 : 5}px)`;
  g.fillText(ch, 400, 600); if (grow) { g.lineWidth = grow * 2; g.strokeText(ch, 400, 600); }
  const d = g.getImageData(0, 0, S, S).data, N = 3, a = (i, j) => d[(j * N * S + i * N) * 4 + 3] / 255 - .5, next = new Map(), M = Math.floor(S / N) - 1;
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const q = [a(i, j), a(i + 1, j), a(i + 1, j + 1), a(i, j + 1)], P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], ins = [], outs = [];
    for (let e = 0; e < 4; e++) { const u = q[e], v = q[(e + 1) % 4]; if (u > 0 === v > 0) continue; const t = u / (u - v), A = P[e], B = P[(e + 1) % 4], pt = [(A[0] + (B[0] - A[0]) * t) * N, (A[1] + (B[1] - A[1]) * t) * N], k = [A, B].map(z => z.join()).sort().join('|'); (u > 0 ? outs : ins).push([k, pt]); }
    outs.forEach(([k, pt], n) => next.set(k, [ins[n][0], pt]));
  }
  const loops = []; while (next.size) { let k = next.keys().next().value; const L = []; while (next.has(k)) { const [n, pt] = next.get(k); next.delete(k); L.push(pt); k = n; } if (L.length > 12) loops.push(L); }
  const tidy = loops.map(L => { let P = L; for (let s = 0; s < 3; s++) P = P.map((p, i) => { const a = P.at(i - 1), b = P[(i + 1) % P.length]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4]; }); return P.filter((_, i) => i % 2 === 0).map(p => new THREE.Vector2((p[0] - 400) / 100, (600 - p[1]) / 100)); });
  const big = tidy.filter(L => Math.sign(THREE.ShapeUtils.area(L)) === Math.sign(THREE.ShapeUtils.area(tidy.reduce((a, b) => Math.abs(THREE.ShapeUtils.area(a)) > Math.abs(THREE.ShapeUtils.area(b)) ? a : b))));
  return big.map(L => { const s = new THREE.Shape(L); s.holes = tidy.filter(h => !big.includes(h) && THREE.ShapeUtils.isClockWise(h) !== THREE.ShapeUtils.isClockWise(L)).filter(h => inside(h[0], L)).map(h => new THREE.Path(h)); return s; });
};
const inside = (p, L) => { let r = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if (L[i].y > p.y !== L[j].y > p.y && p.x < (L[j].x - L[i].x) * (p.y - L[i].y) / (L[j].y - L[i].y) + L[i].x) r = !r; return r; };
const flatTop = (g, z) => { const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) if (p.getZ(i) > z - .001) n.setXYZ(i, 0, 0, 1); return g; };
const thick = (shapes, depth, b) => flatTop(toCreasedNormals(new THREE.ExtrudeGeometry(shapes, { depth: depth - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 8, curveSegments: 1 }).translate(0, 0, b), .7), depth);
const shade = (geo, a, b, y0, y1) => { const p = geo.attributes.position, c = new Float32Array(p.count * 3), A = new THREE.Color(a), B = new THREE.Color(b), t = new THREE.Color(); for (let i = 0; i < p.count; i++) { t.copy(B).lerp(A, clamp((p.getY(i) - y0) / (y1 - y0))); c.set([t.r, t.g, t.b], i * 3); } geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); return geo; };

/* ---- chalk: lies along x, 0 at the worn writing end; a bit thinner there, with a flat rubbed side ---- */
const chalk = (len, r) => {
  const pts = [[0, 0], [.35, .01], [.55, .07], [.66, .2], [.73, .42], [.76, .8]].map(([a, b]) => [a * r, b * r]); for (let i = 1; i <= 12; i++) pts.push([r * (.76 + .24 * i / 12), .8 * r + (len - .95 * r) * i / 12]); pts.push([r * .95, len - .05 * r], [r * .86, len], [0, len]);
  const fine = pts.flatMap((a, i) => i ? Array.from({ length: 10 }, (_, k) => [pts[i - 1][0] + (a[0] - pts[i - 1][0]) * (k + 1) / 10, pts[i - 1][1] + (a[1] - pts[i - 1][1]) * (k + 1) / 10]) : [a]);
  const g = new THREE.LatheGeometry(fine.map(p => new THREE.Vector2(...p)), 128).rotateZ(-Math.PI / 2), p = g.attributes.position, col = new Float32Array(p.count * 3), n = new THREE.Vector3(-.72, .25, .65).normalize(), at = r * .02;
  for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i), o = v.dot(n) - at; const cut = o > -.012 * r; if (o > 0) { v.addScaledVector(n, -o); p.setXYZ(i, v.x, v.y, v.z); } col.set(cut ? [.62, .57, .48] : [1, .985, .94], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return mesh(toCreasedNormals(g, .5), toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide }));
};

/* ---- the cat ---- */
const FUR = 0xf79a3c, CREAM = 0xfff6e2, STR = '#cf6420', DARK = 0x3a2413, flatInk = () => new THREE.MeshBasicMaterial({ color: DARK });
const paint = (g, w, h) => { const l = g.createLinearGradient(0, -h / 2, 0, h / 2); l.addColorStop(.1, '#ffb250'); l.addColorStop(.9, '#f28d30'); g.fillStyle = l; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = STR; };
const makeHead = () => {
  const geo = new THREE.SphereGeometry(1, 96, 72), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const side = Math.abs(x) ** 6; x *= 1 + .1 * bump(y, -.4, .4) + .2 * side * bump(y, -.5, .16) + .1 * side * bump(y, -.2, .1); y = y > 0 ? y : y * .98; p.setXYZ(i, x * 1.78, y * 1.44, z * 1.38); } geo.computeVertexNormals();
  const map = front(geo, 4.8, 3.2, (g, w, h) => {
    paint(g, w, h); g.lineWidth = 21; g.stroke(new Path2D('M-6-124V-78M-50-114Q-50-96-40-80M38-114Q38-96 28-80')); g.lineWidth = 16; g.stroke(new Path2D('M-186-8Q-160-8-146 0M-190 30Q-164 26-150 28M186-8Q160-8 146 0M190 30Q164 26 150 28'));
    g.fillStyle = '#fff6e2'; g.fill(new Path2D('M-10-4C10-4 24 20 46 34 100 40 116 70 100 104 84 150-104 150-120 104-136 70-120 40-66 34-44 20-30-4-10-4Z'));
    for (const x of [-138, 120]) { const b = g.createRadialGradient(x, 66, 4, x, 66, 27); b.addColorStop(0, 'rgba(255,112,92,.75)'); b.addColorStop(.7, 'rgba(255,112,92,.6)'); b.addColorStop(1, 'rgba(255,112,92,0)'); g.fillStyle = b; g.beginPath(); g.ellipse(x, 66, 27, 19, 0, 0, 7); g.fill(); }
  });
  const skull = mesh(geo, toon(0xffffff, { map })), muz = [mesh(ball(), CREAM, [-.42, -.72, 1.06], [0, 0, 0], [.46, .37, .36]), mesh(ball(), CREAM, [.24, -.72, 1.06], [0, 0, 0], [.46, .37, .36]), mesh(ball(), CREAM, [-.09, -1.0, .96], [0, 0, 0], [.32, .25, .28])];
  const solid = group(skull, muz); solid.updateMatrixWorld(true); const ray = new THREE.Raycaster();
  const on = (x, y, up = 0) => { ray.set(new THREE.Vector3(x, y, 9), new THREE.Vector3(0, 0, -1)); const h = ray.intersectObject(solid, true)[0]; return [x, y, (h ? h.point.z : 0) + up]; };
  const eye = (x) => { const e = new THREE.SphereGeometry(1, 48, 36); const map = front(e, 2, 2, (g) => { g.fillStyle = INK; g.fillRect(-100, -100, 200, 200); g.fillStyle = '#86c04c'; g.fill(new Path2D('M-74 26A78 78 0 0 0 74 26 78 46 0 0 1-74 26Z')); g.fillStyle = '#fff'; g.beginPath(); g.arc(-26, -38, 38, 0, 7); g.arc(36, 22, 16, 0, 7); g.fill(); }); const q = on(x, -.02), m = mesh(e, new THREE.MeshBasicMaterial({ map }), [x, -.02, q[2] - .03], [.02, x * .3, 0], [.35, .43, .15]); m.castShadow = false; return m; };
  const nose = mesh(ball(), toon(0xf2737a), [-.09, -.46, on(-.09, -.46)[2] + .03], [0, 0, 0], [.19, .13, .13]), np = nose.geometry.attributes.position; for (let i = 0; i < np.count; i++) np.setX(i, np.getX(i) * (1 + .35 * np.getY(i))); nose.geometry.computeVertexNormals();
  const line = (P, r) => rod(new THREE.CatmullRomCurve3(P.map(q => new THREE.Vector3(q[0], q[1], 0))).getPoints(14).map(q => on(q.x, q.y, .01)), r, flatInk()).map(m => { m.castShadow = false; return m; });
  const smile = [...line([[-.09, -.6], [-.09, -.72], [-.18, -.86], [-.34, -.9], [-.5, -.8]], .04), ...line([[-.09, -.72], [0, -.86], [.16, -.9], [.32, -.8]], .04)];
  const lip = mesh(ball(), toon(0xe4606a), on(-.09, -.94, -.02), [0, 0, 0], [.15, .1, .06]);
  const tri = (k) => { const s = new THREE.Shape(); s.moveTo(-.52 * k, 0); s.quadraticCurveTo(-.36 * k, .62 * k, -.1 * k, 1.02 * k); s.quadraticCurveTo(.02 * k, 1.16 * k, .13 * k, 1.0 * k); s.quadraticCurveTo(.4 * k, .6 * k, .56 * k, 0); s.lineTo(-.52 * k, 0); return s; };
  const ext = (k, d, b) => toCreasedNormals(new THREE.ExtrudeGeometry(tri(k), { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b * .7, bevelSegments: 8, curveSegments: 20 }), 1.2);
  const ears = [-1, 1].map(s => { const e = group(mesh(ext(1, .08, .16), FUR), mesh(ext(.68, .02, .05), toon(0xffab98), [0, .1, .24])); e.position.set(s * 1.06, .78, -.12); e.rotation.set(0, -s * .12, -s * .3); return e; });
  const wh = [-1, 1].flatMap(s => [[-.62, -.44], [-.9, -.98]].map(([y0, y1]) => mesh(whisker([on(s * 1.4 - .05, y0), [s * 1.86, (y0 + y1) / 2 - .03, .95], [s * 2.18, y1, .75]]), flatInk()))); wh.forEach(m => m.castShadow = false);
  const g = group(solid, [-.94, .7].map(eye), nose, smile, lip, ears, wh); return { g, ears, face: [solid, ...g.children.slice(1, 4 + smile.length + 1)], wh };
};
/* paw: toes point along -x, 1 unit = half its width */
const paw = () => { const a = [mesh(ball(), CREAM, [0, 0, 0], [0, 0, 0], [1.08, .98, .85]), ...[-1, 0, 1].map(i => mesh(ball(.42), CREAM, [-.74 + Math.abs(i) * .1, i * .52, .24]))]; return group(a, [-1, 1].map(i => { const m = mesh(tube([[-1.06, i * .27, .45], [-.98, i * .27, .62], [-.72, i * .28, .8], [-.45, i * .3, .84]], .06), flatInk()); m.castShadow = false; return m; })); };
const whisker = (P) => { const g = tube(P, .04, 32), c = new THREE.CatmullRomCurve3(P.map(q => new THREE.Vector3(...q))), p = g.attributes.position; for (let i = 0; i <= 32; i++) { const m = c.getPointAt(i / 32), k = Math.sin(Math.PI * Math.min(1, .12 + i / 32 * .8)) ** .6; for (let j = 0; j < 19; j++) { const v = new THREE.Vector3().fromBufferAttribute(p, i * 19 + j).sub(m).multiplyScalar(k).add(m); p.setXYZ(i * 19 + j, v.x, v.y, v.z); } } return g; };
const limb = (pts, r) => { const g = group(rod(pts.map(([x, y, z]) => V(x, y, z).toArray()), r / 100, toon(FUR))); scene.add(g); return g; };

document.fonts.load('800 40px Baloo').then(() => {
  if (icon) {
    const h = makeHead(), hd = put(h.g, 512, 432, 0, 1.86, [.04, .03, -.05]);
    const ch = put(chalk(8.1, 1.02), 112, 896, 1.6, 1, [0, .16, .2]);
    const a1 = limb([[380, 640, .6], [335, 730, 2.3], [322, 800, 2.75]], 62), a2 = limb([[640, 640, .6], [688, 680, 1.9], [706, 724, 2.3]], 62);
    const p1 = put(paw(), 318, 822, 2.75, .74, [0, 0, 1.45]), p2 = put(paw(), 712, 738, 2.25, .74, [0, 0, 1.7]);
    layer(13, h.ears); layer(13, ch); layer(13, a1, a2); layer(13, p1, p2); layer(0, a1, a2); layer(0, p1, p2); layer(13, h.face); layer(3, h.wh);
  } else {
    /* the word: a cream base and a coloured letter on top, both leaning so the thick lower side shows */
    const m = el(9, 9).getContext('2d'); m.font = `800 ${FS}px Baloo`; let x = 112; const base = [], top = [];
    for (const [ch, a, b, r, up] of [['W', '#ff9468', '#d64e2a', -4, 0], ['r', '#ffe66e', '#f7a823', 3, 4], ['i', '#bfe865', '#55a838', -2, 8], ['t', '#80e8dc', '#1f9fae', 3, 6], ['e', '#ffb95c', '#f0702a', -3, 0]]) {
      const w = m.measureText(ch).width, at = (o, z) => { const g = group(o); o.rotation.z = -r * Math.PI / 180; put(g, x + w / 2, 408 - up, 0, 1, [-.25, 0, 0]); o.position.z = z; return g; };
      base.push(at(mesh(thick(trace(ch, 27), 1.5, .1), 0xfff3d6), -1.45)); top.push(at(mesh(shade(thick(trace(ch, 0), .5, .17), a, b, .2, 3.2), shiny({ vertexColors: true, color: new THREE.Color(1.04, 1.04, 1.04) })), -.02)); x += w + 2;
    }
    /* the blackboard */
    const rr = (w, h, r, C = THREE.Shape) => { const s = new C(); s.absarc(w - r, h - r, r, 0, Math.PI / 2); s.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI); s.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5); s.absarc(w - r, -h + r, r, Math.PI * 1.5, Math.PI * 2); s.closePath(); return s; };
    const fs = rr(4.42, 2.28, .3); fs.holes = [rr(3.84, 1.7, .12, THREE.Path)];
    const fg = toCreasedNormals(new THREE.ExtrudeGeometry(fs, { depth: .95, bevelEnabled: true, bevelThickness: .17, bevelSize: .15, bevelOffset: -.12, bevelSegments: 8, curveSegments: 14 }), .6);
    const wood = front(fg, 9, 4.8, (g) => {
      const plank = (path, vert) => { g.save(); g.clip(new Path2D(path)); g.fillStyle = '#cf9650'; g.fillRect(-450, -240, 900, 480); for (let i = 0; i < 60; i++) { const q = (vert ? -450 : -240) + i * (vert ? 15 : 8), a = Math.sin(i * 7.3) * 5; g.strokeStyle = i % 3 ? 'rgba(140,84,34,.30)' : 'rgba(245,205,140,.55)'; g.lineWidth = 1.5 + (i * 37 % 3); g.stroke(new Path2D(vert ? `M${q}-240Q${q + a} 0 ${q} 240` : `M-450 ${q}Q0 ${q + a} 450 ${q}`)); } g.restore(); };
      plank('M-450-240H450L355-145H-355ZM-450 240H450L355 145H-355Z', false); plank('M-450-240L-355-145V145L-450 240ZM450-240L355-145V145L450 240Z', true);
      g.strokeStyle = 'rgba(90,50,20,.75)'; g.lineWidth = 5; g.stroke(new Path2D('M-450-236L-380-166M450-236L380-166M-450 236L-380 166M450 236L380 166'));
    });
    const sg = new THREE.BoxGeometry(8.3, 4, .2), slate = front(sg, 8.3, 4, (g) => {
      const l = g.createLinearGradient(0, -180, 0, 180); l.addColorStop(0, '#4b7464'); l.addColorStop(1, '#2f5146'); g.fillStyle = l; g.fillRect(-420, -210, 840, 420);
      g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 24; g.stroke(new Path2D('M-340-104Q-270-134-150-124M-320-64Q-270-84-220-82M70 140Q190 150 310 120'));
      /* chalk writing: soft wobbly edge, small gaps */
      const w = 1580, h = 720, c = el(w, h), k = c.getContext('2d'); k.scale(2, 2); k.translate(395 - 562, 180 - 706); k.lineCap = k.lineJoin = 'round'; k.lineWidth = 45; k.strokeStyle = '#fff'; k.stroke(new Path2D('M308 822L344 592 454 762 562 588 606 818M682 724Q776 730 834 696C828 610 706 604 686 708 670 802 756 850 846 796'));
      const src = k.getImageData(0, 0, w, h), dst = k.createImageData(w, h), rnd = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, no = (a, b) => { const i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j; return (rnd(i, j) * (1 - u) + rnd(i + 1, j) * u) * (1 - v) + (rnd(i, j + 1) * (1 - u) + rnd(i + 1, j + 1) * u) * v; };
      for (let y = 6; y < h - 6; y++) for (let q = 6; q < w - 6; q++) { const X = Math.round(q + (no(q / 7, y / 7) - .5) * 9), Y = Math.round(y + (no(q / 7 + 50, y / 7) - .5) * 9), a = src.data[(Y * w + X) * 4 + 3], n = no(q / 3.2, y / 4.5) * .65 + no(q / 9 + 9, y / 9) * .35, i = (y * w + q) * 4; dst.data[i] = 255; dst.data[i + 1] = 254; dst.data[i + 2] = 247; dst.data[i + 3] = a * clamp((.8 - n) * 9); }
      k.putImageData(dst, 0, 0); g.drawImage(c, -395, -180, 790, 360);
    });
    const board = group(mesh(fg, toon(0xffffff, { map: wood })), mesh(sg, toon(0xffffff, { map: slate }), [0, 0, .48])); put(board, 570, 712, -.85, 1, [-.17, .05, .026]);
    /* the cat, sitting beside it */
    const h = makeHead(); put(h.g, 1258, 660, .55, .97, [.03, -.06, -.07]);
    const bg = new THREE.SphereGeometry(1, 64, 48), bp = bg.attributes.position; for (let i = 0; i < bp.count; i++) { const y = bp.getY(i), k = 1.62 + .2 * bump(y, -.45, .5) - .85 * clamp(y); bp.setXYZ(i, bp.getX(i) * k, (y < -.72 ? -.72 - (-.72 - y) * .45 : y) * 1.75, bp.getZ(i) * 1.15); } bg.computeVertexNormals();
    const bm = front(bg, 4, 4, (g, w, hh) => { paint(g, w, hh); g.fillStyle = '#fff6e2'; g.beginPath(); g.ellipse(-14, -46, 60, 88, 0, 0, 7); g.fill(); g.lineWidth = 17; g.stroke(new Path2D('M176 22Q146 20 130 28M182 62Q152 58 136 66')); });
    const body = put(group(mesh(bg, toon(0xffffff, { map: bm }))), 1258, 846, -.3);
    const tail = limb([[1370, 926, -.7], [1450, 930, -.6], [1520, 900, -.5], [1550, 845, -.5], [1542, 800, -.5], [1546, 770, -.5]], 25);
    const leg = limb([[1290, 850, .55], [1288, 890, .82], [1288, 925, .9]], 37), foot = put(paw(), 1288, 944, 1, .44, [0, 0, Math.PI / 2]);
    const arm = limb([[1160, 750, .3], [1130, 838, .7], [1056, 846, .85], [992, 796, .9]], 38), hand = put(paw(), 968, 776, 1.0, .5, [0, 0, -.45]);
    const ch = put(chalk(1.95, .29), 838, 806, .72, 1, [0, -.05, .24]);
    layer(14, base); top.forEach(t => layer(5, t));
    const L = O.getImageData(0, 0, W * Q, H * Q); O.clearRect(0, 0, W * Q, H * Q); layer(14, board); const keep = el(W * Q, H * Q); keep.getContext('2d').putImageData(L, 0, 0); O.drawImage(keep, 0, 0); /* letters stand in front of the board */
    layer(12, tail); layer(12, body); layer(9, leg); layer(9, foot); layer(0, leg); layer(0, foot); layer(9, ch); layer(11, arm); layer(11, hand); layer(0, arm); layer(0, hand); layer(12, h.ears); layer(12, h.face); layer(2, h.wh);
  }
  document.title = 'ready';
});
