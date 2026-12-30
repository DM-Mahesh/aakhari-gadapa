// The walking lesson: a hand on the control itself, one thing at a time, and the next only when this one has been done.
// What a player can already do is remembered on this phone, so nobody is taught twice; and nothing here ever stops the game.
import { t } from './text.js';
import { $, uncoach } from './ui.js';
import { P } from './state.js';
import { A } from './audio.js';
const ALL = ['f', 'b', 'l'], TEXT = { f: 'learnF', b: 'learnB', l: 'learnL' }; export const lesson = { v: false };
let can = { f: 0, b: 0, l: 0, n: 0 }, keep = () => 0, todo = [], now = null, ok = 0, wait = 0, then = null, ups = [], used = -1e9;
const touch = () => document.body.classList.contains('touch'), box = () => $('learn'), hide = () => { box().hidden = true; $('stick').classList.remove('f', 'b'); lesson.v = false; };
export const init = (known, save) => { Object.assign(can, known); keep = () => save({ ...can }); };
// `again`: everything from the beginning, because the player asked for it. `f` is called when there is nothing (more) to teach
export function start(again, f, delay = 1.2) { if (again) can = { ...can, f: 0, b: 0, l: 0 }; todo = ALL.filter((k) => can[k] < 1); now = null; ok = 0; wait = delay; then = f || null; hide(); }
export const stop = () => { todo = []; now = null; hide(); }, skip = () => { for (const k of ALL) can[k] = 1; keep(); const f = then; then = null; stop(); f?.(); };
export function words() { $('learnNo').textContent = t('learnNo'); if (now) $('learnT').textContent = ok > 0 ? t('learnOk') : t(TEXT[now] + (touch() ? '' : 'M')); }
function show() { const e = box(); uncoach(); e.dataset.s = now; e.classList.toggle('ok', ok > 0); e.hidden = false; lesson.v = true; $('stick').classList.toggle('f', now === 'f' && !ok); $('stick').classList.toggle('b', now === 'b' && !ok); $('learnD').innerHTML = ALL.map((k) => `<i class="${can[k] >= 1 ? 'on' : k === now ? 'at' : ''}"></i>`).join(''); words(); }
const add = (k, v) => { if (can[k] >= 1) return; can[k] = Math.min(1, can[k] + v); if (can[k] >= 1) { keep(); if (now === k) { ok = .9; show(); A.play('keys', { vol: .35, dry: true }); } } };
// every frame. `free`: nothing else is going on, so there is room for a lesson
export function tick(dt, free) {
  const y = P.stick?.y || 0; if (Math.abs(y) > .3 || P.keys.f || P.keys.b || Math.abs(P.push) > .2) { used = performance.now(); ups = []; }
  if (y > .3 || P.keys.f || P.push > .2) add('f', dt / .4); else if (y < -.3 || P.keys.b || P.push < -.2) add('b', dt / .35);
  if (!free) { if (lesson.v) hide(); if (now) wait = Math.max(wait, .6); return; } if ((wait -= dt) > 0) return;
  if (ok > 0) { if (!lesson.v) show(); if ((ok -= dt) > 0) return; ok = 0; now = null; }
  if (now) { if (!lesson.v) show(); return; }
  todo = todo.filter((k) => can[k] < 1); if (todo.length) { now = todo[0]; show(); return; } if (lesson.v) hide(); if (then) { const f = then; then = null; f(); }
}
// a finger drawn over the picture: sideways turns the eyes. Outside, a finger going up was a step; here it is not, so the one who goes on doing that is shown the control
export const drag = (dx) => add('l', Math.abs(dx) / 110);
export function swiped(dx, dy) { const n = performance.now(); if (Math.abs(dy) < 60 || Math.abs(dy) < Math.abs(dx) * 1.6 || n - used < 12000) return; ups = ups.filter((x) => n - x < 9000); ups.push(n); if (ups.length < (can.f < 1 ? 2 : 3) || can.n > 2 || now === 'f') return; ups = []; can.n++; can.f = 0; keep(); todo = ['f', ...todo.filter((k) => k !== 'f')]; now = null; ok = wait = 0; }
