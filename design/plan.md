# Write Me: plan

Folder `11-write-me`. Chat: simple English. Game: English. Remake of github.com/mrameow/writeme_old. Agreed 22 Dec 2026.

## Goal
Pupils spell and write simple English words.

## Place
A wooden house in a Semai village: plank floor, woven bamboo walls, bamboo posts, woven mat, sunlight. The child sits on the mat with a small blackboard and letter blocks. Reference: `_references/write-me` (only a guide).

## How to play
1. Each pupil picks a forest animal (no photos) and keeps their own cards.
2. Open the WOODEN BOX (not a bulletin board) and pick a card.
3. Hear the word. Spell it with letter blocks. ALL 26 blocks are shown (teacher's choice, so c and k are both there).
4. Write it with chalk on the blackboard: trace a new card, write alone when the card is silver or higher.
5. Win BOTTLE CAPS, one for each letter. Trade them for woven card packs (5, 15, 30).
6. Copies make a card silver (2), gold (3), legendary (4).
Also: play without stopping, with my cards or all words. Pupils start with 5 simple cards.

## Words: 68
Simple (48): cat hen dog pig rat bat bug cub / pan pot cup mug jug tin bed mat rug mop bin tub tap fan hut / bag pen pin pad map cap hat ten / mum dad kid leg lip / sun mud log rod net web nut yam / bus van car jet
Hard (20): frog crab milk drum / duck sock (ck) / fish shell (sh, ll) / chick (ch) / moth (th) / ring (ng) / tree bee (ee) / leaf (ea) / goat boat (oa) / corn (or) / rain (ai) / coin (oi) / chair (air)

- Hard words use letter teams: single blocks, then the team slides together and says ONE sound. On the blackboard a team has its own colour, different from the other letters (teacher asked for this, 22 Dec 2026).
- Sounds come only from `phonics-sounds-audio`. The teacher took out ow, ar, ir and oo (cow, star, jar, bird, moon, spoon, book), because Claude cannot check how they sound. "car" stays as in the other games.
- A sound button screen has the 26 letters and the team sounds.

## Teacher changes while building
- The child was too small. First screen: a big child.
- The hand must not follow the pupil. It only shows how to write the letters, then leaves. Two hands clap for a good word.
- Letters on the blocks: the font Readable in bold (the teacher's own font, made from Azim), one size and one writing line, filling most of the block.
- Words on the cards and the Letter sounds screen: Readable too, like all other writing in the game. The blackboard keeps the game's own letter lines, because they check the writing.
- Blocks feel solid: they leave an empty place, stay under the finger, float and lean while moving; when the finger stops they slow down and settle softly in about a second (not a sudden stop, not swinging). The block NEVER changes size while it moves; only its shadow shows it floats, never push the other blocks, slide smoothly from hole to hole with a click, and land with a knock (the teacher likes the landing: keep it). Placed blocks can be picked up again. This is about the FEEL, not the look.
- My box picture: a wooden box with three cards standing in it.
- All 26 blocks the same size, letters too. While playing the camera looks straight down, so none looks bigger.

## Fix from the old game
- "My Cards" was cut off on a 4:3 screen. Everything must fit every screen.

## Now
Step 5 done: the whole game is built (68 words, players, box, packs, levels, two Mix modes, letter sounds with teams). Waiting for the teacher to try it (step 6). On GitHub: github.com/mrameow/writeme (23 Dec 2026).

## How the rest works
- Player = one animal on one colour (12 animals, 6 colours, 72 players). No names. Removing a player: hold the bin, then tap.
- Packs: Small 5 caps / 3 cards, Big 15 / 5, Super 30 / 5. Bigger packs give more hard words and more new cards. A copy of a legendary card gives 1 cap.
- The room is the menu (teacher, 23 Dec 2026): box = pick a card, basket of blocks = Mix (then: My cards / All words), window = shop. All three glow the same. The hand points at the window when the pupil can buy a pack, else at the box.
- Shop: someone from the village stands outside the window with three packs on the sill. Caps fly to the seller one by one, then the seller gives the pack. With too few caps the seller says how many more.
- The arrows in the box sit right beside the box, not at the edge of the screen. No big empty space in the room.
- Help button when writing alone (silver and higher): the first tap shows how the word goes, then the letters fade away. The second tap leaves faded letters to trace.
- Phones have their own room layout: window at the top in the middle, basket left, box right, child between, blackboard below. No sign may cover another one.
- While writing, and after winning, pupils tap a block to hear its sound. A letter team says its one sound.
- After spelling, the sounds are said once, close together, then the word.
- After writing: My box, Again (same card), Next. In Mix the next word comes by itself after 4 seconds, with Again and Next to tap.
- Cards in the box: short words first, long words at the back.
- Dots on a card show copies until the next level. Card levels go up by themselves when a pack is opened.
- Mix my cards / Mix all words: play without stopping.
- Numbers are in `src/players.js`, words in `src/words.js`.
