# Write Me

A small offline game for children who are just starting to read and write English. It takes place in a wooden house in a Semai village in Malaysia.

**To play:** double-click `index.html`. No internet is needed.

## How to play
1. Pick an animal and a colour. Each pupil keeps their own cards.
2. Open the wooden box and pick a card.
3. Listen, then spell the word with letter blocks. All 26 letters are there.
4. Write the word with chalk. Trace a new card. Write a silver, gold or legendary card alone.
5. Win one bottle cap for each letter. Trade caps for card packs with the seller at the window.
6. Copies make a card silver (2), gold (3) and legendary (4).

The room is the menu: tap the **box** to pick a card, the **basket** to mix (your cards or all words, without stopping), and the **window** to shop.

## Words
68 words: 48 simple ones (cat, sun, mat) and 20 with letter teams (f-i-sh, r-ai-n, ch-air). A team is two or three letters with one sound. It has its own colour on the blackboard.

## Change a sound
Put your own recording in `my-sounds`, then double-click `Update sounds.bat`. Open `Listen to sounds.html` to hear every sound.

## Good to know
- Players, cards and caps are saved only on the same device and browser.
- To remove a player, open "Who is playing?" and hold the bin.
- There are no names, photos or accounts.

## For people who change the code
`npm install`, then `npm run build` (add `-- --audio` when words or sounds change). Words: `src/words.js`. Packs and levels: `src/players.js`. All writing uses the teacher's own font Readable (made from Azim). `tools/fonts/Azim.otf` is the old font, kept but not packed in the game any more. 3D: three.js (MIT). Voices: Kokoro.
