/* scenes.js — three short scenes from this game, filmed for its window in the "All games" menu. Not part of the game itself.
   len = seconds, ready = get the scene ready, play = what happens at which second. */
window.SCENES = (F, at) => { const cv = document.querySelector('#view'), tap = (ch) => { F.cam.updateMatrixWorld(); const b = F.game.blocks[ch], v = b.getWorldPosition(new b.position.constructor()).project(F.cam), o = { pointerId: 1, clientX: (v.x + 1) / 2 * innerWidth, clientY: (1 - v.y) / 2 * innerHeight, bubbles: true }; cv.dispatchEvent(new PointerEvent('pointerdown', o)); cv.dispatchEvent(new PointerEvent('pointerup', o)); window.dispatchEvent(new PointerEvent('pointerup', o)); }; return [
  { len: 3, ready: () => { F.title(); F.step(0.1); }, play: () => at([]) },
  { len: 3.6, ready: () => { F.play('cat'); F.step(3); }, play: () => at([...'cat'].map((c, i) => [0.3 + i * 0.75, () => tap(c)])) },
  { len: 3.4, ready: () => { F.play('cat'); F.step(3); [...'cat'].forEach((c) => { tap(c); F.step(0.8); }); for (let i = 0; i < 300 && F.game.phase !== 'write'; i++) F.step(0.09); F.step(2.2); }, play: () => at([]) }]; };
