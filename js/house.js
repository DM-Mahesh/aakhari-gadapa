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
  makeMaterials(); await rest(); await buildWorld(async () => { one(); await rest(); }); if (stop()) return; initLights(W.scene); await rest(); initGhost(W.scene); await warm(one, stop);
}
// every picture is handed over and every shader made before the first step, so no scare arrives as a stutter
let maps = new Set();
async function warm(one, stop) {
  for (const r of Object.values(W.rooms)) r.visible = true; W.niche.visible = true; G.show('g_stand', 0, 0, 0); M.show('g_stand', 0, 0, 0); E.cam.layers.enable(1); W.syl4.material.opacity = .01;
  maps = new Set(Object.values(TEX)); W.scene.traverse((o) => { for (const m of [o.material ?? []].flat()) for (const k of ['map', 'normalMap', 'bumpMap', 'emissiveMap', 'alphaMap']) if (m[k]?.image) maps.add(m[k]); });
  let n = 0; for (const x of maps) { await rest(true); if (stop()) return; E.r.initTexture(x); if (++n % 24 === 0 && n <= 96) one(); } for (; n < 96; n += 24) one();
  // shaders are made for the picture they are drawn into, not for the screen: the two need different ones. One material at a time
  const all = [], seen = new Set(), made = []; W.scene.traverse((o) => { if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && o.visible) all.push([o, o.layers.mask, o.frustumCulled]); });
  for (const [o] of all) { const m = o.material, k = [m].flat().map((x) => x.uuid).join() + o.type + !!o.receiveShadow + Object.keys(o.geometry?.attributes || {}); if (seen.has(k)) continue; seen.add(k); await rest(); if (stop()) return; E.r.setRenderTarget(E.main); try { made.push(E.r.compileAsync(o, E.cam, W.scene)); } catch { E.r.compile(o, E.cam, W.scene); } E.r.setRenderTarget(null); } one(); await Promise.all(made).catch(() => 0); await rest(true); one();
  // then every thing is drawn once, a few at a time, in one corner of the picture: the 3D screen has it all before the first step and never had to stop for it
  const mk = E.main; mk.scissorTest = true; mk.scissor.set(0, 0, 8, 8); const back = () => { for (const [o, m, f] of all) { o.layers.mask = m; o.frustumCulled = f; } }; for (const [o] of all) o.layers.mask = 0;
  for (let i = 0; i < all.length; i += 4) { await rest(true); if (stop()) { back(); return; } const some = all.slice(i, i + 4); for (const [o, m] of some) { o.layers.mask = m; o.frustumCulled = false; } E.r.setRenderTarget(mk); E.r.render(W.scene, E.cam); E.r.setRenderTarget(null); for (const [o] of some) o.layers.mask = 0; } back();
  for (const [x, y, z, w] of [[0, 1.6, 3, 0], [-6, 1.6, 0, 1.5], [6, 1.6, 2, -1.5], [.7, 1.6, -10, 0], [-5, -1.6, -16, 0], [0, 1.6, 8, 0]]) { await rest(true); if (stop()) return; if (z === 8) { mk.scissorTest = false; mk.scissor.set(0, 0, mk.width, mk.height); } E.cam.position.set(x, y, z); E.cam.rotation.set(0, w, 0); E.cam.updateMatrixWorld(true); render(W.scene, 0); one(); } E.cam.layers.disable(1); G.hide(); M.hide(); W.niche.visible = false; W.syl4.material.opacity = 0; closePictures();
}
// a phone may take the 3D screen away while the page is out of sight; the pictures are fetched again before anything is drawn on the new one
export function watchLoss(canvas) { canvas.addEventListener('webglcontextlost', () => { E.lost = true; }); canvas.addEventListener('webglcontextrestored', async () => { await reopenPictures(); for (const x of maps) x.needsUpdate = true; E.lost = false; }); }
