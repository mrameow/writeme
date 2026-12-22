/* players.js — each pupil is one forest animal on one colour (no names, no photos). Everything stays on this device. */
import { SIMPLE, HARD, ALL_WORDS } from './words.js';
export const FACES = ['frog', 'cub', 'cat', 'bat', 'bee', 'moth', 'crab', 'fish', 'duck', 'chick', 'goat', 'bug'];
export const COLOURS = ['#9ad873', '#86cdf2', '#ffd058', '#ff9f8c', '#c6a6f0', '#f7f0dc'];
/* spare copies needed for the next level: silver, gold, legendary */
export const COST = [2, 3, 4], LEVEL_NAME = ['', 'Silver', 'Gold', 'Legendary'], STARTERS = 5;
/* hard = how often a card is a hard word. sure = hard words that are always inside. fresh = cards that are always new, while there are any */
export const PACKS = [
  { id: 'small', name: 'Small', price: 5, cards: 3, hard: 0.15, sure: 0, fresh: 0, colour: ['#7cc05c', '#4f8f38'] },
  { id: 'big', name: 'Big', price: 15, cards: 5, hard: 0.35, sure: 1, fresh: 1, colour: ['#5fa9de', '#2f73ad'] },
  { id: 'super', name: 'Super', price: 30, cards: 5, hard: 0.6, sure: 2, fresh: 3, colour: ['#a984dd', '#7149ad'] },
];
const any = (a) => a[Math.random() * a.length | 0];
export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function newPlayer(face, colour) { const cards = {}; shuffle(SIMPLE.filter(w => w.length === 3)).slice(0, STARTERS).forEach(w => { cards[w] = { lv: 0, n: 0 }; }); return { face, colour, caps: 0, cards }; }
/* old or broken saves are repaired, never thrown away */
export function mend(list) { return (Array.isArray(list) ? list : []).filter(p => p && FACES.includes(p.face)).map(p => { const cards = {}; for (const w of ALL_WORDS) { const c = p.cards && p.cards[w]; if (c) cards[w] = { lv: Math.max(0, Math.min(3, c.lv | 0)), n: Math.max(0, c.n | 0) }; } const q = { face: p.face, colour: Math.max(0, p.colour | 0) % COLOURS.length, caps: Math.max(0, p.caps | 0), cards }; if (!Object.keys(cards).length) q.cards = newPlayer(p.face, 0).cards; return q; }); }
/* put one card into the pupil's box. Returns what happened, for the opening screen */
export function gain(p, word) {
  const c = p.cards[word]; if (!c) { p.cards[word] = { lv: 0, n: 0 }; return { word, kind: 'new', lv: 0, n: 0 }; }
  if (c.lv >= 3) { p.caps += 1; return { word, kind: 'cap', lv: 3, n: 0 }; }
  c.n++; if (c.n >= COST[c.lv]) { c.n = 0; c.lv++; return { word, kind: 'up', lv: c.lv, n: 0 }; } return { word, kind: 'copy', lv: c.lv, n: c.n, of: COST[c.lv] };
}
/* the pack is paid and its cards are kept before it is opened, so nothing is lost if the game closes */
export function openPack(p, pack) {
  if (p.caps < pack.price) return null; p.caps -= pack.price; const out = [];
  for (let i = 0; i < pack.cards; i++) {
    const hard = i < pack.sure || Math.random() < pack.hard, inThis = out.map(q => q.word), pool = hard ? HARD : SIMPLE, unseen = (a) => a.filter(w => !p.cards[w]), must = i < pack.fresh;
    let from = unseen(pool); if (!from.length && must) from = unseen(ALL_WORDS); if (!from.length || (!must && Math.random() > 0.6)) { const own = pool.filter(w => p.cards[w] && !inThis.includes(w)), rest = own.filter(w => p.cards[w].lv < 3); if (own.length) from = rest.length ? rest : own; else if (!from.length) from = pool; }
    out.push(gain(p, any(from)));
  }
  return shuffle(out);
}
