// Checks the pupil's chalk writing. From the first Write Me game, now using the letter lines of shapes.js
// (the same ones the pupil traces) instead of a font.
// Any stroke order and direction is fine. Chalk only counts for a piece of a letter when it runs about the same way.
//   wordLayout(word, W, H)                      where the word sits on a board of W x H pixels
//   checkWriting({ word, mode, strokes, W, H }) -> { ok, letterScores (0.5 or more is good), reason }
// mode: 'trace' = over the faded letters, 'free' = anywhere on the board.
import { SHAPES, layoutWord, sample } from './shapes.js';
const G = 44; // height of a tall letter in grid cells: one check takes a few milliseconds

// ---------------------------------------------------------------------------
// layout. fs = pixels from the top line to the writing line. Small letters are half of that, tails go down half.
export function wordLayout(word, W, H) {
  const one = layoutWord(word, 0, 0, 1), wide = one.x1 - one.x0;
  const fs = Math.min(H * 0.76 / 1.5, W * 0.86 / Math.max(1, wide / 100)), k = fs / 100;
  const base = (H - 1.5 * fs) / 2 + fs, L = layoutWord(word, W / 2, base, k);
  return { fs, x: L.x0, base, top: base - fs, mid: base - fs / 2, low: base + fs / 2, width: L.x1 - L.x0, letters: L.letters.map(l => [l.x0, l.x1]), strokes: L.strokes, owner: L.owner, pen: fs * 0.115 };
}

// ---------------------------------------------------------------------------
// the check

// All distances are in x-heights (u).
//  tolC     chalk within this distance (and running the same way) covers a skeleton point
//  tolP     chalk within this distance of the letters counts as "on the letters"
//  global   trace: search range for an offset of the whole word
//  nx, ny   search range for nudging single letters; scales: letter sizes tried
//  carry    free: each letter is searched around (carry x) the previous letter's offset, as spacing errors add up; within +-drift
//  aspect   free: limit (log) on stretching the writing's width relative to its height
//  ok       limits for passing (tuned on synthetic child writing, slightly lenient):
//           skelDist  mean distance from the letters' centre-lines to the chalk
//           inkDist   mean distance from the chalk to the letters (scribbles, extra strokes)
//           letterDist the same as skelDist, for each letter on its own (skipped letters)
//           letterCov / letterPrec  share of a letter covered / share of its own chalk that fits it
//           len       chalk length / skeleton length (filled-in blobs)
const NEED = {
  trace: {
    tolC: 0.2, tolP: 0.36, global: 0.2, nx: 0.12, ny: 0.08, scales: [1],
    ok: { skelDist: 0.14, inkDist: 0.2, letterDist: 0.2, letterCov: 0.85, letterPrec: 0.5, len: 2.8 },
  },
  free: {
    tolC: 0.22, tolP: 0.32, nx: 0.2, ny: 0.16, scales: [0.85, 1, 1.15],
    carry: 1, drift: 0.45, ownPlaced: true, tieMargin: 0, aspect: 0.3,
    ok: { skelDist: 0.15, inkDist: 0.15, letterDist: 0.3, letterCov: 0.8, letterPrec: 0.3, len: 3.0 },
  },
};

// Check the child's writing. strokes: [{ pts: [[x, y], ...] }, ...] in board px.
//  -> { ok, score 0..1 (>= 0.5 means pass), letterScores (same, per letter),
//       reason: 'empty' | 'small' | 'missing-letter' | 'messy' | 'shape' | null, ...details }
export function checkWriting({ word, mode, strokes, W, H, debug = false }) {
  const n = word.length;
  const fail = (reason, score = 0, letterScores = new Array(n).fill(0)) =>
    ({ ok: false, score, letterScores, reason });
  const pts = (strokes || []).map((s) => s.pts || []).filter((p) => p.length);
  if (!pts.length) return fail('empty');

  const L = wordLayout(word, W, H);
  const free = mode === 'free';
  const need = NEED[free ? 'free' : 'trace'];

  // ink bounding box in board px
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const p of pts) for (const [x, y] of p) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  const iw = x1 - x0, ih = y1 - y0;

  let tpl, ink;
  if (free) {
    if (Math.max(iw, ih) < Math.min(W, H) * 0.08) return fail('small');
    tpl = template(word, L, W, H, true);
    ink = fitFree(tpl, pts, [x0, y0, x1, y1], need);
    if (!ink) return fail('shape');
  } else {
    if (Math.max(iw, ih) < L.fs * 0.25) return fail('small');
    tpl = template(word, L, W, H, false);
    const k = tpl.k;
    ink = resample(pts.map((p) => p.map(([x, y]) => [x * k, y * k])));
  }
  const res = judge(tpl, ink, need, true);
  if (debug) res.debug = { tpl, ink };
  else delete res.pose;
  return res;
}

// orientation bins: NB bins over 180 degrees. Ink is stamped into its nearest
// bin and both neighbours; the skeleton looks up its nearest bin, so ink counts
// when it runs within roughly 30-60 degrees of the letter's direction.
const NB = 6;
const Q = Math.PI / NB;
function nearestBin(a) { return Math.round(a / Q) % NB; }
// Oriented distance fields of a point set, on the columns [x0, x1) of the grid.
function binFields(points, gw, gh, x0 = 0, x1 = gw) {
  x0 = Math.max(0, Math.floor(x0)); x1 = Math.min(gw, Math.ceil(x1));
  const w = Math.max(1, x1 - x0);
  const grids = [];
  for (let b = 0; b < NB; b++) grids.push(new Uint8Array(w * gh));
  for (const [x, y, a] of points) {
    const xi = Math.round(x) - x0, yi = Math.round(y);
    if (xi < 0 || yi < 0 || xi >= w || yi >= gh || a === -2) continue;
    const i = yi * w + xi;
    if (a < 0) { for (const g of grids) g[i] = 1; continue; }
    const b = nearestBin(a);
    grids[b][i] = 1;
    grids[(b + 1) % NB][i] = 1;
    grids[(b + NB - 1) % NB][i] = 1;
  }
  return { x0, w, h: gh, f: grids.map((g) => distance(g, w, gh)) };
}
function lookup(F, x, y, a) {
  const xi = Math.round(x) - F.x0, yi = Math.round(y);
  if (xi < 0 || yi < 0 || xi >= F.w || yi >= F.h) return 1e9;
  const i = yi * F.w + xi;
  if (a < 0) { let m = 1e9; for (const f of F.f) if (f[i] < m) m = f[i]; return m; }
  return F.f[nearestBin(a)][i];
}

// Plain (unoriented) distance field of a point set on the columns [x0, x1).
function plainField(points, gw, gh, x0, x1) {
  x0 = Math.max(0, Math.floor(x0)); x1 = Math.min(gw, Math.ceil(x1));
  const w = Math.max(1, x1 - x0);
  const g = new Uint8Array(w * gh);
  for (const [x, y] of points) {
    const xi = Math.round(x) - x0, yi = Math.round(y);
    if (xi >= 0 && yi >= 0 && xi < w && yi < gh) g[yi * w + xi] = 1;
  }
  return { x0, w, h: gh, f: [distance(g, w, gh)] };
}

// orientation match between a skeleton point and a chalk point (same rule as
// the fields: chalk is in its nearest bin and both neighbours)
function sameWay(as, ai) {
  if (ai === -2) return false;
  if (as < 0 || ai < 0) return true;
  const d = Math.abs(nearestBin(as) - nearestBin(ai));
  return d <= 1 || d === NB - 1;
}

// Compare ink (grid coords) with the template.
//  full = false: quick version used to choose the slant in free mode.
function judge(tpl, ink, need, nudge, full = true) {
  const { gw, gh, letters, u } = tpl;
  const n = letters.length;
  const inkPts = ink.pts;
  const tolC = need.tolC * u, tolP = need.tolP * u, cap = 0.6 * u;
  const inkF = binFields(inkPts, gw, gh);

  // trace mode: first find the best offset of the whole word (the child may
  // write a little to one side of the guide), then nudge single letters less
  let gdx = 0, gdy = 0;
  if (nudge && need.global) {
    const R = need.global * u, st = R / 4;
    let bestHit = -1, bestCost = 0;
    for (let dy = -R; dy <= R + 1e-6; dy += st) for (let dx = -R; dx <= R + 1e-6; dx += st) {
      let hit = 0;
      for (const sk of letters) for (let j = 0; j < sk.pts.length; j += 2) {
        const [px, py, a] = sk.pts[j];
        if (lookup(inkF, px + dx, py + dy, a) <= tolC) hit++;
      }
      const cost = Math.abs(dx) + Math.abs(dy);
      if (hit > bestHit || (hit === bestHit && cost < bestCost)) { bestHit = hit; bestCost = cost; gdx = dx; gdy = dy; }
    }
  }

  // 1. Place the letters left to right. Each may move a little (and in free
  //    mode scale) to meet the chalk, because children's letters are uneven.
  const sh = nudge ? need.nx * u : 0, shY = nudge ? need.ny * u : 0;
  const scales = nudge ? need.scales : [1];
  const pose = [], letterCov = [];
  let skLen = 0;
  for (const sk of letters) skLen += sk.pts.length;
  // best (dy, scale) and its hits for letter li at shift dx
  const bestAt = (sk, dx, cy0) => {
    let best = { hit: -1, dx, dy: cy0, s: 1, cost: 0 };
    const stepY = shY / 2 || 1;
    for (const s of scales) for (let dy = cy0 - shY; dy <= cy0 + shY + 1e-6; dy += stepY) {
      let hit = 0;
      for (const [px, py, a] of sk.pts) {
        if (lookup(inkF, sk.cx + (px - sk.cx) * s + dx, sk.cy + (py - sk.cy) * s + dy, a) <= tolC) hit++;
      }
      const cost = (shY ? Math.abs(dy - cy0) / shY : 0) + Math.abs(Math.log(s)) * 3;
      if (hit > best.hit || (hit === best.hit && cost < best.cost)) best = { hit, dx, dy, s, cost };
    }
    return best;
  };
  {
    let prevDx = gdx;
    for (let li = 0; li < n; li++) {
      const sk = letters[li];
      // in free mode spacing errors add up along the word, so search around
      // the previous letter's offset (within a limit)
      const cx0 = need.carry ? Math.max(-need.drift * u, Math.min(need.drift * u, need.carry * prevDx)) : gdx;
      if (!sk.pts.length) { pose.push(null); letterCov.push(1); continue; }
      let best = null;
      const stepX = sh / 4 || 1;
      for (let dx = cx0 - sh; dx <= cx0 + sh + 1e-6; dx += stepX) {
        const b = bestAt(sk, dx, gdy);
        b.cost += sh ? Math.abs(dx - cx0) / sh : 0;
        if (!best || b.hit > best.hit || (b.hit === best.hit && b.cost < best.cost)) best = b;
      }
      pose.push(best);
      letterCov.push(best.hit / sk.pts.length);
      prevDx = best.dx;
    }
  }
  // distance from a board point to letter li as placed (via the letter's own
  // cached field: undo the letter's shift and scale)
  const skelD = (li, x, y, a, P = pose[li], F = letters[li].F) => {
    if (!P) return 1e9;
    const sk = letters[li];
    return lookup(F, sk.cx + (x - sk.cx - P.dx) / P.s, sk.cy + (y - sk.cy - P.dy) / P.s, a) * P.s;
  };

  let pHit = 0, inkD = 0;
  const letterPrec = new Array(n).fill(1), letterDist = new Array(n).fill(0);
  if (!full) {
    for (const [x, y, a] of inkPts) {
      for (let li = 0; li < n; li++) if (skelD(li, x, y, a) <= tolP) { pHit++; break; }
    }
  } else {
    // 2. Each chalk point belongs to its nearest letter (trace mode: by where
    //    the letter is on the board, plus the whole-word offset, so a skipped
    //    letter cannot slide onto a neighbour; free mode: as placed). A letter
    //    only counts chalk it owns, so one letter's chalk cannot also stand in
    //    for a skipped neighbour, and a letter's own chalk must mostly fit it.
    //    Ownership is decided per chunk of consecutive chalk (about 0.4
    //    x-height) by its mean distance, so wobbly chalk does not flip between
    //    two close letters point by point.
    const ownPose = letters.map((sk, li) => (pose[li] ? (need.ownPlaced ? pose[li] : { dx: gdx, dy: gdy, s: 1 }) : null));
    const margin = (need.tieMargin ?? 0.06) * u;
    const mine = letters.map(() => []);
    const own = letters.map(() => [0, 0]);
    const dist = new Float32Array(inkPts.length * n);
    inkPts.forEach(([x, y, a], j) => {
      let near = false, m = cap;
      for (let li = 0; li < n; li++) {
        dist[j * n + li] = Math.min(skelD(li, x, y, -1, ownPose[li], letters[li].PF), 3 * u);
        const d = skelD(li, x, y, a);
        if (d < m) m = d;
        if (d <= tolP) near = true;
      }
      if (near) pHit++;
      inkD += m;
    });
    const sum = new Float64Array(n);
    for (let j0 = 0; j0 < inkPts.length;) {
      let j1 = j0;
      while (j1 < inkPts.length && inkPts[j1][3] === inkPts[j0][3]) j1++;
      sum.fill(0);
      for (let j = j0; j < j1; j++) for (let li = 0; li < n; li++) sum[li] += dist[j * n + li];
      let bestL = 0;
      for (let li = 1; li < n; li++) if (sum[li] < sum[bestL]) bestL = li;
      const cnt = j1 - j0;
      if (sum[bestL] / cnt <= u) {
        for (let li = 0; li < n; li++) if (sum[li] / cnt <= sum[bestL] / cnt + margin) for (let j = j0; j < j1; j++) mine[li].push(inkPts[j]);
        own[bestL][0] += cnt;
        for (let j = j0; j < j1; j++) if (skelD(bestL, inkPts[j][0], inkPts[j][1], inkPts[j][2]) <= tolP) own[bestL][1]++;
      }
      j0 = j1;
    }
    // 3. Coverage of each letter by its own chalk, and the mean distance.
    const cap2 = cap * cap, tol2 = tolC * tolC;
    for (let li = 0; li < n; li++) {
      letterPrec[li] = own[li][0] >= 4 ? own[li][1] / own[li][0] : 1;
      const P = pose[li];
      if (!P) continue;
      const sk = letters[li];
      const pts = mine[li];
      let hit = 0, ld = 0;
      for (const [px, py, as] of sk.pts) {
        const X = sk.cx + (px - sk.cx) * P.s + P.dx, Y = sk.cy + (py - sk.cy) * P.s + P.dy;
        let best = cap2;
        for (const [x, y, ai] of pts) {
          const ex = x - X, ey = y - Y, e = ex * ex + ey * ey;
          if (e < best && sameWay(as, ai)) best = e;
        }
        if (best <= tol2) hit++;
        ld += Math.sqrt(best);
      }
      letterCov[li] = hit / sk.pts.length;
      letterDist[li] = ld / sk.pts.length / u;
    }
  }
  let covN = 0, covHit = 0, sumD = 0;
  letters.forEach((sk, li) => { covN += sk.pts.length; covHit += letterCov[li] * sk.pts.length; sumD += letterDist[li] * sk.pts.length; });
  const coverage = covHit / Math.max(covN, 1);
  const precision = pHit / Math.max(inkPts.length, 1);
  const lenRatio = ink.len / Math.max(skLen, 1);
  const skelDist = sumD / Math.max(covN, 1), inkDist = inkPts.length ? inkD / inkPts.length / u : 1;

  // Decision. Each measure is divided by its limit (<= 1 is fine), so a
  // score of 0.5 or more means "pass" (for the word and for each letter).
  const lim = need.ok;
  const letterBad = letters.map((sk, i) => Math.max(
    letterDist[i] / lim.letterDist,
    lim.letterCov ? lim.letterCov / Math.max(letterCov[i], 1e-3) : 0,
    lim.letterPrec ? lim.letterPrec / Math.max(letterPrec[i], 1e-3) : 0,
  ));
  const wordBad = Math.max(skelDist / lim.skelDist, inkDist / lim.inkDist, lenRatio / lim.len, ...letterBad);
  const toScore = (q) => clamp01(1 - 0.5 * q);
  const score = toScore(wordBad);
  const nBad = letterBad.filter((q) => q > 1).length;
  let reason = null;
  if (nBad > n / 2 && skelDist > lim.skelDist) reason = 'shape';
  else if (letterDist.some((d, i) => d > lim.letterDist || (lim.letterCov && letterCov[i] < lim.letterCov))) reason = 'missing-letter';
  else if (inkDist > lim.inkDist || lenRatio > lim.len || nBad) reason = 'messy';
  else if (skelDist > lim.skelDist) reason = 'shape';
  return {
    ok: !reason, score, letterScores: letterBad.map(toScore), reason,
    // details, for tuning and debugging
    coverage, precision, lenRatio, skelDist, inkDist, letterDist, letterCov, letterPrec, pose,
  };
}

// Free mode: find the box + slant that lays the word over the child's chalk.
// Returns the ink mapped into the template grid.
function fitFree(tpl, pts, box, need) {
  const { sb } = tpl; // skeleton bounding box in grid coords
  const sw = sb[2] - sb[0], shh = sb[3] - sb[1];
  const yc = (box[1] + box[3]) / 2;
  // slant estimate: length-weighted mean lean of the near-vertical strokes
  let sl = 0, wsum = 0;
  for (const p of pts) for (let i = 1; i < p.length; i++) {
    const dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1];
    const len = Math.hypot(dx, dy);
    if (len === 0) continue;
    const lean = Math.atan2(dy > 0 ? -dx : dx, Math.abs(dy)); // > 0: top leans right
    if (Math.abs(lean) < 0.6) { sl += lean * len; wsum += len; }
  }
  const est = wsum ? Math.max(-0.35, Math.min(0.35, sl / wsum)) : 0;
  const cands = Math.abs(est) > 0.05 ? [est, 0] : [0];
  let best = null;
  for (const ang of cands) {
    const t = Math.tan(ang);
    // unslant the ink: x' = x + t * (y - yc)   (slant right = top moved right)
    let ax = Infinity, bx = -Infinity;
    for (const p of pts) for (const [x, y] of p) {
      const X = x + t * (y - yc);
      if (X < ax) ax = X; if (X > bx) bx = X;
    }
    const iw = Math.max(bx - ax, 1), ih = Math.max(box[3] - box[1], 1);
    let sx = sw / iw, sy = shh / ih;
    const r = sx / sy;
    if (r < 0.4 || r > 2.5) continue; // very different shape from the word
    // children's words are a bit wider or narrower than the font, but not by
    // much: limit the stretch, so a word with a letter missing stays short
    const lr = Math.log(r), c = Math.max(-need.aspect, Math.min(need.aspect, lr));
    if (c !== lr) { const g = Math.sqrt(sx * sy); sx = g * Math.exp(c / 2); sy = g * Math.exp(-c / 2); }
    const cxI = (ax + bx) / 2, cxS = (sb[0] + sb[2]) / 2, cyS = (sb[1] + sb[3]) / 2;
    const ink = resample(pts.map((p) => p.map(([x, y]) => [cxS + (x + t * (y - yc) - cxI) * sx, cyS + (y - yc) * sy])));
    if (cands.length === 1) return ink;
    const q = judge(tpl, ink, need, false, false);
    const v = q.coverage + q.precision;
    if (!best || v > best.v) best = { v, ink };
  }
  return best && best.ink;
}

// ---------------------------------------------------------------------------
// template: the points of every letter on the grid, each with its direction
const tplCache = new Map();
function template(word, L, W, H, free) {
  const key = free ? `f|${word}` : `t|${word}|${W}|${H}`;
  if (tplCache.has(key)) return tplCache.get(key);
  const k = G / L.fs, pad = Math.round(G * 0.6);
  const gw = free ? Math.ceil(L.width * k) + pad * 2 : Math.ceil(W * k) + 1, gh = free ? Math.ceil(G * 1.5) + pad * 2 : Math.ceil(H * k) + 1;
  const ox = free ? pad - L.x * k : 0, oy = free ? pad - L.top * k : 0;
  const letters = [...word].map((ch, i) => {
    const x0 = Math.min(...SHAPES[ch].flatMap(d => sample(d).map(p => p[0]))), seen = new Set(), pts = [];
    for (const d of SHAPES[ch]) {
      const s = sample(d, 100 / G);
      s.forEach(([x, y], j) => {
        const X = ox + (L.letters[i][0] + (x - x0) * L.fs / 100) * k, Y = oy + (L.base + (y - 100) * L.fs / 100) * k, id = Math.round(X) + ',' + Math.round(Y);
        if (seen.has(id)) return; seen.add(id); /* going back over the same line counts once */
        const a = s[Math.max(0, j - 1)], b = s[Math.min(s.length - 1, j + 1)];
        let an = s.length < 3 ? -1 : Math.atan2(b[1] - a[1], b[0] - a[0]);
        if (s.length >= 3) { while (an < 0) an += Math.PI; while (an >= Math.PI) an -= Math.PI; }
        pts.push([X, Y, an]);
      });
    }
    const xs = pts.map(p => p[0]), mean = (q) => pts.reduce((t, p) => t + p[q], 0) / pts.length;
    return { pts, x0: Math.min(...xs), x1: Math.max(...xs), cx: mean(0), cy: mean(1) };
  });
  const all = letters.flatMap(l => l.pts), u = G / 2;
  for (const l of letters) { l.F = binFields(l.pts, gw, gh, l.x0 - 1.6 * u, l.x1 + 1.6 * u); l.PF = plainField(l.pts, gw, gh, l.x0 - 1.6 * u, l.x1 + 1.6 * u); }
  const lim = (f, q) => f(...all.map(p => p[q])), t = { k, gw, gh, letters, sb: [lim(Math.min, 0), lim(Math.min, 1), lim(Math.max, 0), lim(Math.max, 1)], u };
  if (tplCache.size > 60) tplCache.clear();
  tplCache.set(key, t); return t;
}

// ---------------------------------------------------------------------------
// helpers

function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

// polylines -> points about every 0.7 cells as [x, y, angle, chunk], plus total length
function resample(polys) {
  const out = [];
  let len = 0, chunk = 0;
  for (const p of polys) {
    const q = [p[0]];
    for (let i = 1; i < p.length; i++) {
      const [ax, ay] = q[q.length - 1], [bx, by] = p[i];
      const d = Math.hypot(bx - ax, by - ay);
      if (d < 0.35) continue;
      len += d;
      const steps = Math.ceil(d / 0.7);
      for (let s = 1; s <= steps; s++) q.push([ax + ((bx - ax) * s) / steps, ay + ((by - ay) * s) / steps]);
    }
    chunk++;
    if (q.length < 3) { for (const [x, y] of q) out.push([x, y, -2, chunk]); continue; }
    // direction: average of the segment directions (as doubled angles, so
    // back-and-forth counts the same) over about +-4 cells. At sharp corners
    // the directions disagree; such points get no direction (-2): they do not
    // help cover a letter, and are not punished as stray chalk.
    const m = q.length;
    const c2 = new Float32Array(m), s2 = new Float32Array(m);
    for (let i = 1; i < m; i++) {
      const a = Math.atan2(q[i][1] - q[i - 1][1], q[i][0] - q[i - 1][0]);
      c2[i] = Math.cos(2 * a); s2[i] = Math.sin(2 * a);
    }
    if (m > 1) { c2[0] = c2[1]; s2[0] = s2[1]; }
    const Wn = 6;
    for (let i = 0; i < m; i++) {
      let cx = 0, sy = 0, k = 0;
      for (let j = Math.max(0, i - Wn); j <= Math.min(m - 1, i + Wn); j++) { cx += c2[j]; sy += s2[j]; k++; }
      cx /= k; sy /= k;
      let ang;
      if (cx * cx + sy * sy < 0.3) ang = -2;
      else { ang = 0.5 * Math.atan2(sy, cx); if (ang < 0) ang += Math.PI; if (ang >= Math.PI) ang -= Math.PI; }
      if (i % 13 === 12) chunk++;
      out.push([q[i][0], q[i][1], ang, chunk]);
    }
  }
  return { pts: out, len };
}

// distance (in cells) from every cell to the nearest set cell (chamfer 3-4 style)
function distance(m, w, h) {
  const INF = 1e9;
  const d = new Float32Array(w * h);
  for (let i = 0; i < d.length; i++) d[i] = m[i] ? 0 : INF;
  const D = Math.SQRT2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    let v = d[i];
    if (x > 0 && d[i - 1] + 1 < v) v = d[i - 1] + 1;
    if (y > 0) {
      if (d[i - w] + 1 < v) v = d[i - w] + 1;
      if (x > 0 && d[i - w - 1] + D < v) v = d[i - w - 1] + D;
      if (x < w - 1 && d[i - w + 1] + D < v) v = d[i - w + 1] + D;
    }
    d[i] = v;
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x;
    let v = d[i];
    if (x < w - 1 && d[i + 1] + 1 < v) v = d[i + 1] + 1;
    if (y < h - 1) {
      if (d[i + w] + 1 < v) v = d[i + w] + 1;
      if (x < w - 1 && d[i + w + 1] + D < v) v = d[i + w + 1] + D;
      if (x > 0 && d[i + w - 1] + D < v) v = d[i + w - 1] + D;
    }
    d[i] = v;
  }
  return d;
}
