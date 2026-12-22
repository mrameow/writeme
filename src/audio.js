/* audio.js — every sound comes from sounds.js (packed text), decoded in memory. No audio downloads. */
let ctx, master, music, voice, sfx, muted = false, musicOn = null, ready = null;
const buf = { ph: {}, w: {} }; let playing = [];
const bytes = (b64) => { const s = atob(b64), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a.buffer; };
const decode = (b64) => new Promise((ok, no) => ctx.decodeAudioData(bytes(b64), ok, no));

/* cut silence off both ends and level the loudness, so three sounds can run together as a word */
function tidy(b, own) {
  const x = b.getChannelData(0), sr = b.sampleRate, w = Math.max(1, sr * 0.005 | 0); let pk = 0; for (let i = 0; i < x.length; i++) pk = Math.max(pk, Math.abs(x[i]));
  const loud = (i) => { let m = 0; for (let k = i; k < i + w && k < x.length; k++) m = Math.max(m, Math.abs(x[k])); return m > pk * (own ? 0.03 : 0.012); };
  let a = 0, z = x.length - w; while (a < z && !loud(a)) a += w; while (z > a && !loud(z)) z -= w;
  a = Math.max(0, a - sr * 0.01 | 0); z = Math.min(x.length, z + sr * 0.03 | 0);
  const o = ctx.createBuffer(1, Math.max(1, z - a), sr), y = o.getChannelData(0), g = pk ? Math.min(0.85 / pk, own ? 5 : 1.5) : 1, /* soft sounds (h p t s) must stay soft; a quiet home recording may be lifted */ f = sr * 0.006;
  for (let i = 0; i < y.length; i++) y[i] = x[a + i] * g * Math.min(1, i / f, (y.length - 1 - i) / (f * 3)); return o;
}

/* call from a tap: phones only allow sound after a touch */
export function start(noMusic) {
  if (ready) { if (ctx.state !== 'running') ctx.resume(); return ready; }
  ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
  master = gain(muted ? 0 : 1, ctx.destination); music = gain(0.0001, master); voice = gain(0.88, master); sfx = gain(0.5, master);
  const S = window.FT_SOUNDS, jobs = [];
  for (const k in S.ph) jobs.push(decode(S.ph[k]).then(b => { buf.ph[k] = tidy(b, S.own.ph.includes(k)); }));
  for (const k in S.w) jobs.push(decode(S.w[k]).then(b => { buf.w[k] = S.own.w.includes(k) ? tidy(b, true) : b; }));
  if (!noMusic) decode(S.music.d).then(b => { buf.music = b; const s = musicOn = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = S.music.start; s.loopEnd = S.music.start + S.music.len; s.connect(music); s.start(0, s.loopStart); music.gain.setTargetAtTime(quiet ? 0.0001 : LOUD, ctx.currentTime, 1.2); }).catch(() => {});
  document.addEventListener('visibilitychange', () => { document.hidden ? ctx.suspend() : ctx.resume(); });
  return ready = Promise.all(jobs);
}
const LOUD = 0.34;
/* music bows down while a child listens */
function duck(sec) { if (!musicOn || quiet) return; const t = ctx.currentTime, g = music.gain; g.cancelScheduledValues(t); g.setTargetAtTime(LOUD * 0.16, t, 0.05); g.setTargetAtTime(LOUD, t + sec + 0.35, 0.5); }
/* fade out quickly instead of cutting: a hard cut makes a click on the next sound */
export function hush() { if (!ctx) return; const t = ctx.currentTime; playing.forEach(({ s, g }) => { try { g.gain.setTargetAtTime(0, t, 0.006); s.stop(t + 0.04); } catch (e) { /* already ended */ } }); playing = []; }
function play(b, at = 0) { if (!b) return 0; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.connect(g); g.connect(voice); s.start(ctx.currentTime + at); playing.push({ s, g }); return b.duration; }
export function sound(ch) { if (!ctx) return 0; hush(); const d = play(buf.ph[ch]); duck(d); return d; }
export function word(w) { if (!ctx) return 0; hush(); const d = play(buf.w[w], 0.05); duck(d); return d; }
/* w = the parts of a word. c-a-t, one time, close together. Returns when each letter lights up. */
export function blend(w) {
  if (!ctx) return { steps: [], total: 0 }; hush(); const steps = []; let t = 0.05;
  for (const [i, ch] of w.entries()) { const d = play(buf.ph[ch], t); steps.push({ i, at: t, len: d }); t += d + 0.02; } t += 0.3;
  duck(t); return { steps, total: t };
}
export function mute(v) { muted = v; if (master) master.gain.setTargetAtTime(v ? 0 : 1, ctx.currentTime, 0.03); }
export const isMuted = () => muted;
/* the music note button: only the music stops, words and sounds stay */
let quiet = false; export const musicOff = () => quiet;
export function setMusic(on) { quiet = !on; if (musicOn) { music.gain.cancelScheduledValues(ctx.currentTime); music.gain.setTargetAtTime(on ? LOUD : 0.0001, ctx.currentTime, 0.2); } }

/* small sounds made on the spot */
function tone(f, at, len, vol, { type = 'sine', to = f, mod = 0 } = {}) { const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(sfx); o.start(t); o.stop(t + len + 0.02); if (mod) tone(f * 2.76, at, len * 0.35, vol * 0.3); }
let noiseB;
function noise(at, len, vol, f0, f1) { if (!noiseB) { noiseB = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const t = ctx.currentTime + at, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseB; s.loop = true; f.type = 'bandpass'; f.Q.value = 0.8; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(f); f.connect(g); g.connect(sfx); s.start(t); s.stop(t + len); }
const FX = {
  tap: () => tone(392, 0, 0.14, 0.4, { mod: 1 }),
  splash: () => { noise(0, 0.35, 0.45, 1800, 500); tone(420, 0.02, 0.12, 0.2, { to: 900 }); tone(520, 0.13, 0.1, 0.14, { to: 1150 }); },
  small: () => { noise(0, 0.16, 0.2, 1500, 800); tone(600, 0, 0.08, 0.14, { to: 1100 }); },
  in: () => { noise(0, 0.25, 0.3, 900, 400); [294, 370].forEach((f, i) => tone(f, 0.1 + i * 0.08, 0.25, 0.4, { mod: 1 })); },
  yes: () => [587, 740, 880, 1175].forEach((f, i) => tone(f, i * 0.09, 0.4, 0.34, { mod: 1 })),
  no: () => { tone(294, 0, 0.2, 0.3, { mod: 1 }); tone(247, 0.15, 0.28, 0.3, { mod: 1 }); },
  star: () => [880, 1175, 1480].forEach((f, i) => tone(f, i * 0.06, 0.4, 0.26, { mod: 1 })),
  chalk: () => noise(0, 0.11, 0.05, 2600, 2000),
  /* wood on wood: picked up, sliding into a place, and put down hard */
  pick: () => { tone(430, 0, 0.05, 0.3, { to: 520 }); noise(0, 0.04, 0.2, 1500, 1000); },
  tick: () => { tone(620, 0, 0.035, 0.22, { to: 560 }); noise(0, 0.02, 0.14, 2200, 1500); },
  block: () => { tone(205, 0, 0.12, 0.75, { to: 120 }); tone(510, 0, 0.05, 0.3, { to: 420 }); noise(0, 0.035, 0.5, 1300, 500); },
  clap: () => { noise(0, 0.07, 0.6, 1500, 900); noise(0.006, 0.05, 0.35, 2600, 1700); },
  cap: () => { tone(1750, 0, 0.16, 0.16, { mod: 1 }); tone(2430, 0.02, 0.2, 0.1); },
  card: () => noise(0, 0.16, 0.16, 1400, 3000),
  /* a card is taken out of the box: paper slides, then two soft rising notes. Ends before the word */
  open: () => { noise(0, 0.2, 0.42, 1100, 3400); [523, 784].forEach((f, i) => tone(f, 0.12 + i * 0.1, 0.3, 0.3, { mod: 1 })); },
  /* a card from a pack turns over, and what is on it */
  flip: () => { noise(0, 0.09, 0.4, 1000, 2600); noise(0.13, 0.12, 0.34, 2600, 1200); },
  fresh: () => [784, 988, 1319].forEach((f, i) => tone(f, i * 0.07, 0.3, 0.26, { mod: 1 })),
  copy: () => tone(659, 0, 0.2, 0.24, { mod: 1 }),
  level: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.08, 0.36, 0.3, { mod: 1 })); noise(0.24, 0.3, 0.08, 3000, 5000); },
  lid: () => { tone(170, 0, 0.22, 0.3, { to: 230 }); noise(0, 0.3, 0.12, 500, 900); },
  wipe: () => { noise(0, 0.22, 0.12, 900, 1500); noise(0.2, 0.22, 0.1, 1500, 900); },
  wave: () => { noise(0, 1.7, 0.02, 300, 900); noise(0.35, 1.9, 0.34, 900, 420); noise(1.5, 2.2, 0.16, 2200, 700); },
  win: () => [[294, 0], [370, 0.14], [440, 0.28], [587, 0.42], [440, 0.62], [587, 0.76], [740, 0.76], [880, 0.76]].forEach(([f, t]) => tone(f, t, 0.6, 0.32, { mod: 1 })),
};
export function fx(n) { if (ctx && ctx.state === 'running') FX[n](); }
export const debug = () => ({ state: ctx && ctx.state, ph: Object.fromEntries(Object.entries(buf.ph).map(([k, b]) => [k, +b.duration.toFixed(2)])), w: Object.keys(buf.w).length, music: buf.music && buf.music.duration, musicGain: music && music.gain.value });
