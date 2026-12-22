/* voice-in-sentence.mjs — better voices for words that Kokoro says badly on their own.
   A single word is too short for Kokoro ("leaf" came out as "uh-leaf-fuh", "umbrella" as "ambrella"), so the word is said
   inside a sentence, with a pause on both sides, and then cut out. The sounds are written by hand in Kokoro's own symbols:
   O = oh, A = ay, I = eye, W = ow, ʤ = j, ʧ = ch, Y = oy. (kokoro-js writes oʊ, dʒ ..., which this voice does not know well.)
   Run it from the folder that has kokoro-js: node voice-in-sentence.mjs <output folder> */
import path from 'path'; import { pathToFileURL } from 'url'; import { createRequire } from 'module';
const WORDS = { mug: 'mˈʌɡ', tap: 'tˈæp', frog: 'fɹˈɑɡ', crab: 'kɹˈæb', milk: 'mˈɪlk', drum: 'dɹˈʌm', sock: 'sˈɑk', shell: 'ʃˈɛl', chick: 'ʧˈɪk', moth: 'mˈɔθ', ring: 'ɹˈɪŋ', tree: 'tɹˈi', bee: 'bˈi', boat: 'bˈOt', corn: 'kˈɔɹn', rain: 'ɹˈAn', coin: 'kˈYn', chair: 'ʧˈɛɹ' };
const LOUDER_END = { moth: 2 }; /* the last th is very quiet */
const out = process.argv[2], { KokoroTTS } = await import(pathToFileURL(createRequire(path.join(process.cwd(), 'x.js')).resolve('kokoro-js')));
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'fp32', device: 'cpu' });
for (const [w, p] of Object.entries(WORDS)) {
  const { input_ids } = tts.tokenizer(`ðɪs ɪz ɐ wˈɜɹd ju nˈO. ${p}. sˈA ɪt wɪð mˌi.`, { truncation: true }), a = await tts.generate_from_ids(input_ids, { voice: 'af_heart', speed: 1 }), x = a.audio, h = 240, e = [];
  for (let k = 0; k + h <= x.length; k += h) { let s = 0; for (let j = k; j < k + h; j++) s += x[j] * x[j]; e.push(Math.sqrt(s / h)); }
  const top = Math.max(...e), quiet = e.map(v => v < top * 0.03), gaps = []; let from = 0, to = e.length - 1, s = -1; while (quiet[from]) from++; while (quiet[to]) to--;
  for (let k = from; k <= to; k++) { if (quiet[k]) { if (s < 0) s = k; } else if (s >= 0) { gaps.push([s, k]); s = -1; } }
  const [g, q] = gaps.sort((m, n) => n[1] - n[0] - m[1] + m[0]).slice(0, 2).sort((m, n) => m[0] - n[0]); if (!q || g[1] - g[0] < 4 || q[1] - q[0] < 4) throw new Error('no clear pause around ' + w);
  const o = x.slice((g[1] - 3) * h, (q[0] + Math.min(8, q[1] - q[0] - 1)) * h);
  if (LOUDER_END[w]) { let i = o.length - 1, cross = 0; const W = 480; for (i = o.length - W; i > 0; i -= W) { cross = 0; let sum = 0; for (let k = i + 1; k < i + W; k++) { if (o[k] * o[k - 1] < 0) cross++; sum += o[k] * o[k]; } if (cross < 60 && Math.sqrt(sum / W) > top * 0.08) break; } i += W; for (let k = i; k < o.length; k++) o[k] *= 1 + (LOUDER_END[w] - 1) * Math.min(1, (k - i) / 480); }
  await new a.constructor(o, 24000).save(path.join(out, w + '.wav')); console.log(w, (o.length / 24000).toFixed(2) + ' s');
}
