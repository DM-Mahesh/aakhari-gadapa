// The house: everything heavy. It is fetched and built behind the first pages, a small piece at a time, so that no page ever waits for it but the door itself.
import { FILES, TEX, loadTextures, makeMaterials, closePictures, reopenPictures } from './kit.js';
import { buildWorld, W } from './world.js';
import { initEngine, initLights, resize, camera, lights, render, pace } from './engine.js';
import { initGhost, initScare, G, M, faceTick, busy, torchOn } from './ghost.js';
import { E, queue, rest } from './state.js';
import * as Q from './game.js';
export { Q, W, G, M, resize, camera, lights, render, pace, faceTick, busy, torchOn };
export const PIECES = FILES.length + 1 + 6 + 12; // pictures, her face, rooms, first looks
// what is written on the walls and wheels is drawn once, so its letters must be here first; after six seconds the phone's own letters will do
const letters = async () => { const l = document.getElementById('fonts'); if (l?.media === 'print') await new Promise((r) => { l.addEventListener('load', r); l.addEventListener('error', r); }); await Promise.all([['400 40px "Tiro Telugu"', 'నీలవేణి ౦౧౨'], ['400 40px "Ramaraja"', 'ఆఖరి గడప'], ['800 16px "Anek Telugu"', 'తలుపు'], ['400 16px "Anek Telugu"', 'తలుపు']].map(([f, s]) => document.fonts.load(f, s).catch(() => 0))); };
// `one` is called PIECES times. `stop` says the player has left
export async function build(canvas, scare, one, stop) {
  initEngine(canvas); await Promise.all([Promise.race([letters(), new Promise((r) => setTimeout(r, 6000))]), loadTextures(E.aniso, one), queue([() => initScare(scare)], one)]); if (stop()) return;
  makeMaterials(); await rest(); await buildWorld(async () => { one(); await rest(); }); if (stop()) return; initLights(W.scene); initGhost(W.scene); await warm(one, stop);
}
// every picture is handed over and every shader made before the first step, so no scare arrives as a stutter
let maps = new Set();
async function warm(one, stop) {
  for (const r of Object.values(W.rooms)) r.visible = true; W.niche.visible = true; G.show('g_stand', 0, 0, 0); M.show('g_stand', 0, 0, 0); E.cam.layers.enable(1); W.syl4.material.opacity = .01;
  maps = new Set(Object.values(TEX)); W.scene.traverse((o) => { for (const m of [o.material ?? []].flat()) for (const k of ['map', 'normalMap', 'bumpMap', 'emissiveMap', 'alphaMap']) if (m[k]?.image) maps.add(m[k]); });
  let t0 = performance.now(), n = 0; for (const x of maps) { E.r.initTexture(x); if (performance.now() - t0 > 14) { await rest(); if (stop()) return; t0 = performance.now(); } if (++n % 24 === 0 && n <= 96) one(); } for (; n < 96; n += 24) one();
  // made for the picture they are drawn into, not for the screen: the two need different ones
  E.r.setRenderTarget(E.main); let made; try { made = E.r.compileAsync(W.scene, E.cam); } catch { E.r.compile(W.scene, E.cam); } E.r.setRenderTarget(null); one(); await made?.catch(() => 0); await rest(); one();
  for (const [x, y, z, w] of [[0, 1.6, 8, 0], [0, 1.6, 3, 0], [-6, 1.6, 0, 1.5], [6, 1.6, 2, -1.5], [.7, 1.6, -10, 0], [-5, -1.6, -16, 0]]) { if (stop()) return; E.cam.position.set(x, y, z); E.cam.rotation.set(0, w, 0); E.cam.updateMatrixWorld(true); render(W.scene, 0); one(); await rest(); } E.cam.layers.disable(1); G.hide(); M.hide(); W.niche.visible = false; W.syl4.material.opacity = 0; closePictures();
}
// a phone may take the 3D screen away while the page is out of sight; the pictures are fetched again before anything is drawn on the new one
export function watchLoss(canvas) { canvas.addEventListener('webglcontextlost', () => { E.lost = true; }); canvas.addEventListener('webglcontextrestored', async () => { await reopenPictures(); for (const x of maps) x.needsUpdate = true; E.lost = false; }); }
