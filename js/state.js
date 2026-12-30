// What the first screen and the house behind it both need, and nothing heavy: the first screen must open at once.
export const E = { cam: null, exposure: 1, fear: 0, near: 4, calm: false, t: 0, small: matchMedia('(pointer:coarse)').matches };
export const P = { x: 0, y: 0, z: 7.7, yaw: 0, pitch: 0, roll: 0, push: 0, path: null, step: 0, still: 0, keys: {}, room: 'porch', torch: 1, tk: 1, candle: 0, ck: 0, sens: 1, aim: { x: 0, y: 0 }, frozen: 0 };
export const KEY = 'aakhari-gadapa-1';
export const saved = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s?.v === 1 && s.stage === 'play' ? s : null; } catch { return null; } }; export const wipe = () => { try { localStorage.removeItem(KEY); } catch { /* nothing kept */ } };
// one line of downloads, a few at a time, in the order they will be needed. A thing that fails is asked for once more
const line = [], MANY = 6; let out = 0; const pump = () => { while (out < MANY && line.length) { out++; line.shift()().finally(() => { out--; pump(); }); } };
export const queue = (jobs, onOne, first) => { const all = jobs.map((job) => new Promise((ok) => { const go = () => job().catch(job).catch((e) => console.warn('load', e.message)).then(() => { onOne?.(); ok(); }); first ? line.unshift(go) : line.push(go); })); pump(); return Promise.all(all); };
// Between two pieces of heavy work the page gets a whole frame, and while a finger is on the glass the work waits (never longer than a second and a half).
// `hurry` is set when the player has nothing to do but wait for the house.
export const turn = { hurry: false }; let slice = 0, hand = -1e9; for (const n of ['pointerdown', 'touchmove', 'wheel', 'keydown', 'input']) globalThis.addEventListener?.(n, () => { hand = performance.now(); }, { capture: true, passive: true });
const frame = () => new Promise((r) => { if (document.hidden) return void setTimeout(r, 0); let on = true; const go = () => { if (!on) return; on = false; clearTimeout(k); setTimeout(r, 0); }, k = setTimeout(go, 150); requestAnimationFrame(go); });
export const rest = async (now) => { const n = performance.now(); if (!now && n - slice < (turn.hurry ? 40 : 6)) return; do await frame(); while (!turn.hurry && performance.now() - hand < 300 && performance.now() - n < 1500); slice = performance.now(); };
