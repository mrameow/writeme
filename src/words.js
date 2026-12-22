/* words.js — the cards. A team = two or three letters with one sound (f i sh). */
export const LETTERS = [...'abcdefghijklmnopqrstuvwxyz'];
/* every team and the letter sound file it uses (tools/phonemes) */
export const TEAMS = { sh: 'sh', ch: 'ch', th: 'th', ng: 'ng', ck: 'k', ll: 'l', ee: 'e-long', ea: 'e-long', oa: 'o-long', ai: 'a-long', oi: 'oi', or: 'or', air: 'air' };
export const SIMPLE = 'cat hen dog pig rat bat bug cub pan pot cup mug jug tin bed mat rug mop bin tub tap fan hut bag pen pin pad map cap hat ten mum dad kid leg lip sun mud log rod net web nut yam bus van car jet'.split(' ');
const LIST = SIMPLE.map(w => [...w].join(' ')).join(',') + ',f r o g,c r a b,m i l k,d r u m,d u ck,s o ck,f i sh,sh e ll,ch i ck,m o th,r i ng,t r ee,b ee,l ea f,g oa t,b oa t,c or n,r ai n,c oi n,ch air';
export const CARDS = Object.fromEntries(LIST.split(',').map(s => { const g = s.trim().split(' '); return [g.join(''), g]; }));
export const ALL_WORDS = Object.keys(CARDS);
export const HARD = ALL_WORDS.filter(w => !SIMPLE.includes(w));
export const SOUNDS = [...LETTERS, ...Object.keys(TEAMS)];
/* which part (sound) each letter belongs to: fish -> 0 1 2 2 */
export const partOf = (w) => CARDS[w].flatMap((g, i) => [...g].map(() => i));
for (const w of ALL_WORDS) for (const g of CARDS[w]) if (!SOUNDS.includes(g)) throw new Error('no sound for ' + g + ' in ' + w);
