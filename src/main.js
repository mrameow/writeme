/* main.js — Write Me: pick a card from the wooden box, spell it with letter blocks, write it with chalk, win bottle caps. */
import * as THREE from 'three';
import { clamp, lerp, G, Builder, softEdge, canvasTex } from './art.js';
import { buildHouse, basket, WINDOW } from './house.js';
import { makeBlock, redrawFaces, makeTray, makeStrip, makeCard, makeBox, makeSlate, makePack, addBack, slateBack, chalkStyle, ink, BLOCK_H, CARD_H } from './kit.js';
import { makeHand, makeClap } from './hand.js';
import { makeCap } from './caps.js';
import { makePerson } from './people.js';
import { makeParticles } from './effects.js';
import { makeObject } from './objects.js';
import { wordLayout, checkWriting } from './handwriting.js';
import { keepFresh, version } from './update.js'; import { homeButton, screenButton } from './hub.js';
import { LETTERS, TEAMS, CARDS, ALL_WORDS, partOf } from './words.js';
import { ICON } from './icons.js';
import { FACES, COLOURS, COST, LEVEL_NAME, PACKS, newPlayer, mend, openPack } from './players.js';
import * as A from './audio.js';

/* ---------- saved progress ---------- */
const TEST = location.search === '?test'; /* testing never touches a child's progress */
const load = (k, d) => { if (TEST) return d; try { return JSON.parse(localStorage.getItem('writeme3d-' + k)) ?? d; } catch (e) { return d; } };
const save = (k, v) => { if (TEST) return; try { localStorage.setItem('writeme3d-' + k, JSON.stringify(v)); } catch (e) { /* private window: play without saving */ } };
const players = mend(load('players', [])), level = {}; /* card levels: 0 = trace, 1 or more = write alone */
let me = null; /* the pupil who plays now */
const keep = () => { save('players', players); if (me) for (const w of ALL_WORDS) level[w] = me.cards[w] ? me.cards[w].lv : 0; };
if (TEST) { me = newPlayer('frog', 0); me.cards = { mat: { lv: 0, n: 1 }, fish: { lv: 0, n: 0 }, cat: { lv: 1, n: 2 }, sun: { lv: 2, n: 3 }, hut: { lv: 3, n: 0 } }; players.push(me); keep(); }
A.setMusic(load('music', true) !== false);

/* ---------- page ---------- */
const $ = (q, r = document) => r.querySelector(q), ui = $('#ui');
function el(tag, cls = '', html = '', parent = ui) { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; if (parent) parent.append(e); return e; }
function button(cls, icon, text, parent, fn, name = text) { const b = el('button', cls, (icon ? `<i>${ICON[icon]}</i>` : '') + (text ? `<span>${text}</span>` : ''), parent); b.setAttribute('aria-label', name); b.addEventListener('click', (e) => { if (!b.isConnected) return; /* a second fast tap on a button that is already gone */ A.start(); idle = 0; fn(e, b); }); return b; }
let layer = null;
function newLayer(cls) { if (layer) layer.remove(); layer = el('div', 'layer ' + cls); ui.prepend(layer); return layer; }

/* ---------- three.js ---------- */
const canvas = $('#view'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
let dpr = Math.min(devicePixelRatio || 1, 2);
const FOV = 36, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 1, 0.5, 160), house = buildHouse(scene), bits = makeParticles(scene), fist = makeHand();
const rig = new THREE.Group(), kid = makePerson({}); rig.add(kid); scene.add(rig, fist); fist.visible = false;

/* ---------- time: everything runs on the game clock, so nothing fires after a scene is left ---------- */
let now = 0, jobs = [], idle = 0;
const after = (sec, fn) => { const j = { end: now + sec, fn }; jobs.push(j); return j; };
const EASE = { io: t => t * t * (3 - 2 * t), out: t => 1 - (1 - t) ** 3, line: t => t, in: t => t * t, pop: t => t < 1 ? 1 - Math.cos(t * 7.5) * Math.exp(-t * 4.6) : 1 };
const tween = (sec, step, done, ease = 'io') => { const j = { start: now, end: now + sec, sec, step, fn: done, ease: EASE[ease] }; jobs.push(j); step(0); return j; };
const drop = (j) => { jobs = jobs.filter(q => q !== j); };
function runJobs() { for (const j of jobs.slice()) { if (!jobs.includes(j)) continue; if (j.step) j.step(j.ease(clamp((now - j.start) / j.sec))); if (now >= j.end) { drop(j); if (j.fn) j.fn(); } } }

/* ---------- where everything goes. Two plans: a wide screen and a tall one ---------- */
let tall = false, view = 'title', camNow = null, game = null, box = null;
const PLAN = {
  wide: { w: 12.9, h: 8.5, t: [0, 0, 0], card: [-4.75, -1.45, 2.0], hear: [0, 0.84], strip: [1.45, -3.05], pitch: 1.3, tray: [1.45, 0.78], cols: 7, cell: 1.27, block: 1.13, slate: [1.45, 0.15, 9.0, 4.1], spot: [-4.75, 2.8, 2.7], hand: 1.12, rest: [6.75, 2.3], boxAt: [9.4, -4.2] },
  tall: { w: 6.7, h: 12.4, t: [0, 0, 0], card: [-2.15, -3.72, 1.7], hear: [0.88, 0.2], strip: [0, -1.85], pitch: 1.1, tray: [0, 1.95], cols: 6, cell: 1.03, block: 0.93, slate: [0, 1.25, 5.9, 4.3], spot: [1.5, -3.45, 2.2], hand: 0.86, rest: [1.9, 5.5], boxAt: [7.5, -6] },
};
const plan = () => tall ? PLAN.tall : PLAN.wide;
const HOME = { wide: { seat: [2.0, -1.5, 2.7], box: [5.1, -1.9] }, tall: { seat: [-0.3, -1.15, 2.45], box: [2.05, -3.6] } };
const SHOP_X = (WINDOW.x0 + WINDOW.x1) / 2;
/* phones: in the room everything stands around the window, and the first screen keeps its own places */
HOME.room = { seat: [SHOP_X, 0.3, 2.3], box: [SHOP_X + 2.75, -0.05] };
const homeOf = () => tall ? view === 'title' ? HOME.tall : HOME.room : HOME.wide, BOX_S = 0.52;
const VIEWS = {
  title: () => tall ? { t: [0, 0.6, cam.aspect > 0.5 ? -1.85 : -2.3] /* short screens: a little higher, above Play */, a: 0.95, w: 7.4, h: 12.5 } : { t: [0, 1.0, -0.35], a: 1.0, w: 12.4, h: 8.3 },
  room: () => tall ? { t: [SHOP_X, 1.2, -2.1], a: 1.08, w: 8.2, h: 12 } : { t: [0.1, 2.3, -2.2], a: 1.14, w: 13, h: 9.4 },
  shop: () => ({ t: [SHOP_X, tall ? 3.0 : 3.45, WINDOW.z], a: 1.42, w: 4.7, h: 5.9 }),
  box: () => { const [x, z] = homeOf().box, { W, D } = box.userData; return { t: [x, 0.35, z - (tall ? 0.25 : 0.3)], a: 0.5, w: (W + 1.1) * BOX_S, h: (D + (tall ? 3.4 : 2.3)) * BOX_S }; },
  pack: () => tall ? { t: [0, 0, 0], a: 0.002, w: 6.7, h: 11.4, fov: 10 } : { t: [0, 0, 0], a: 0.002, w: 11.8, h: 7.2, fov: 10 },
  play: () => { const p = plan(); return { t: p.t, a: 0.002, w: p.w, h: p.h, fov: 10 }; } /* straight down, with a long lens: every block looks the same size */,
};
function camGoal() { const v = VIEWS[view](); return { t: new THREE.Vector3(...v.t), a: v.a, s: Math.max(v.h / 2, v.w / 2 / cam.aspect), f: v.fov || FOV }; }
function moveCam(dt, snap) {
  const g = camGoal(); if (!camNow || snap) camNow = g; else { const k = 1 - Math.exp(-dt * 3.6); camNow.t.lerp(g.t, k); camNow.a += (g.a - camNow.a) * k; camNow.s += (g.s - camNow.s) * k; camNow.f += (g.f - camNow.f) * k; }
  if (cam.fov !== camNow.f) { cam.fov = camNow.f; cam.updateProjectionMatrix(); } const far = camNow.s / Math.tan(cam.fov * Math.PI / 360);
  cam.position.set(0, Math.cos(camNow.a), Math.sin(camNow.a)).multiplyScalar(far).add(camNow.t); cam.lookAt(camNow.t); cam.updateMatrixWorld();
}
function resize() {
  const w = innerWidth, h = innerHeight, was = tall; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); cam.aspect = w / h; tall = cam.aspect < 1; cam.updateProjectionMatrix();
  if (!box || was !== tall) buildBox(); if (game) arrange(); if (opening) spread(true); placeAll(true); moveCam(0, true); if (view === 'box' && was !== tall) boxScreen(true);
}
const pv = new THREE.Vector3(), v3 = new THREE.Vector3(), project = (x, y, z) => { pv.set(x, y, z).project(cam); return [(pv.x + 1) / 2 * innerWidth, (1 - pv.y) / 2 * innerHeight]; };

/* ---------- the box goes to its place, and the child sits by the blackboard on the first screen ---------- */
function placeAll(snap, dt = 0) {
  const s = homeOf().seat, k = snap ? 1 : 1 - Math.exp(-dt * 5); rig.position.x += (seatX() - rig.position.x) * k; rig.position.y = 0.03; rig.visible = decoS > 0.02 && view !== 'shop'; rig.position.z += (s[1] - rig.position.z) * k; placeDeco(k); kid.scale.setScalar(s[2]); kid.position.y = -0.27 * s[2]; kid.rotation.y = 0.12;
  const b = view === 'play' || view === 'pack' ? plan().boxAt : homeOf().box; box.position.x += (b[0] - box.position.x) * k; box.position.z += (b[1] - box.position.z) * k; moveHand(snap ? 1 : dt);
}
/* ---------- the child's hand is only a guide: it shows how the letters go, then leaves. Two hands clap for a good word ---------- */
const reach = { to: null }, claps = makeClap(); scene.add(claps); claps.visible = false;
function moveHand(dt) {
  const g = game; if (!g || view !== 'play') { fist.visible = false; return; }
  const p = plan(), out = v3.set(p.rest[0] + 1.5, 0.3, p.rest[1] + 5); if (reach.to && !fist.visible) { fist.visible = true; fist.position.copy(out); fist.scale.setScalar(p.hand); }
  if (!fist.visible) return; fist.position.lerp(reach.to || out, 1 - Math.exp(-dt * (reach.to ? 30 : 6))); if (!reach.to && fist.position.distanceTo(out) < 0.4) fist.visible = false;
}
function clapHands() {
  const p = plan(), x = p.slate[0], z = p.slate[1] + p.slate[3] / 2 - 0.1, u = claps.userData; claps.scale.setScalar(p.hand * 1.15); claps.visible = true; u.open(1);
  tween(0.3, (k) => claps.position.set(x, 1.2, z + (1 - k) * 5), null, 'out');
  for (let i = 0; i < 5; i++) after(0.3 + i * 0.24, () => { tween(0.09, (k) => u.open(1 - k), () => { A.fx('clap'); tween(0.13, (k) => u.open(k), null, 'out'); }, 'in'); });
  after(1.6, () => tween(0.35, (k) => claps.position.set(x, 1.2, z + k * 6), () => { claps.visible = false; }, 'in'));
}

/* ---------- things on the floor of the first screen ---------- */
const deco = new THREE.Group(); scene.add(deco); let decoS = 1;
{
  const s = makeSlate(3.3, 2.1, 150), { c, tex } = s.userData, x = c.getContext('2d'); slateBack(x, c.width, c.height); ink(x, 'abc', c.width / 2, 226, 1.45, 11, '#fbf7ea'); tex.needsUpdate = true; s.position.set(-0.15, 0.04, 1.15); s.rotation.x = 0.1; deco.add(s); s.position.y = 0.15; deco.slate = s;
  const k = basket(0.95, 0.85); deco.add(k); deco.basket = k; const inB = new THREE.Group(); deco.add(inB); deco.inside = inB; [['m', -0.35, 0.2, 0.3], ['s', 0.3, 0.25, -0.4], ['o', 0, -0.35, 0.8], ['t', 0.05, 0.1, 1.9]].forEach(([l, X, Z, r], i) => { const b = makeBlock(l); b.scale.setScalar(0.52); b.position.set(X, 0.5 + (i === 3 ? 0.3 : 0), Z); b.rotation.set(0.3 - i * 0.2, r, 0.25 * (i - 1.5)); inB.add(b); });
  deco.loose = [['a', 0.25], ['p', -0.4], ['e', 0.6], ['n', -0.2]].map(([l, r]) => { const b = makeBlock(l); b.scale.setScalar(0.62); b.rotation.y = r; deco.add(b); return b; });
}
/* wide screens: on the first screen the left side is for the logo. In the room the basket stands there, and the child sits in the middle */
const roomy = () => !tall && view !== 'title', seatX = () => roomy() ? 0.25 : homeOf().seat[0];
function placeDeco(k = 1) {
  const go = (o, x, z) => { o.position.x += (x - o.position.x) * k; o.position.z += (z - o.position.z) * k; }, R = roomy(), T = tall && view !== 'title', C = SHOP_X; go(deco.slate, T ? C : tall ? -0.15 : R ? 0.3 : 2.05, T ? 4.3 : tall ? 1.1 : 1.15);
  const B = T ? [C - 2.75, 0.3] : tall ? [-2.2, -2.9] : R ? [-4.5, -1.5] : [0.1, -1.9], P = T ? [[C - 2.95, 4.2], [C - 2.3, 5.3], [C + 2.3, 4.3], [C + 2.9, 5.3]] : tall ? [[-2.55, 0.9], [2.0, 0.2], [2.35, 1.6], [-2.1, 2.5]] : R ? [[-2.55, 0.35], [-2.1, 1.75], [2.75, 0.6], [2.65, 1.9]] : [[-0.35, 0.75], [-0.05, 1.95], [4.3, 0.7], [4.85, 1.75]];
  deco.basket.position.y = 0.03; go(deco.basket, ...B); deco.inside.position.copy(deco.basket.position); deco.loose.forEach((b, i) => { b.position.y = 0.03; go(b, ...P[i]); });
}

/* ---------- pictures for the cards: the 3D thing, seen from the front ---------- */
const pics = {}; let shotR = null;
function picture(w) {
  if (pics[w]) return pics[w];
  if (!shotR) { shotR = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); shotR.setSize(320, 320, false); shotR.sc = new THREE.Scene(); shotR.sc.add(new THREE.HemisphereLight(0xfff8ee, 0xc0a070, 2.1)); const d = new THREE.DirectionalLight(0xfff0d8, 2.0); d.position.set(-3, 6, 7); shotR.sc.add(d); shotR.cam = new THREE.PerspectiveCamera(20, 1, 0.5, 30); }
  const o = makeObject(w); shotR.sc.add(o); const c = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()), s = new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3()); shotR.cam.position.set(c.x, c.y + 0.55, c.z + 3.15 * Math.max(s.x, s.y) + s.z / 2); shotR.cam.lookAt(c); shotR.render(shotR.sc, shotR.cam);
  const k = document.createElement('canvas'); k.width = k.height = 320; k.getContext('2d').drawImage(shotR.domElement, 0, 0); shotR.sc.remove(o); return pics[w] = k;
}
const donePics = () => { if (shotR) { shotR.dispose(); shotR.forceContextLoss(); shotR = null; } };

/* ---------- speech bubble (the child talks) and the pointing hand ---------- */
const bubble = el('div', 'say'), hand = el('div', 'hand', ICON.hand); bubble.setAttribute('role', 'status'); let talking = false, sayEnd = 0;
let speaker = null; function say(text, sec = 4, by = kid) { speaker = by; talking = !!text; sayEnd = now + sec; bubble.classList.toggle('on', talking); if (text) bubble.innerHTML = text; }
let pointAt = null, pointWait = 0; const point = (fn, wait = 3) => { pointAt = fn; pointWait = wait; idle = 0; };
const onEl = (e) => () => { if (!e.isConnected) return null; const r = e.getBoundingClientRect(); return [r.left + r.width * 0.62, r.top + r.height * 0.62]; };
const on3 = (o, dy = 0.4) => () => { o.getWorldPosition(v3); return project(v3.x, v3.y + dy, v3.z + 0.1); };
function headAt() { const p = speaker.userData.head.localToWorld(new THREE.Vector3(0, 0.3, 0)), c = project(p.x, p.y, p.z), k = innerHeight / 2 / Math.tan(cam.fov * Math.PI / 360) / cam.position.distanceTo(p) * speaker.scale.x * 0.42; return [c[0], c[1], k]; }
function overlay() {
  if (talking && now > sayEnd) say(null);
  if (talking) {
    const [hx, hy, r] = headAt(), w = bubble.offsetWidth, h = bubble.offsetHeight; let x, y;
    bubble.classList.toggle('plain', view === 'play');
    if (view === 'play') { /* no child to talk: a plain note in the free place */ const [sx, sz] = plan().spot, up = game.big ? 1.35 : 0, q = project(sx, 0.1, sz - up); x = clamp(q[0] - w / 2, 8, innerWidth - w - 8); y = q[1] - h / 2; }
    else { x = clamp(hx - w / 2, 8, innerWidth - w - 8); y = Math.max(8, hy - r - h - 14); bubble.style.setProperty('--tail', clamp((hx - x) / w * 100, 14, 86) + '%'); }
    bubble.style.transform = `translate(${x | 0}px,${y | 0}px)`;
  }
  for (const [w, at] of pins) { const q = at(); w.style.transform = `translate(${clamp(q[0] - w.offsetWidth / 2, 6, innerWidth - w.offsetWidth - 6) | 0}px,${clamp(q[1], 6, innerHeight - w.offsetHeight - 10) | 0}px)`; } glowTick();
  if (opening) for (const [t, c] of opening.tags) { const p = project(c.position.x, 0.2, c.position.z + c.scale.x * 0.8); t.style.transform = `translate(${clamp(p[0] - t.offsetWidth / 2, 4, innerWidth - t.offsetWidth - 4) | 0}px,${p[1] - t.offsetHeight * 0.35 | 0}px)`; }
  if (game && game.hear.isConnected) { const [cx, cz, s] = plan().card, h = plan().hear, p = project(cx + h[0] * s, 0.1, cz + h[1] * s * CARD_H), b = game.hear.offsetWidth / 2; /* never on the card: under it, or beside it on tall screens */ const edge = project(cx + s / 2, 0.1, cz + s * CARD_H / 2); game.hear.style.transform = `translate(${Math.max(4, p[0] - b, tall ? edge[0] + 8 : 0)}px,${tall ? p[1] - b : Math.max(p[1] - b, edge[1] + 10)}px)`; }
  const p = pointAt && idle > pointWait && !(game && game.hold) ? pointAt() : null; hand.classList.toggle('on', !!p); if (p) { const k = Math.abs(Math.sin(now * 3.4)); hand.style.transform = `translate(${p[0] - hand.offsetWidth * 0.4 + k * 7}px,${p[1] - 6 + k * 12}px) rotate(-14deg)`; }
}

/* ---------- shared ---------- */
function musicButton(parent) { button('btn round small', A.musicOff() ? 'nomusic' : 'music', '', parent, (e, b) => { const on = A.musicOff(); A.setMusic(on); save('music', on); $('i', b).innerHTML = ICON[on ? 'music' : 'nomusic']; }, 'Music'); }
const corner = (L, back, icon = 'home', name = 'Home') => { button('btn round small', icon, '', el('div', 'corner l', '', L), () => { A.fx('tap'); back(); }, name); const r = el('div', 'corner r', '', L); musicButton(r); return r; };
/* ---------- the shop: someone from the village stands outside the window, with three packs on the sill ---------- */
const stall = new THREE.Group(), seller = makePerson({ girl: true, adult: true }), wares = []; scene.add(stall);
{
  const w = WINDOW, b = new Builder(); b.add(G.rbox(w.x1 - w.x0 + 0.5, 0.13, 1.0, 0.04), 0x9a6334, { p: [SHOP_X, w.y0 + 0.13, w.z + 0.35], top: 0xc08a4e }); stall.add(softEdge(b.build({ outline: 0.02 })));
  seller.scale.setScalar(2.5); seller.position.set(SHOP_X, 0.42, w.z - 1.5); /* far enough behind the wall for the flowers and the arms */ stall.add(seller);
  PACKS.forEach((p, i) => { const g = makePack(p.colour); g.scale.setScalar(0.48); g.rotation.x = Math.PI / 2 - 0.12; g.userData.home = new THREE.Vector3(SHOP_X + (i - 1) * 1.28, w.y0 + 0.69, w.z + 0.4); g.position.copy(g.userData.home); stall.add(g); wares.push(g); });
}
/* the three things to tap in the room glow the same */
const glows = [0, 1, 2].map(() => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, (x) => { x.clearRect(0, 0, 128, 128); const g = x.createRadialGradient(64, 64, 8, 64, 64, 64); g.addColorStop(0, 'rgba(255,240,150,1)'); g.addColorStop(0.55, 'rgba(255,226,110,.6)'); g.addColorStop(1, 'rgba(255,220,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false })); m.raycast = () => {}; m.visible = false; scene.add(m); return m; });
const roomThings = () => [[box, 0.5, -0.35, 4.2], [deco.basket, 0.5, -0.5, 3.6], [seller, 2.9, -0.35, 4.4]];
function glowTick() { const on = view === 'room' && layer.classList.contains('hub'); roomThings().forEach(([o, y, z, s], i) => { const g = glows[i]; g.visible = on; if (on) { o.getWorldPosition(g.position); g.position.y += y; g.position.z += z; g.scale.set(s, s * 0.85, 1); g.material.opacity = 0.62 + Math.sin(now * 2.6) * 0.22; } }); }
let pins = []; /* signs that stay on 3D things: [sign, where] */
const pin = (L, html, cls, fn, name, at) => { const w = el('div', 'pin', '', L); const b = button(cls, null, '', w, fn, name); b.innerHTML = html; pins.push([w, at]); return b; };
/* a place in the room that lies under a picture on the screen */
const under = (e, far) => { const r = e.getBoundingClientRect(); return new THREE.Vector3((r.left + r.width * 0.2) / innerWidth * 2 - 1, 1 - (r.top + r.height / 2) / innerHeight * 2, 0.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(far).add(cam.position); };
function counter(L) { const c = el('div', 'caps', `<i>${ICON.cap}</i><b>${me ? me.caps : 0}</b>`, L); c.setAttribute('aria-label', 'Bottle caps'); return c; }
function toss(o) { if (o) { o.removeFromParent(); } }
let shopping = null; const paid = [];
function clean() {
  jobs = []; pins = []; shopping = null; paid.splice(0).forEach(toss); wares.forEach(g => { g.position.copy(g.userData.home); g.rotation.set(Math.PI / 2 - 0.12, 0, 0); g.scale.setScalar(0.48); }); seller.userData.pose('idle'); seller.userData.look('smile'); A.hush(); say(null); point(null); reach.to = null; claps.visible = false; if (opening) { opening.all.forEach(toss); opening = null; } if (game) { game.all.forEach(toss); if (game.slate) game.slate.userData.tex.dispose(); game = null; }
  kid.userData.pose('sit'); kid.userData.look('smile'); decoScale(decoS);
}
function decoScale(k) { decoS = k; for (const o of [deco, rig]) { o.visible = k > 0.02; o.scale.setScalar(Math.max(0.001, k)); } stall.visible = k > 0.02; }
const showDeco = (on) => { const from = decoS; if (from !== +on) tween(0.35, (k) => decoScale(lerp(from, +on, k))); };

/* ---------- the box ---------- */
let lidNow = 0; const cards = [];
function buildBox() { toss(box); cards.length = 0; box = makeBox(...(tall ? [3, 3] : [5, 2])); box.scale.setScalar(BOX_S); const [x, z] = homeOf().box; box.position.set(x, 0.03, z); box.userData.open(lidNow); scene.add(box); placeDeco(); fillBox(); }
let page = 0; const mine = () => me ? ALL_WORDS.filter(w => me.cards[w]).sort((a, b) => a.length - b.length) /* short words first, long words at the back */ : [], pages = () => Math.max(1, Math.ceil(mine().length / box.userData.cells.length));
const cardOf = (w) => { const c = me && me.cards[w] || { lv: 0, n: 0 }; return makeCard(w, picture(w), c.lv, c.n, me && me.cards[w] ? COST[c.lv] || 0 : 0); };
const drop3 = (o) => { o.traverse(q => { if (q.material && q.material.map && q.parent && q.parent.userData.word) { q.material.map.dispose(); q.material.dispose(); } }); toss(o); };
function fillBox() { cards.forEach(drop3); cards.length = 0; page = clamp(page, 0, pages() - 1); const n = box.userData.cells.length; mine().slice(page * n, page * n + n).forEach((w, i) => { const c = cardOf(w); c.position.copy(box.userData.cells[i]); box.add(c); cards.push(c); }); donePics(); }
function openLid(on, done) { const from = lidNow, to = +on; if (from === to) return done && done(); A.fx('lid'); tween(0.55, (k) => { lidNow = lerp(from, to, k); box.userData.open(lidNow); }, done, on ? 'out' : 'io'); }

/* ---------- first screen ---------- */
let lookForNew = () => {};
function title() {
  clean(); view = 'title'; showDeco(true); openLid(false); kid.userData.pose('sitwave'); after(2.4, () => kid.userData.pose('sit'));
  const L = newLayer('title'); el('div', 'logo', '<h1><img src="logo.png" alt="Write Me" draggable="false"></h1>', L);
  const menu = el('div', 'menu', '', L), go = button('btn go', 'play', 'Play', menu, () => { A.fx('yes'); who(); }); button('btn', 'ear', 'Letter sounds', menu, practice);
  const c = el('div', 'corner r', '', L); musicButton(c); screenButton((tap) => button('btn round small', 'full', '', c, tap, 'Full screen'));
  homeButton((tap) => { if (!L.isConnected) return; L.classList.add('homed'); button('btn round small', 'home', '', el('div', 'corner l', '', L), () => { A.fx('tap'); tap(); }, 'All games'); }); /* homed: the logo and Play move right to make room */
  el('div', 'ver', 'v' + version, L); point(onEl(go), 2.5); lookForNew();
}
function practice() {
  clean(); view = 'title'; const L = newLayer('board'); el('h2', '', 'Tap a letter. Listen!', L); const grid = el('div', 'letters', '', L); let turnNo = 0;
  const first = [...LETTERS, ...Object.keys(TEAMS)].map(ch => { const v = 'aeiou'.includes(ch), b = button(`letter ${v ? 'v' : ''} ${ch.length > 1 ? 'team' : ''}`, null, '', grid, () => { const mine = ++turnNo; A.start().then(() => { if (mine !== turnNo || !b.isConnected) return; for (const x of grid.children) x.classList.remove('lit'); b.classList.add('lit', 'heard'); after(Math.max(0.45, A.sound(ch)), () => { if (mine === turnNo) b.classList.remove('lit'); }); }); point(null); }, 'letter ' + ch); b.innerHTML = `<span class="az">${[...ch].map(c => 'aeiou'.includes(c) ? `<u>${c}</u>` : c).join('')}</span>`; return b; })[0];
  corner(L, title); point(onEl(first), 2);
}
/* ---------- who is playing: one animal on one colour for each pupil ---------- */
const faces = {}, faceURL = (w) => faces[w] ||= picture(w).toDataURL();
const face = (p, cls = '') => `<i class="face ${cls}" style="background:${COLOURS[p.colour]}"><img src="${faceURL(p.face)}" alt="" draggable="false"></i>`;
const tile = (html, parent, fn, name, cls = '') => { const b = button('tile ' + cls, null, '', parent, fn, name); b.innerHTML = html; return b; };
function who(remove = false) {
  if (!players.length) return pickFace(); clean(); view = 'title'; openLid(false); const L = newLayer('board pick'); corner(L, remove ? () => who() : title, remove ? 'back' : 'home', remove ? 'Back' : 'Home');
  el('h2', '', remove ? 'Remove who?' : 'Who is playing?', L); const grid = el('div', 'tiles', '', L);
  const tiles = players.map(p => tile(face(p) + (remove ? `<em class="cross">${ICON.no}</em>` : `<span class="mini"><i>${ICON.cap}</i>${p.caps}</span>`), grid, () => { A.fx('tap'); if (remove) return sure(p); choose(p); }, p.face)); donePics();
  if (remove) return; const add = tile(`<i class="face plus">${ICON.plus}</i><span class="mini">New</span>`, grid, () => { A.fx('tap'); pickFace(); }, 'New player'); point(onEl(tiles[0]), 3);
  /* for the teacher: hold the bin for a moment, so a child does not open it by accident */
  const bin = button('btn round small', 'bin', '', $('.corner.r', L), () => {}, 'Hold to remove a player'); let held = null; const tip = el('div', 'tip', 'Hold', bin); bin.addEventListener('pointerdown', () => { tip.classList.add('on'); held = after(1.2, () => { A.fx('tap'); who(true); }); }); for (const n of ['pointerup', 'pointerleave', 'pointercancel']) bin.addEventListener(n, () => { drop(held); after(0.8, () => tip.classList.remove('on')); });
}
function sure(p) {
  clean(); view = 'title'; const L = newLayer('board pick'); el('h2', '', 'Remove this player?', L); el('div', 'one', face(p, 'big'), L); el('p', 'note', 'All cards and caps will be gone.', L); const row = el('div', 'row', '', L);
  button('btn', 'back', 'No', row, () => { A.fx('tap'); who(); }).dataset.back = ''; button('btn', 'bin', 'Yes', row, () => { A.fx('wipe'); players.splice(players.indexOf(p), 1); if (me === p) me = null; keep(); who(); });
}
const taken = (f, c) => players.some(p => p.face === f && p.colour === c), full = (f) => COLOURS.every((_, c) => taken(f, c));
function pickFace() {
  clean(); view = 'title'; openLid(false); const L = newLayer('board pick'); corner(L, players.length ? () => who() : title, players.length ? 'back' : 'home', 'Back'); el('h2', '', 'Pick your animal', L); const grid = el('div', 'tiles', '', L);
  for (const f of FACES) if (!full(f)) tile(face({ face: f, colour: 5 }), grid, () => { A.fx('tap'); pickColour(f); }, f); donePics();
}
function pickColour(f) {
  clean(); view = 'title'; const L = newLayer('board pick'); corner(L, pickFace, 'back', 'Back'); el('h2', '', 'Pick your colour', L); const grid = el('div', 'tiles few', '', L);
  COLOURS.forEach((_, c) => { if (!taken(f, c)) tile(face({ face: f, colour: c }), grid, () => { if (taken(f, c)) return; const p = newPlayer(f, c); players.push(p); A.fx('yes'); choose(p); }, 'colour ' + (c + 1)); });
}
function choose(p) { me = p; page = 0; done.clear(); keep(); hub(); }

/* ---------- the pupil's own screen ---------- */
/* the room is the menu: the box = pick a card, the basket of blocks = mix, the window = buy a pack */
function hub() {
  clean(); view = 'room'; showDeco(true); openLid(false); run = null; const L = newLayer('hub'), c = el('div', 'corner l', '', L); button('btn round small', 'home', '', c, () => { A.fx('tap'); title(); }, 'Home'); tile(face(me), c, () => { A.fx('tap'); who(); }, 'Change player', 'me'); counter(L); musicButton(el('div', 'corner r', '', L)); donePics();
  const go = (fn) => () => { A.fx('tap'); fn(); }, sign = (icon, text, o, y, z, fn) => pin(L, `<i>${ICON[icon]}</i><span>${text}</span>`, 'btn sign', go(fn), text, () => { o.getWorldPosition(v3); return project(v3.x, y, v3.z + z); });
  const b = sign('box', 'My box', box, 0, box.userData.D / 2 * BOX_S + (tall ? 0.1 : 0.75), () => boxScreen()); sign('mix', 'Mix', deco.basket, 0, tall ? 0.95 : 1.55, mixScreen); const k = sign('pack', 'Shop', wares[1], WINDOW.y0 - 0.05, 0.4, shop);
  const rich = me.caps >= PACKS[0].price; if (rich) { seller.userData.pose('wave'); seller.userData.look('happy'); say('Buy a pack!', 4, seller); } else say('Pick a card!', 3); point(onEl(rich ? k : b), 3);
}
function mixScreen() {
  clean(); view = 'room'; const L = newLayer('board pick'); corner(L, hub, 'back', 'Back'); el('h2', '', 'Mix the cards', L); const row = el('div', 'packs mixes', '', L), own = tile(`<i class="art">${ICON.mix}</i><b>My cards</b><small>${mine().length} words</small>`, row, () => { A.fx('yes'); endless('mine'); }, 'My cards', 'pack');
  tile(`<i class="art">${ICON.all}</i><b>All words</b><small>${ALL_WORDS.length} words</small>`, row, () => { A.fx('yes'); endless('all'); }, 'All words', 'pack'); point(onEl(own), 3);
}
let run = null, lastWord = ''; /* run: play without stopping, 'mine' or 'all' */
function another() { const from = (run === 'mine' ? mine() : ALL_WORDS).filter((w, i, a) => a.length < 2 || w !== lastWord); return from[Math.random() * from.length | 0]; }
function endless(kind) { run = kind; play(another()); }

/* ---------- the box ---------- */
function boxScreen(again) {
  clean(); run = null; view = 'box'; showDeco(true); if (again !== true) { const at = mine().indexOf(lastWord); if (at >= 0) page = Math.floor(at / box.userData.cells.length); } fillBox();
  const L = newLayer('boxes'); corner(L, hub, 'back', 'Back'); counter(L); el('h2', '', 'Pick a card', L); el('div', 'count', `${mine().length} / ${ALL_WORDS.length}`, L);
  const turn = (d) => () => { A.fx('card'); page += d; boxScreen(true); }; /* the arrows stay right beside the box (on a phone: just under its front corners) */
  const arrow = (d, icon, name) => { const w = pin(L, `<i>${ICON[icon]}</i>`, 'btn round turn', turn(d), name, () => { const { W, D } = box.userData, q = tall ? project(box.position.x + d * (W / 2 - 0.55) * BOX_S, 0, box.position.z + (D / 2 + 0.3) * BOX_S) : project(box.position.x + d * (W / 2 + 0.3) * BOX_S, 0.5, box.position.z); return tall ? [q[0], q[1] + 10] : [q[0] + d * (w.offsetWidth / 2 + 8), q[1] - w.offsetHeight / 2]; }); return w; };
  if (page > 0) arrow(-1, 'back', 'Cards before'); if (page < pages() - 1) arrow(1, 'next', 'More cards');
  const go = () => point(on3(cards.find(c => !done.has(c.userData.word)) || cards[0], 0), 3); if (again === true && lidNow === 1) go(); else openLid(true, go);
}

/* ---------- card packs ---------- */
function shop() {
  clean(); view = 'shop'; showDeco(true); openLid(false); const L = newLayer('shop'); corner(L, hub, 'back', 'Back'); const o = shopping = { busy: false, count: counter(L), tags: [] }; let first = null;
  PACKS.forEach((p, i) => { const less = p.price - me.caps, b = pin(L, `<span class="price"><i>${ICON.cap}</i>${p.price}</span><small>${p.cards} cards</small>`, 'tile price-tag' + (less > 0 ? ' poor' : ''), () => buy(i), `${p.name} pack, ${p.cards} cards, ${p.price} caps`, () => { const h = wares[i].userData.home; return project(h.x, WINDOW.y0 - 0.02, h.z + 0.62); }); o.tags.push(b); if (less <= 0) first ??= i; });
  seller.userData.look('happy'); seller.userData.pose('wave'); after(1.6, () => seller.userData.pose('idle')); say(first === null ? 'Win more caps!' : 'Which pack?', 60, seller); if (first !== null) point(on3(wares[first], 0.5), 3);
}
/* the caps go to the seller one by one, then the seller gives the pack. It is paid and kept before that, so nothing can be lost */
function buy(i) {
  const o = shopping, p = PACKS[i], g = wares[i]; if (!o || o.busy) return; const had = me.caps;
  if (had < p.price) { A.fx('no'); const n = p.price - had; say(`${n} more cap${n > 1 ? 's' : ''}!`, 60, seller); o.busy = true; tween(0.35, (k) => { g.position.x = g.userData.home.x + Math.sin(k * 19) * 0.07 * (1 - k); }, () => { o.busy = false; }, 'line'); return; }
  const got = openPack(me, p); if (!got) return; o.busy = true; keep(); point(null); say(null); $('.corner.l', layer).remove(); for (const t of o.tags) t.classList.add('gone');
  const gap = Math.max(0.07, Math.min(0.2, 1.9 / p.price)), hands = new THREE.Vector3(SHOP_X, 2.85, WINDOW.z + 0.75); let shown = had; seller.userData.pose('hold');
  tween(0.35, (k) => { g.position.y = g.userData.home.y + Math.sin(k * Math.PI) * 0.25; });
  for (let n = 0; n < p.price; n++) after(0.35 + n * gap, () => { const c = makeCap(n), from = under(o.count, 6); scene.add(c); paid.push(c); $('b', o.count).textContent = --shown; c.position.copy(from); c.scale.setScalar(0.25); tween(0.42, (k) => { c.position.lerpVectors(from, hands, k); c.position.y += Math.sin(k * Math.PI) * 0.5; c.rotation.set(1.35, k * 3, 0); /* always shows its star */ c.scale.setScalar(0.25 + k * 0.1); }, () => { toss(c); if (gap > 0.1 || n % 2 === 0) A.fx('cap'); }, 'line'); });
  after(0.35 + p.price * gap + 0.5, () => { seller.userData.pose('cheer'); say('Thank you!', 3, seller); A.fx('yes'); });
  after(0.35 + p.price * gap + 1.3, () => { const a = g.position.clone(), z = cam.position.clone().lerp(a, 0.35); z.y -= 0.2; A.fx('card'); tween(0.55, (k) => { g.position.lerpVectors(a, z, k); g.position.y += Math.sin(k * Math.PI) * 0.5; g.rotation.z = Math.sin(k * Math.PI) * 0.4; }, () => unpack(p, got), 'io'); });
}
let opening = null; /* { pack, got, cards, tags } */
function spots(n) { const s = tall ? 1.75 : 1.85, dx = tall ? 2.05 : 2.2, rows = tall && n > 3 ? [3, n - 3] : [n], out = []; rows.forEach((m, r) => { for (let i = 0; i < m; i++) out.push([(i - (m - 1) / 2) * dx, (r - (rows.length - 1) / 2) * 3.35 - 0.1]); }); return { s, out }; }
function spread(snap) { const o = opening; if (!o || !snap) return; const { s, out } = spots(o.got.length); o.cards.forEach((c, i) => { c.position.x = out[i][0]; c.position.z = out[i][1]; c.scale.setScalar(s); }); }
function unpack(p, got) {
  clean(); view = 'pack'; showDeco(false); const L = newLayer('play opens'), o = opening = { got, cards: [], tags: [], left: got.length, dock: el('div', 'dock', '', L), pack: makePack(p.colour), all: [] }; const add = (q) => { scene.add(q); o.all.push(q); return q; }; add(o.pack); o.pack.scale.setScalar(1.7); musicButton(el('div', 'corner r', '', L)); o.count = counter(L);
  tween(0.5, (k) => { o.pack.position.set(0, 0.1, (1 - k) * 6); }, () => { o.ready = true; point(on3(o.pack, 0.3), 0.8); }, 'out');
}
function burst() {
  const o = opening; o.ready = false; point(null); A.fx('lid'); tween(0.35, (k) => { o.pack.rotation.y = Math.sin(k * 25) * 0.09; }, () => {
    A.fx('small'); bits.stars(0, 0.8, 0, 40); toss(o.pack); const { s, out } = spots(o.got.length);
    o.got.forEach((q, i) => { const c = addBack(makeCard(q.word, picture(q.word), q.lv, q.kind === 'copy' ? q.n : 0, q.lv < 3 ? COST[q.lv] : 0)); scene.add(c); o.all.push(c); o.cards.push(c); c.scale.setScalar(s); c.rotation.z = Math.PI; c.userData.i = i; after(i * 0.12, () => { A.fx('card'); tween(0.4, (k) => c.position.set(out[i][0] * k, 0.15 + Math.sin(k * Math.PI), out[i][1] * k), () => { c.userData.closed = true; }, 'out'); }); }); donePics(); after(o.got.length * 0.12 + 0.5, () => point(() => { const c = o.cards.find(q => q.userData.closed); return c ? on3(c, 0.1)() : null; }, 1));
  }, 'line');
}
function flip(c) {
  const o = opening, q = o.got[c.userData.i]; c.userData.closed = false; idle = 0; A.hush(); o.turn = c; A.fx('flip'); tween(0.4, (k) => { c.rotation.z = Math.PI * (1 - k); c.position.y = 0.15 + Math.sin(k * Math.PI) * 1.2; }, () => {
    if (opening !== o) return; const good = q.kind === 'new' || q.kind === 'up'; if (good) bits.stars(c.position.x, 0.7, c.position.z, q.kind === 'up' ? 40 : 18); if (o.turn === c) A.fx({ new: 'fresh', up: 'level', copy: 'copy', cap: 'cap' }[q.kind]); c.userData.seen = true;
    const text = q.kind === 'new' ? 'New!' : q.kind === 'up' ? LEVEL_NAME[q.lv] + '!' : q.kind === 'cap' ? `<i>${ICON.cap}</i>+1` : `${q.n} / ${q.of}`, t = el('div', 'tag ' + q.kind, text, layer); o.tags.push([t, c]); if (q.kind === 'cap') $('b', o.count).textContent = me.caps;
    /* the word comes after the sound, and only for the card that was turned last. Tap an open card to hear it again */ after({ new: 0.5, up: 0.68 }[q.kind] || 0.28, () => { if (opening === o && o.turn === c) A.word(q.word); }); if (--o.left) return;
    after(1.2, () => { const more = me.caps >= PACKS[0].price; if (more) button('btn', 'pack', 'Packs', o.dock, () => { A.fx('tap'); shop(); }).dataset.back = ''; const b = button('btn go', 'box', 'My box', o.dock, () => { A.fx('tap'); page = 0; boxScreen(); }); if (!more) b.dataset.back = ''; point(onEl(b), 2.5); });
  });
}

/* ---------- one card ---------- */
const done = new Set(), homeCell = (i, p) => { const n = 26, rows = Math.ceil(n / p.cols), r = Math.floor(i / p.cols), inRow = r === rows - 1 ? n - r * p.cols : p.cols; return [((i % p.cols) - (inRow - 1) / 2) * p.cell, (r - (rows - 1) / 2) * p.cell]; };
function play(word, card) {
  const from = card; if (from) scene.attach(from); clean(); view = 'play'; showDeco(false); if (lidNow) openLid(false);
  lastWord = word; const p = plan(), all = [], add = (o) => { scene.add(o); all.push(o); return o; }, own = partOf(word);
  const g = game = { word, own, parts: CARDS[word], phase: 'in', all, add, slots: Array(word.length).fill(null), miss: 0, flying: null, hold: null, strokes: [], fails: 0, mode: level[word] ? 'free' : 'trace' };
  const U = newLayer('play'); corner(U, () => run ? hub() : boxScreen(), run ? 'back' : 'box', run ? 'Back' : 'My box'); g.count = counter(U); g.dock = el('div', 'dock', '', U);
  g.hear = button('btn round small hear', 'speak', '', U, () => { if (['spell', 'write', 'end'].includes(g.phase)) { hop(g.card, 0.25); A.word(word); } }, 'Hear the word');
  g.card = add(from || cardOf(word)); donePics(); g.strip = add(makeStrip(word.length, p.pitch)); g.tray = add(new THREE.Group()); g.blocks = {}; for (const ch of LETTERS) { const b = makeBlock(ch); g.blocks[ch] = b; g.tray.add(b); }
  const a = { p: g.card.position.clone(), s: g.card.scale.x, y: g.card.rotation.y }; arrange(); const b = { p: g.card.position.clone(), s: g.card.scale.x };
  g.strip.scale.setScalar(0.001); g.tray.scale.setScalar(0.001); g.hear.style.visibility = 'hidden'; if (!from) { a.p.set(b.p.x, 5, b.p.z); a.s = b.s; } A.fx('open');
  tween(0.8, (k) => { g.card.position.lerpVectors(a.p, b.p, k); g.card.position.y += Math.sin(k * Math.PI) * 2.2; g.card.scale.setScalar(lerp(a.s, b.s, k)); g.card.rotation.z = Math.sin(k * Math.PI) * 0.25; }, () => {
    g.hear.style.visibility = ''; const d = A.word(word); hop(g.card, 0.3);
    tween(0.45, (k) => { g.strip.scale.setScalar(Math.max(0.001, k)); g.tray.scale.setScalar(Math.max(0.001, k)); }, null, 'pop'); after(0.45, () => { g.phase = 'spell'; hint(5); }); after(d + 0.2, () => { if (g.phase === 'spell') say('Spell it!', 3); });
  });
}
/* puts everything in its place for this screen shape. Called again when a phone is turned */
function arrange() {
  const g = game, p = plan(); g.card.position.set(p.card[0], 0.08, p.card[1]); g.card.scale.setScalar(p.card[2]); g.card.rotation.set(0, 0, 0);
  if (g.shape !== tall) {
    if (g.shape !== undefined) { const s = g.strip.scale.x; toss(g.strip); g.strip = g.add(makeStrip(g.word.length, p.pitch)); g.strip.scale.setScalar(s); if (g.frame) g.frame.removeFromParent(); }
    const rows = Math.ceil(26 / p.cols); g.frame = makeTray(p.cols * p.cell + 0.12, rows * p.cell + 0.12); g.tray.add(g.frame); LETTERS.forEach((ch, i) => { const [x, z] = homeCell(i, p), b = g.blocks[ch]; b.position.set(x, 0.1, z); b.scale.setScalar(p.block); });
    if (g.slate) { const old = g.L, s = g.slate; newSlate(); g.strokes = g.strokes.map(q => Object.assign(q.map(([x, y]) => [g.L.x + (x - old.x) * g.L.fs / old.fs, g.L.base + (y - old.base) * g.L.fs / old.fs]), { col: q.col })); s.userData.tex.dispose(); toss(s); drop(g.demo); g.demo = null; g.hold = null; paint(); }
    g.shape = tall;
  }
  g.strip.position.set(p.strip[0], 0.03, p.strip[1]); g.tray.position.set(p.tray[0], 0.03, p.tray[1]); g.slots.forEach((b, i) => { if (b) { b.position.copy(slotAt(i)); b.scale.setScalar(p.block); } });
}
/* a finished team stands close together */
function slotAt(i) { const g = game, p = plan(), own = g.own[i], mates = g.own.map((o, k) => o === own ? k : -1).filter(k => k >= 0), mid = (mates[0] + mates.at(-1)) / 2, full = mates.length > 1 && mates.every(k => g.slots[k]) && g.joined && g.joined.has(own); return new THREE.Vector3(p.strip[0] + (lerp(i, mid, full ? 0.13 : 0) - (g.word.length - 1) / 2) * p.pitch, 0.19, p.strip[1]); }
/* from straight above a jump shows as a block that grows for a moment, with its shadow sliding away */
const restSize = (o) => o === game.card ? plan().card[2] : plan().block;
function hop(o, h = 0.5, sec = 0.42) { const y = o.userData.rest ?? (o.userData.rest = o.position.y), g = game; tween(sec, (k) => { if (g !== game) return; const q = Math.sin(k * Math.PI); o.position.y = y + q * h; o.scale.setScalar(restSize(o) * (1 + q * h * 0.28)); }, () => { o.position.y = y; }, 'line'); }

/* ---------- 1. spell it ---------- */
const nextFree = (g) => g.slots.findIndex(s => !s);
function hint(wait) { const g = game; point(() => { const i = nextFree(g); return g.phase === 'spell' && i >= 0 ? on3(g.blocks[g.word[i]], 0.5)() : null; }, wait); }
/* Blocks are solid: the real one leaves its place empty, it stays exactly under the finger, it leans when it is swung,
   it is pulled into a hole, and it lands with a knock. */
function lift(ch) { const g = game, c = makeBlock(ch), b = g.blocks[ch]; b.getWorldPosition(c.position); c.scale.setScalar(plan().block); b.visible = false; g.add(c); A.fx('pick'); return c; }
function refill(ch) { const b = game.blocks[ch], s = plan().block; b.visible = true; tween(0.22, (k) => b.scale.setScalar(Math.max(0.001, s * k)), () => b.scale.setScalar(plan().block), 'out'); }
function fly(o, to, sec, arc, fn) { const a = o.position.clone(), s = o.scale.x, rx = o.rotation.x, rz = o.rotation.z; tween(sec, (k) => { const q = Math.sin(k * Math.PI) * arc, e = plan().block; o.position.lerpVectors(a, to, k); o.position.y += q; o.scale.setScalar(lerp(s, e, k)); o.rotation.x = rx * (1 - k); o.rotation.z = rz * (1 - k); }, fn, arc ? 'line' : 'in'); }
function land(o) { A.fx('block'); const s = plan().block; tween(0.2, (k) => { const q = Math.sin(k * Math.PI * 2) * (1 - k); o.scale.set(s * (1 + 0.1 * q), s * (1 - 0.3 * q), s * (1 + 0.1 * q)); }, () => o.scale.setScalar(plan().block), 'line'); }
/* the others feel the knock */
function knock(i) { const g = game; g.slots.forEach((b, k) => { if (!b || k === i || !b.userData.down) return; const d = Math.sign(k - i) * 0.07 / Math.abs(k - i); tween(0.16, (t) => { b.position.x = slotAt(k).x + Math.sin(t * Math.PI) * d; }, () => { b.position.x = slotAt(k).x; }, 'line'); }); }
function goHome(ch, copy, fn) { const g = game; fly(copy, g.blocks[ch].getWorldPosition(new THREE.Vector3()), 0.24, 0.5, () => { toss(copy); g.blocks[ch].visible = true; land(g.blocks[ch]); if (fn) fn(); }); }
const over = (h = game.hold) => { const g = game, p = h.at; let best = -1, d = plan().pitch * 0.8; g.slots.forEach((s, i) => { if (s) return; const q = slotAt(i), e = Math.hypot(q.x - p.x, q.z - p.z); if (e < d) { d = e; best = i; } }); return best; };
/* every frame while a block is held. Each empty hole pulls softly, more in its middle and nothing half way to the next one,
   so the block slides from place to place with a small notch at each, and never jumps */
function holdBlock(dt) {
  const g = game, h = g && g.hold; if (!h || !h.copy) return; const o = h.copy, P = plan().pitch, f = 1 - Math.exp(-dt * 24); h.up += (1 - h.up) * f;
  let hole = null, d = P * 0.5, on = -1; if (h.moved) g.slots.forEach((b, i) => { if (b) return; const q = slotAt(i), e = Math.hypot(q.x - h.at.x, q.z - h.at.z); if (e < d) { d = e; hole = q; on = e < P * 0.36 ? i : -1; } });
  if (on !== h.on) { h.on = on; if (on >= 0) { A.fx('tick'); } } const w = hole ? 0.76 * (1 - (d / (P * 0.5)) ** 2) ** 2 : 0, x = lerp(h.at.x, hole ? hole.x : 0, w), z = lerp(h.at.z, hole ? hole.z : 0, w), ox = o.position.x, oz = o.position.z, go = 1 - Math.exp(-dt * 30);
  h.dip += (w - h.dip) * f; o.position.set(lerp(ox, x, go), 0.19 + 0.7 * h.up * (1 - 0.6 * h.dip), lerp(oz, z, go));
  /* it leans and floats while it moves. When the finger stops it slows down: it sinks and levels out softly in under a second, without swinging */
  const vx = (o.position.x - ox) / dt, vz = (o.position.z - oz) / dt, free = 1 - 0.75 * h.dip, ease = (from, to) => from + (to - from) * (1 - Math.exp(-dt * (Math.abs(to) > Math.abs(from) || to * from < 0 ? 16 : 4.5))), go2 = Math.min(1, Math.hypot(vx, vz) / 5) * free; h.air = ease(h.air, go2);
  o.rotation.z = ease(o.rotation.z, clamp(-vx * 0.055, -0.55, 0.55) * free); o.rotation.x = ease(o.rotation.x, clamp(vz * 0.055, -0.55, 0.55) * free); o.position.y += 0.9 * h.air; o.scale.setScalar(plan().block); /* always one size: only the shadow shows that it floats */
}
/* a block that is already in its place can be picked up again */
function liftPlaced(i) { const g = game, c = g.slots[i]; g.slots[i] = null; c.userData.down = false; A.fx('pick'); g.own.forEach((o, k) => { const b = g.slots[k]; if (o !== g.own[i] || !b || !b.userData.down) return; const x = b.position.x; tween(0.14, (q) => { if (g.slots[k] === b) b.position.x = lerp(x, slotAt(k).x, q); }); }); return c; }
function putBlock(ch, i, copy, dropped, from = -1) {
  const g = game, good = g.word[i] === ch, sec = dropped ? 0.09 : 0.24, arc = dropped ? 0 : 0.8; idle = 0;
  if (!good) {
    if (g.flying) return goHome(ch, copy); g.flying = copy; g.miss++;
    return fly(copy, slotAt(i), sec, arc, () => { land(copy); knock(i); after(0.16, () => { A.fx('no'); const x = copy.position.x; tween(0.3, (k) => { copy.position.x = x + Math.sin(k * 19) * 0.12 * (1 - k); }, () => goHome(ch, copy, () => { g.flying = null; if (g.miss >= 2 && g.phase === 'spell') { say('Look at the card!', 2.5); hint(0.4); } }), 'line'); }); });
  }
  g.slots[i] = copy; g.miss = 0; const last = nextFree(g) < 0; if (last) { g.phase = 'join'; point(null); } else hint(6); if (from < 0) after(0.12, () => refill(ch));
  fly(copy, slotAt(i), sec, arc, () => {
    const z0 = plan().strip[1]; tween(0.14, (k) => { g.strip.position.z = z0 + Math.sin(k * Math.PI) * 0.06; }, () => { g.strip.position.z = plan().strip[1]; }, 'line'); copy.position.copy(slotAt(i)); copy.userData.down = true; land(copy); knock(i); const o = g.own[i], mates = g.own.map((q, k) => q === o ? k : -1).filter(k => k >= 0); let wait = 0.24;
    if (mates.length > 1 && mates.every(k => g.slots[k])) { (g.joined ||= new Set()).add(o); wait = 0.55; mates.forEach(k => { const b = g.slots[k]; b.userData.down = false; after(0.18, () => { const x = b.position.x, to = slotAt(k).x; tween(0.14, (q) => { b.position.x = lerp(x, to, q); }, () => { b.userData.down = true; if (k === mates[0]) A.fx('tick'); }, 'in'); }); }); }
    if (mates.every(k => g.slots[k])) after(wait, () => { if (g.phase === 'spell' || last) A.sound(g.parts[o]); });
    if (last) after(wait + 1.0, readIt);
  });
}
function readIt() {
  const g = game, { steps, total } = A.blend(g.parts); for (const s of steps) after(s.at, () => g.own.forEach((o, k) => { if (o === s.i) { g.slots[k].userData.rest = 0.19; hop(g.slots[k], 0.45, 0.32); } }));
  after(total + 0.05, () => { const d = A.word(g.word); say(`${g.word}!`, d + 0.8); hop(g.card, 0.3); g.slots.forEach((b, i) => after(i * 0.05, () => hop(b, 0.5))); after(d + 0.7, toWrite); });
}

/* ---------- 2. write it ---------- */
const TEAM_COL = ['#ffcf4d', '#8fe0ff'], PLAIN = '#dfe8e2'; /* a letter team has its own colour, the other letters are white */
function newSlate() { const g = game, [x, z, w, d] = plan().slate; g.slate = g.add(makeSlate(w, d, 135)); g.slate.position.set(x, 0.03, z); const { c } = g.slate.userData; g.L = wordLayout(g.word, c.width, c.height); g.back = document.createElement('canvas'); g.back.width = c.width; g.back.height = c.height; const q = g.back.getContext('2d'); slateBack(q, c.width, c.height); q.lineWidth = 3; for (const [y, a, dash] of [[g.L.top, 0.3, [16, 14]], [g.L.mid, 0.4, [16, 14]], [g.L.base, 0.8, []], [g.L.low, 0.22, [16, 14]]]) { q.strokeStyle = `rgba(232,240,232,${a})`; q.setLineDash(dash); q.beginPath(); q.moveTo(24, y); q.lineTo(c.width - 24, y); q.stroke(); } q.setLineDash([]); }
function colourOf(g, letter) { const part = g.own[letter]; if (g.parts[part].length < 2) return PLAIN; return TEAM_COL[g.parts.slice(0, part).filter(q => q.length > 1).length % 2]; }
const trace = (x, s) => { x.beginPath(); x.moveTo(...s[0]); if (s.length < 3) x.lineTo(s[0][0] + 0.1, s[0][1]); for (const q of s) x.lineTo(...q); x.stroke(); };
function paint() {
  const g = game, { c, tex } = g.slate.userData, x = c.getContext('2d'), L = g.L; x.drawImage(g.back, 0, 0); x.lineCap = x.lineJoin = 'round';
  if (g.mode === 'trace' || g.showHelp) {
    L.strokes.forEach((s, i) => { x.strokeStyle = colourOf(g, L.owner[i]); x.globalAlpha = colourOf(g, L.owner[i]) === PLAIN ? 0.34 : 0.55; x.lineWidth = L.pen * 1.25; trace(x, s); }); x.globalAlpha = 1;
    /* a green dot shows where each letter starts */ L.strokes.forEach((s, i) => { if (L.owner[i] === L.owner[i - 1]) return; x.fillStyle = '#7fe06a'; x.beginPath(); x.arc(s[0][0], s[0][1], L.pen * 0.42, 0, 7); x.fill(); });
  }
  for (const s of g.strokes) chalkLine(x, s, s.col); tex.needsUpdate = true;
}
/* in a team's place the chalk has the team's colour */
function chalkCol(p) { const g = game; if (g.mode !== 'trace') return undefined; const d = g.L.letters.map(([a, b]) => Math.max(a - p[0], p[0] - b, 0)), c = colourOf(g, d.indexOf(Math.min(...d))); return c === PLAIN ? undefined : c; }
function chalkLine(x, s, col) { x.lineCap = x.lineJoin = 'round'; x.strokeStyle = chalkStyle(x, col); x.lineWidth = game.L.pen; trace(x, s); }
function toWrite() {
  const g = game; g.phase = 'swap'; A.fx('wipe'); newSlate(); paint(); g.slate.scale.setScalar(0.001);
  tween(0.35, (k) => { g.tray.scale.setScalar(Math.max(0.001, 1 - k)); }, () => { g.tray.visible = false; tween(0.45, (k) => g.slate.scale.setScalar(Math.max(0.001, k)), null, 'pop'); after(0.4, () => { g.phase = 'write'; dockWrite(); say(g.mode === 'trace' ? 'Now write it!' : 'Write it alone!', 3.5); if (g.mode === 'trace') demo(); }); });
}
function dockWrite() { const g = game; g.dock.innerHTML = ''; button('btn', 'wipe', 'Clean', g.dock, () => { if (g.phase !== 'write') return; A.fx('wipe'); stopDemo(); g.strokes = []; g.ready = false; paint(); }); if (g.mode === 'free') g.help = button('btn', 'help', 'Help', g.dock, help); g.ok = button('btn go calm', 'ok', 'Done', g.dock, () => check()); }
/* silver cards and higher: the first Help shows how the word goes, then the letters fade away again. The second Help leaves faded letters to trace */
function help() {
  const g = game; if (g.phase !== 'write' || g.hold) return; A.fx('tap'); point(null); stopDemo(); g.strokes = []; g.helps = (g.helps || 0) + 1;
  if (g.helps > 1) { g.mode = 'trace'; g.help.remove(); say('Trace it!', 3); } else { g.showHelp = true; say('Look!', 3); } paint(); A.word(g.word); demo();
}
const slateXY = ([px, py]) => { const g = game, u = g.slate.userData, k = u.w / u.c.width; return [g.slate.position.x - u.w / 2 + px * k, 0.16, g.slate.position.z - u.d / 2 + py * k]; };
/* the chalk writes the letters once by itself */
function demo(only = null) {
  const g = game, L = g.L, list = L.strokes.map((s, i) => [s, L.owner[i]]).filter(q => !only || only.includes(q[1])); let i = 0; stopDemo(); const { c, tex } = g.slate.userData, x = c.getContext('2d');
  const one = () => { if (i >= list.length) { g.demo = after(0.5, () => { stopDemo(); point(() => g.phase === 'write' && !g.strokes.length ? project(...slateXY(L.strokes[0][0])) : null, 2.5); }); return; } const [s] = list[i++]; let last = 0; g.demo = tween(Math.max(0.12, s.length / 75), (k) => { const n = Math.round(k * (s.length - 1)); if (n >= last) { chalkLine(x, s.slice(Math.max(0, last - 1), n + 1), '#9fe88a'); tex.needsUpdate = true; last = n; } chalkAt(s[n]); }, () => { g.demo = after(0.12, one); }, 'line'); };
  g.demo = after(0.35, one);
}
function stopDemo() { const g = game; if (!g.demo) return; drop(g.demo); g.demo = null; g.showHelp = false; reach.to = null; paint(); }
function chalkAt(p) { const [x, y, z] = slateXY(p); reach.to = new THREE.Vector3(x, y, z); }
function check() {
  const g = game; if (g.phase !== 'write' || g.hold) return; stopDemo(); const { c } = g.slate.userData;
  const r = checkWriting({ word: g.word, mode: g.mode, strokes: g.strokes.map(pts => ({ pts })), W: c.width, H: c.height }); g.last = r; if (r.ok) return win();
  A.fx('no'); g.fails++; if (r.reason === 'empty') { say('Write here!', 2.5); if (g.mode === 'trace') demo(); else point(() => project(...slateXY([c.width * 0.3, g.L.mid])), 0.2); return; }
  /* take away only the letters that need another try, and show how they go. After two tries alone, the faded letters come back */
  const L = g.L; let bad = r.letterScores.map((v, i) => v < 0.5 ? i : -1).filter(i => i >= 0); if (!bad.length || r.reason === 'shape' || g.mode === 'free') bad = [...g.word].map((_, i) => i);
  if (g.mode === 'free' && g.fails >= 2) { g.mode = 'trace'; if (g.help) g.help.remove(); }
  const near = (s) => { const m = s.reduce((t, q) => t + q[0], 0) / s.length; return L.letters.map(([a, b]) => Math.abs((a + b) / 2 - m)).reduce((best, d, i, all) => d < all[best] ? i : best, 0); };
  const keep = bad.length === g.word.length ? [] : g.strokes.filter(s => !bad.includes(near(s))); g.strokes = keep; g.ready = false; say(bad.length === g.word.length ? 'Try again!' : `Try <b>${bad.map(i => g.word[i]).join(' ')}</b> again!`, 3.5); paint(); if (g.mode === 'trace') demo(bad); g.ok.classList.add('calm');
}

/* ---------- 3. the picture comes alive, and bottle caps ---------- */
function win() {
  const g = game, p = plan(); g.phase = 'win'; say(null); point(null); reach.to = null; g.dock.innerHTML = ''; done.add(g.word); me.caps += g.word.length; keep(); A.fx('win'); clapHands(); 
  const o = g.add(makeObject(g.word)); let [x, z, S] = p.spot; o.rotation.x = -1.35; g.big = o; o.scale.setScalar(1); const bb = new THREE.Box3().setFromObject(o), size = bb.getSize(new THREE.Vector3()), mid = bb.getCenter(new THREE.Vector3()); S = Math.min(S, 2.6 / size.x, (tall ? 1.9 : 2.3) / size.z); tween(0.8, (k) => { o.scale.setScalar(Math.max(0.001, S * k)); o.position.set(x - mid.x * S, 0.3 + k * 0.6, z - mid.z * S); }, null, 'pop'); bits.stars(x, 1.5, z, 46);
  after(2.0, () => { const d = A.word(g.word); if (tall) say(`${g.word}!`, d + 1.5); /* wide screens have no free place for it */ after(d + 0.25, () => giveCaps(g)); });
}
function giveCaps(g) {
  let shown = me.caps - g.word.length; [...g.word].forEach((_, i) => after(i * 0.32, () => {
    const c = g.add(makeCap(i)), a = slotAt(i); c.scale.setScalar(0.9); A.fx('cap'); tween(0.4, (k) => c.position.set(a.x, 0.9 + k * 1.6, a.z + 0.2), () => {
      const from = c.position.clone(), r = g.count.getBoundingClientRect(), to = new THREE.Vector3((r.left + r.width * 0.2) / innerWidth * 2 - 1, 1 - (r.top + r.height / 2) / innerHeight * 2, 0.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(cam.position.distanceTo(from)).add(cam.position);
      tween(0.45, (k) => { c.position.lerpVectors(from, to, k); c.rotation.x = k * 5; c.scale.setScalar(lerp(0.9, 0.45, k)); }, () => { toss(c); $('b', g.count).textContent = ++shown; g.count.classList.remove('hit'); void g.count.offsetWidth; g.count.classList.add('hit'); A.fx('star'); });
    }, 'out'); }));
  after(g.word.length * 0.32 + 1.1, () => { g.phase = 'end'; const again = () => button('btn', 'again', 'Again', g.dock, () => { A.fx('tap'); play(g.word); });
    if (run) { /* goes on by itself, but leaves time to tap Again */ const on = () => play(another()); again(); button('btn go', 'next', 'Next', g.dock, () => { A.fx('tap'); on(); }); after(4, on); return; }
    button('btn', 'box', 'My box', g.dock, () => { A.fx('tap'); boxScreen(); }); again(); const b = button('btn go', 'next', 'Next', g.dock, () => { A.fx('tap'); const own = mine(), i = own.indexOf(g.word); play(own[(i + 1) % own.length]); }); point(onEl(b), 2.5); });
}

/* ---------- touch ---------- */
const ray = new THREE.Raycaster(), m2 = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hitP = new THREE.Vector3();
const aim = (e) => { m2.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(m2, cam); }, floorAt = (y) => { ground.constant = -y; return ray.ray.intersectPlane(ground, hitP); };
const owner = (o, list) => { while (o && !list.includes(o)) o = o.parent; return o; };
const onSlate = (e) => { aim(e); const g = game, u = g.slate.userData, p = floorAt(0.142), k = u.c.width / u.w; return [(p.x - g.slate.position.x + u.w / 2) * k, (p.z - g.slate.position.z + u.d / 2) * k]; };
canvas.addEventListener('pointerdown', (e) => {
  A.start(); idle = 0; aim(e);
  if (view === 'title' && layer.classList.contains('title')) { const h = ray.intersectObject(box, true)[0]; if (h) { A.fx('yes'); who(); } return; }
  if (view === 'room' && layer.classList.contains('hub')) { const hit = (...o) => ray.intersectObjects(o, true)[0]; if (hit(box)) { A.fx('tap'); boxScreen(); } else if (hit(deco.basket, deco.inside)) { A.fx('tap'); mixScreen(); } else if (hit(stall)) { A.fx('tap'); shop(); } else if (hit(kid)) { A.fx('tick'); kid.userData.pose('sitwave'); say('Hello!', 2); after(1.6, () => kid.userData.pose('sit')); } return; }
  if (view === 'shop' && shopping) { const h = ray.intersectObjects(wares, true)[0], g = h && owner(h.object, wares); if (g) buy(wares.indexOf(g)); return; }
  if (view === 'box') { const h = ray.intersectObjects(cards, true)[0], c = h && owner(h.object, cards); if (c) play(c.userData.word, c); return; }
  if (view === 'pack' && opening) { const o = opening; if (o.ready && ray.intersectObject(o.pack, true)[0]) return burst(); const shut = o.cards.filter(c => c.userData.closed), h = ray.intersectObjects(shut, true)[0], c = h && owner(h.object, shut); if (c) return flip(c); const seen = o.cards.filter(q => q.userData.seen), s = ray.intersectObjects(seen, true)[0], d = s && owner(s.object, seen); if (d) { o.turn = d; A.word(d.userData.word); } return; }
  const g = game; if (!g || g.hold) return;
  if (['spell', 'write', 'end'].includes(g.phase) && ray.intersectObject(g.card, true)[0]) { hop(g.card, 0.25); A.word(g.word); return; }
  /* while writing: tap a block to hear its sound. A team (sh, air) has one sound, so all its blocks hop together */
  if (g.phase === 'write' || g.phase === 'end') { const h = ray.intersectObjects(g.slots, true)[0], b = h && owner(h.object, g.slots); if (b) { const part = g.own[g.slots.indexOf(b)]; g.heard = g.parts[part]; A.sound(g.heard); g.slots.forEach((q, i) => { if (g.own[i] === part) hop(q, 0.25); }); return; } }
  if (g.phase === 'spell') { const placed = g.slots.filter(b => b && b.userData.down), list = [...Object.values(g.blocks), ...placed], h = ray.intersectObjects(list, true)[0], b = h && owner(h.object, list); if (b) { const from = placed.includes(b) ? g.slots.indexOf(b) : -1, copy = from >= 0 ? liftPlaced(from) : lift(b.userData.ch), f = floorAt(0.9), at = copy.position.clone(); g.hold = { id: e.pointerId, ch: b.userData.ch, x: e.clientX, y: e.clientY, copy, at, off: at.clone().sub(f), up: 0, dip: 0, air: 0, on: -1, moved: false, from }; try { canvas.setPointerCapture(e.pointerId); } catch (q) { /* a test tap */ } } }
  else if (g.phase === 'write') { const u = g.slate.userData, p = onSlate(e); if (p[0] < -20 || p[1] < -20 || p[0] > u.c.width + 20 || p[1] > u.c.height + 20) return; stopDemo(); point(null); g.hold = { id: e.pointerId, line: [p] }; g.hold.line.col = chalkCol(p); g.strokes.push(g.hold.line); chalkLine(u.c.getContext('2d'), [p], g.hold.line.col); u.tex.needsUpdate = true; try { canvas.setPointerCapture(e.pointerId); } catch (q) { /* a test tap */ } }
});
canvas.addEventListener('pointermove', (e) => {
  const g = game, h = g && g.hold; if (!h || h.id !== e.pointerId) return; idle = 0;
  if (h.line) { const u = g.slate.userData, x = u.c.getContext('2d'); let q = e.getCoalescedEvents ? e.getCoalescedEvents() : []; if (!q.length) q = [e]; const from = h.line.length; for (const c of q) { const p = onSlate(c), l = h.line.at(-1); p[0] = clamp(p[0], 0, u.c.width); p[1] = clamp(p[1], 0, u.c.height); if (Math.hypot(p[0] - l[0], p[1] - l[1]) > 2.5) h.line.push(p); } if (h.line.length > from) { chalkLine(x, h.line.slice(from - 1), h.line.col); u.tex.needsUpdate = true; if (now - (g.scratch || 0) > 0.09) { g.scratch = now; A.fx('chalk'); } } return; }
  if (Math.hypot(e.clientX - h.x, e.clientY - h.y) > 10) h.moved = true; if (h.moved) { aim(e); h.at.copy(floorAt(0.9)).add(h.off); }
});
function letGo(e, cancel) {
  const g = game, h = g && g.hold; if (!h || h.id !== e.pointerId) return; g.hold = null;
  if (h.line) { const { c } = g.slate.userData; if (g.phase === 'write' && !g.ready && checkWriting({ word: g.word, mode: g.mode, strokes: g.strokes.map(pts => ({ pts })), W: c.width, H: c.height }).ok) { g.ready = true; g.ok.classList.remove('calm'); point(onEl(g.ok), 1); } return; }
  if (h.from >= 0) { /* it came from a place: a right new place keeps it, everything else slides it back */
    const i = h.moved && !cancel ? over(h) : -1, to = i >= 0 && g.word[i] === h.ch ? i : h.from; if (i >= 0 && to !== i) A.fx('no'); return putBlock(h.ch, to, h.copy, h.moved && to === i, h.from);
  }
  if (g.phase !== 'spell' || cancel) return goHome(h.ch, h.copy);
  if (!h.moved) return putBlock(h.ch, nextFree(g), h.copy); /* a tap: it jumps to the next empty place */
  const i = over(h); if (i >= 0) putBlock(h.ch, i, h.copy, true); else goHome(h.ch, h.copy);
}
canvas.addEventListener('pointerup', (e) => letGo(e)); canvas.addEventListener('pointercancel', (e) => letGo(e, true));
addEventListener('contextmenu', e => e.preventDefault()); addEventListener('keydown', () => { idle = 0; }); addEventListener('resize', resize);

/* ---------- main loop ---------- */
let last = 0, slow = 0, frames = 0;
function step(dt) {
  now += dt; idle += dt; runJobs(); placeAll(false, dt); kid.userData.tick(now, dt); if (stall.visible) seller.userData.tick(now, dt); holdBlock(dt); house.tick(now); bits.tick(dt); moveCam(dt);
  if (view === 'box') cards.forEach((c, i) => { c.position.y = 0.56 + 0.05 + Math.sin(now * 2.4 + i * 0.7) * 0.05; });
  if (game && game.big) game.big.rotation.z = Math.sin(now * 2) * 0.1;
  overlay();
}
function frame(ms) {
  requestAnimationFrame(frame); if (window.__ft && window.__ft.freeze) return; const raw = (ms - last) / 1000 || 0; last = ms; step(Math.min(raw, 0.05)); renderer.render(scene, cam);
  /* weak phone: draw fewer pixels, then drop shadows */
  if (raw < 0.5 && ++frames > 60) { slow += raw > 0.03 ? 1 : 0; if (frames > 150) { if (slow > 45) { if (dpr > 0.8) { dpr = Math.max(0.75, dpr - 0.35); renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); } else house.sun.castShadow = false; } frames = 60; slow = 0; } }
}
Promise.all(['400 40px Readable', '700 200px Readable'].map(f => document.fonts.load(f))).catch(() => {}).then(() => { redrawFaces(); resize(); title(); placeAll(true); moveCam(0, true); step(0.016); renderer.render(scene, cam); requestAnimationFrame(frame); const l = $('#load'); l.style.opacity = 0; setTimeout(() => l.remove(), 600); });
if (TEST) window.__ft = { step: (s) => { for (let t = 0; t < s; t += 0.03) step(Math.min(0.03, s)); renderer.render(scene, cam); }, snap: () => { placeAll(true); moveCam(0, true); step(0.01); renderer.render(scene, cam); }, info: () => renderer.info.render, get game() { return game; }, get view() { return view; }, get caps() { return me.caps; }, set caps(v) { me.caps = v; }, get me() { return me; }, get opening() { return opening; }, get shopping() { return shopping; }, buy, mixScreen, wares, players, who, hub, shop, endless, pickFace, pickColour, burst, flip, fillBox, picture, ALL_WORDS, CARDS, A, play, title, practice, boxScreen, project, slateXY, on3, cards, level, scene, cam, check, putBlock, BLOCK_H, checkWriting };
lookForNew = keepFresh(() => !!layer && layer.classList.contains('title'));
