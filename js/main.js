// Starts everything: loads, opens the gate, listens to hands, draws the frames.
import { THREE, loadTextures, makeMaterials, FILES, TEX } from './kit.js';
import { buildWorld, W } from './world.js';
import { E, initEngine, initLights, resize, camera, lights, render, pace } from './engine.js';
import { A, SFX } from './audio.js';
import { initGhost, initScare, G, M, faceTick, busy, torchOn } from './ghost.js';
import { loadApproach, startApproach, tickApproach, pushApproach, approaching } from './approach.js';
import * as U from './ui.js';
import { t, setLang, lang } from './text.js';
import { stopTitle, drawTitle } from './title.js';
import { VERSION } from './legal.js';
import { initCheck, check } from './check.js';
import * as Q from './game.js';
const { $ } = U, P = Q.P, OPT = 'aakhari-gadapa-opt'; let opt = { music: 80, sfx: 100, sens: 100, bright: 100, calm: matchMedia('(prefers-reduced-motion:reduce)').matches, guide: true, lang: 'te' }; try { Object.assign(opt, JSON.parse(localStorage.getItem(OPT)) || {}); } catch { /* defaults */ }
const keepOpt = () => { try { localStorage.setItem(OPT, JSON.stringify(opt)); } catch { /* not kept */ } };
const applyOpt = () => { A.setVol('music', opt.music / 100); A.setVol('sfx', opt.sfx / 100); P.sens = opt.sens / 100; E.exposure = opt.bright / 100; E.calm = opt.calm; $('vMusic').value = opt.music; $('vSfx').value = opt.sfx; $('vSens').value = opt.sens; $('vBright').value = opt.bright; $('vCalm').checked = $('dCalmV').checked = $('qCalmV').checked = opt.calm; $('vGuide').checked = Q.guideOn.v = opt.guide; };
const touchy = () => { if (!document.body.classList.contains('touch')) { document.body.classList.add('touch'); U.words(); } }; if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch'); addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') touchy(); }, true);
let ready = false, playing = false, last = 0;
const total = FILES.length + SFX.length + 7; let got = 0; const one = () => { got++; const k = Math.min(1, got / total); U.gadapa($('loader'), 11, Math.floor(k * 11)); $('loader').setAttribute('aria-valuenow', Math.round(k * 100)); };

let kept = null; // the night in progress, handed over when a new version of the page loads
async function boot(d) { kept = d?.v === 1 && d.stage === 'play' ? d : null;
  setLang(opt.lang); U.words(); $('iGo').textContent = t('loading'); U.gadapa($('loader'), 11, 0);
  try { initEngine($('view')); } catch { $('iWarn').textContent = t('noGL'); $('iGo').hidden = true; return; }
  applyOpt(); const fonts = Promise.all([['400 40px "Tiro Telugu"', 'నీలవేణి ౦౧౨'], ['400 40px "Ramaraja"', 'ఆఖరి గడప'], ['400 40px "Gurajada"', 'ఆఖరి గడప'], ['800 16px "Anek Telugu"', 'తలుపు'], ['400 16px "Anek Telugu"', 'తలుపు']].map(([f, s]) => document.fonts.load(f, s).catch(() => 0)));
  fonts.then(() => { if (!$('intro').hidden) drawTitle($('iName')); });
  await Promise.all([Promise.race([fonts, new Promise((r) => setTimeout(r, 6000))]), loadTextures(E.aniso, E.small, one), loadApproach(one), initScare($('scare')).then(one), A.load(SFX, 'assets/sfx/', one)]);
  makeMaterials(); buildWorld(); initLights(W.scene); initGhost(W.scene); await warm(); one(); ready = true; U.gadapa($('loader'), 11, 11);
  const s = Q.saved() || kept; $('iGo').disabled = false; $('iGo').textContent = t(s ? 'cont' : 'go'); $('iNew').hidden = !s; $('iGo').onclick = () => dealFirst(s); $('iNew').onclick = () => dealFirst(null, true);
}
// compile every shader and upload every picture before the first step, so no scare arrives as a stutter
async function warm() { for (const r of Object.values(W.rooms)) r.visible = true; W.niche.visible = true; for (const n of ['g_stand', 'g_back', 'g_reach', 'g_sit', 'g_half', 'g_free']) E.r.initTexture(TEX[n]); for (const x of Object.values(TEX)) E.r.initTexture(x); G.show('g_stand', 0, 0, 0); M.show('g_stand', 0, 0, 0); E.cam.layers.enable(1); W.syl4.material.opacity = .01; try { await E.r.compileAsync(W.scene, E.cam); } catch { E.r.compile(W.scene, E.cam); }
  for (const [x, y, z, w] of [[0, 1.6, 8, 0], [0, 1.6, 3, 0], [-6, 1.6, 0, 1.5], [6, 1.6, 2, -1.5], [.7, 1.6, -10, 0], [-5, -1.6, -16, 0]]) { E.cam.position.set(x, y, z); E.cam.rotation.set(0, w, 0); E.cam.updateMatrixWorld(true); render(W.scene, 0); await new Promise((r) => setTimeout(r)); } E.cam.layers.disable(1); G.hide(); M.hide(); W.niche.visible = false; W.syl4.material.opacity = 0; }
// ---- before the house: who must not come and what is agreed, then headphones and lights, then once more: are you sure? No other way leads in.
// The storyteller's voice reads each screen. The first tap also lets the sound start.
let voice = null, tale = 0; const tell = (n, wait, then) => { voice?.stop(.25); voice = null; const me = ++tale; let tries = 0; const go = () => { if (me !== tale) return; const f = lang === 'te' ? n : n + '_en'; if (!A.buf[f]) { if (tries++ < 60) setTimeout(go, 150); return; } voice = A.play(f, { vol: 1.05, dry: true }); then?.(me); }; setTimeout(go, wait); }, hushTale = () => { tale++; voice?.stop(.25); voice = null; };
const shut = (id, sec) => { const e = $(id); e.classList.add('gone'); setTimeout(() => { e.hidden = true; e.classList.remove('gone'); }, sec * 1000); };
const SAID = { te: [5.1, 6.7, 8.3, 9.4, 13.3, 13.3, 17], en: [5.4, 7, 8.5, 9.9, 13.4, 13.4, 17.2] };
function dealFirst(s, fresh) {
  A.start(); applyOpt(); const d = $('deal'), go = $('dGo'), ks = ['k1', 'k2', 'k3'].map($), need = $('dNeed'); d.hidden = false; d.scrollTop = 0; ks.forEach((k) => { k.checked = false; });
  const look = () => { const all = ks.every((k) => k.checked); go.disabled = !all; need.style.visibility = all ? 'hidden' : ''; }; ks.forEach((k) => { k.onchange = look; }); look();
  // each line lights up as the voice names it
  d.speak = () => tell('v_deal', 500, (me) => { const rows = [...$('dList').children, $('dGhost')], at = SAID[lang]; rows.forEach((r, i) => { r.classList.remove('said'); setTimeout(() => { if (me === tale) r.classList.add('said'); }, at[i] * 1000); setTimeout(() => r.classList.remove('said'), (i < 4 ? at[i + 1] ?? 13 : at[6]) * 1000); }); }); d.speak();
  $('dNo').onclick = () => { hushTale(); d.hidden = true; $('iGo').focus({ preventScroll: true }); };
  go.onclick = () => { if (!ks.every((k) => k.checked)) return; hushTale(); opt.agreed = { v: VERSION, at: new Date().toISOString() }; keepOpt(); d.hidden = true; warnFirst(s, fresh); };
}
function warnFirst(s, fresh) {
  const w = $('warn'), go = $('wGo'); let on = true, wh = []; go.disabled = true; w.hidden = false; w.scrollTop = 0;
  tell('v_warn', 600, (me) => setTimeout(() => { if (me !== tale || !on || !A.buf.whispers) return; wh = [[-.7, 0], [.7, 2]].map(([x, delay], i) => A.play('whispers', { vol: .75, pos: { x, y: 0, z: -.1 }, ref: .8, dur: 1.7, offset: i * 1.8, delay, dry: true })); }, (A.buf[lang === 'te' ? 'v_warn' : 'v_warn_en'].duration - .25) * 1000));
  const wait = setTimeout(() => { go.disabled = false; go.focus({ preventScroll: true }); }, 3200);
  const leave = (then) => { if (!on) return; on = false; clearTimeout(wait); hushTale(); wh.forEach((x) => x?.stop(.15)); then(); };
  go.onclick = () => leave(() => sureFirst(s, fresh)); $('wNo').onclick = () => leave(() => { w.hidden = true; $('iGo').focus({ preventScroll: true }); });
}
function sureFirst(s, fresh) {
  const q = $('sure'), yes = $('sYes'); let on = true; yes.disabled = true; q.hidden = false; tell('v_sure', 350); const wait = setTimeout(() => { yes.disabled = false; $('sNo').focus({ preventScroll: true }); }, 1600);
  const leave = (then) => { if (!on) return; on = false; clearTimeout(wait); hushTale(); then(); }; $('sNo').onclick = () => leave(() => { q.hidden = true; $('warn').hidden = true; $('iGo').focus({ preventScroll: true }); });
  yes.onclick = () => leave(() => { if (fresh) Q.wipe(); $('warn').hidden = true; shut('sure', 1.3); enter(s); });
}
function enter(s) {
  A.start(); applyOpt(); stopTitle(); shut('intro', 1.7); try { document.documentElement.requestFullscreen && E.small && document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => 0); } catch { /* stays in the page */ }
  if (s) { Q.restore(s); play(); return; } startApproach(() => { U.fade(1, 0); Q.begin(); play(); teach(); pts.clear(); g = null; arrived = performance.now(); }); setTimeout(() => { if (approaching()) A.play('v_intro', { vol: .95, dry: true }); }, 1500); }
// one thing at a time, and the next only when the last has been done
function teach() { const T = document.body.classList.contains('touch'), a = { x: P.x, z: P.z }, y = P.yaw, h = P.pitch; const wait = (k, done, then, max = 14) => { if (Q.F || U.ui.open || busy()) return void setTimeout(() => wait(k, done, then, max), 500); U.coach(k, max); const t0 = performance.now(), i = setInterval(() => { if (done() || performance.now() - t0 > max * 1000) { clearInterval(i); U.uncoach(); setTimeout(then, 700); } }, 200); };
  setTimeout(() => wait('cGoal', () => false, () => wait(T ? 'cWalkT' : 'cWalkM', () => Math.hypot(P.x - a.x, P.z - a.z) > .7, () => T ? wait('cPitch', () => Math.abs(P.yaw - y) + Math.abs(P.pitch - h) > .5, () => U.coach('cTap', 8), 10) : U.coach('cTap', 8)), 7), 2600); }
function play() { playing = true; $('hud').hidden = false; $('bTorch').classList.add('on'); Q.bagUI(); $('view').focus({ preventScroll: true }); }

// ---- the loop
export function step(dt, now, blind) { if (approaching()) { tickApproach(dt); A.tick(); return; } if (!playing || Q.hold.v || U.ui.open === 'check') return; Q.tick(dt); camera(dt, Q.pose, Q.debug.time()); lights(dt, { torch: P.tk, candle: P.ck, close: !!Q.F, aim: P.aim, near: Q.nearest(), time: Q.debug.time() }); torchOn(P.tk, P.ck); G.tick(dt); M.tick(dt); A.ear(E.cam.position, Q.pose.yaw, Q.pose.pitch); E.beat = A.tick(); const cover = faceTick(dt); if (!cover && !blind) { E.out.uniforms.ex.value = E.exposure; const x = E.exposure; E.exposure = x * (1 - (E.beat || 0) * E.fear * .16); render(W.scene, now); E.exposure = x; } }
// out of the game altogether: sound off, screen given back, nothing left running. No scare on this way.
let gone = false; const leaveGame = () => { if (gone) return; hushTale(); Q.save(); gone = true; playing = false; P.keys = {}; A.mute(true); setTimeout(() => A.sleep(true), 900); try { if (document.fullscreenElement) document.exitFullscreen().catch(() => 0); } catch { /* was not full screen */ } U.hideAll(true); $('oP').textContent = t(Q.saved() ? 'oSaved' : 'oNone'); $('out').hidden = false; $('oH').focus({ preventScroll: true }); }; Q.hold.exit = leaveGame;
let paused = false; function frame(ms) { requestAnimationFrame(frame); const now = ms / 1000, d = now - last; last = now; if (!ready || paused || gone || document.hidden) return; step(Math.min(.05, Math.max(.001, d)), now); if (playing) pace(d * 1000); }
requestAnimationFrame(frame);

// ---- hands
let arrived = -1e9; // swipes that were still walking must not turn the eyes to the floor
const pts = new Map(); let g = null; const nd = (e) => [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2], stage = (e) => e.target === $('view') || e.target === $('approach');
addEventListener('pointerdown', (e) => { if (!stage(e) || e.button > 0) return; pts.set(e.pointerId, e); const [x, y] = nd(e); g = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, ax: null, t: performance.now(), n: pts.size, touch: e.pointerType === 'touch' }; if (Q.F?.to && pts.size === 1) { Q.F.down?.(x, y, Q.pickAt(x, y)); g.focus = true; } try { e.target.setPointerCapture(e.pointerId); } catch { /* fine */ } });
addEventListener('pointermove', (e) => { const [x, y] = nd(e); if (e.pointerType === 'mouse') { P.aim.x = x; P.aim.y = y; P.mx = x; P.my = y; } if (!g || !pts.has(e.pointerId)) return; pts.set(e.pointerId, e); const dx = e.clientX - g.x, dy = e.clientY - g.y; g.x = e.clientX; g.y = e.clientY; const tx = e.clientX - g.sx, ty = e.clientY - g.sy; if (!g.ax && Math.hypot(tx, ty) > 8) g.ax = Math.abs(tx) > Math.abs(ty) ? 'x' : 'y';
  if (approaching()) { pushApproach(-dy * 2.4); return; } if (g.focus) { if (g.ax) Q.F?.move?.(x, y, Q.pickAt(x, y)); return; } if (!g.ax || U.ui.open || performance.now() - arrived < 1800) return; const k = .0048 * P.sens * (innerWidth < 700 ? 1.25 : 1);
  if (pts.size > 1) g.n = 2; if (!g.touch) { P.yaw += dx * k; P.pitch = Math.max(-1.1, Math.min(1.1, P.pitch + dy * .003)); } else { P.yaw += dx * k; P.pitch = Math.max(-1.15, Math.min(1.1, P.pitch + dy * .0042 * P.sens)); } if (Q.S.stage === 'porch') P.pitch = Math.max(-.32, P.pitch); P.yawTo = P.pitchTo = undefined; P.lookT = Q.debug.time(); });
const stk = $('stick'); let sid = null; const stickTo = (e) => { const b = stk.getBoundingClientRect(), R = b.width / 2, x = (e.clientX - b.left - R) / (R * .72), y = (e.clientY - b.top - R) / (R * .72), n = Math.max(1, Math.hypot(x, y)); const X = x / n, Y = y / n; stk.firstElementChild.style.transform = `translate(${X * R * .62}px,${Y * R * .62}px)`; const dz = (v) => Math.abs(v) < .16 ? 0 : (v - Math.sign(v) * .16) / .84; P.stick = { x: dz(X), y: -dz(Y) }; }, stickOff = (e) => { if (e && e.pointerId !== sid) return; sid = null; P.stick = null; stk.classList.remove('on'); stk.firstElementChild.style.transform = ''; };
stk.addEventListener('pointerdown', (e) => { if (sid !== null) return; sid = e.pointerId; try { stk.setPointerCapture(sid); } catch { /* fine */ } stk.classList.add('on'); stickTo(e); e.preventDefault(); }); stk.addEventListener('pointermove', (e) => { if (e.pointerId === sid) stickTo(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) stk.addEventListener(n, stickOff); addEventListener('blur', () => stickOff());
const upp = (e) => { if (!pts.delete(e.pointerId) || !g) return; const [x, y] = nd(e); if (g.focus) Q.F?.up?.(); if (e.type === 'pointerup' && !g.ax && g.n === 1 && performance.now() - g.t < 600 && playing && !approaching()) { if (g.touch) { P.mx = 0; P.my = 0; } Q.tap(x, y); } if (e.type === 'pointerup' && !g.ax && approaching()) pushApproach(300); if (!pts.size) g = null; }; addEventListener('pointerup', upp); addEventListener('pointercancel', upp);
addEventListener('wheel', (e) => { if (!stage(e) && !e.target.closest?.('#hud,#walkText')) return; e.preventDefault(); const m = e.deltaMode === 1 ? 32 : 1, dy = e.deltaY * m, dx = e.deltaX * m; if (approaching()) { pushApproach(dy); return; } if (Q.F || U.ui.open) return; P.push = Math.max(-1.8, Math.min(1.8, P.push + dy * .0038)); P.yaw -= dx * .0016; }, { passive: false });
const KEYS = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', KeyD: 'r', ShiftLeft: 'run' }; let turn = 0;
addEventListener('keydown', (e) => { if (gone) return; if (e.code === 'Escape') { if (!$('legal').hidden) { $('legal').hidden = true; return; } for (const [a, b] of [['sure', 'sNo'], ['warn', 'wNo'], ['deal', 'dNo']]) if (!$(a).hidden && !$(a).classList.contains('gone')) { $(b).click(); return; } if (U.ui.open === 'check') return; if (U.ui.open && !['choice', 'check'].includes(U.ui.open)) U.hideAll(); else if (Q.F) Q.unfocus(); else if (playing) openMenu(); return; } if (approaching()) { if (['ArrowDown', 'ArrowUp', 'KeyW', 'Space', 'PageDown'].includes(e.code)) { pushApproach(130); e.preventDefault(); } return; } if (!playing || U.ui.open) return; if (KEYS[e.code]) { P.keys[KEYS[e.code]] = true; e.preventDefault(); } if (e.code === 'ArrowLeft') turn = 1; if (e.code === 'ArrowRight') turn = -1; if (e.repeat) return; if (e.code === 'KeyF') Q.toggleTorch(); if (e.code === 'KeyC') Q.toggleCandle(); if (e.code === 'KeyJ') openBook(); if (e.code === 'KeyH') Q.hint(); if (e.code === 'KeyE' || e.code === 'Enter' && document.activeElement === $('view')) Q.F ? Q.focusDo() : Q.act(); });
addEventListener('keyup', (e) => { if (KEYS[e.code]) P.keys[KEYS[e.code]] = false; if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') turn = 0; }); addEventListener('blur', () => { P.keys = {}; turn = 0; }); setInterval(() => { if (turn && !Q.F) P.yaw += turn * .032 * P.sens; }, 16);
let rs; addEventListener('resize', () => { if (ready) resize(); clearTimeout(rs); rs = setTimeout(() => { if (!$('intro').hidden && !$('intro').classList.contains('gone')) drawTitle($('iName')); }, 200); }); addEventListener('contextmenu', (e) => { if (stage(e)) e.preventDefault(); });
let left = 0; const title = document.title; document.addEventListener('visibilitychange', () => { if (gone) return; if (document.hidden) { left = performance.now(); if (playing) document.title = t('away'); Q.save(); A.sleep(true); } else { document.title = title; A.sleep(false); if (playing) Q.returned((performance.now() - left) / 1000); } }); addEventListener('pagehide', () => Q.save());

// ---- buttons
const openMenu = () => { P.push = 0; $('mReset').textContent = t('mReset'); $('mReset').dataset.sure = ''; $('mFlee').hidden = Q.S.stage !== 'play'; U.show('menu'); }, openBook = () => { $('bBook').querySelector('b').hidden = true; U.book(Q.S, Q.crossed(), { canHeat: !!P.candle, heat: () => { U.hideAll(true); U.sheet('letter', { heated: Q.S.done.heat, canHeat: true, onHeat: () => { Q.S.done.heat = 1; Q.S.syl[0] = 1; Q.save(); } }); } }); };
$('bTorch').onclick = Q.toggleTorch; $('bCandle').onclick = Q.toggleCandle; $('bAsk').onclick = Q.hint; $('bBook').onclick = openBook; $('bMenu').onclick = openMenu; $('act').onclick = Q.act; $('fDo').onclick = Q.focusDo; $('fBack').onclick = Q.unfocus; $('goal').onclick = Q.showWay; $('lClose').onclick = () => { $('legal').hidden = true; }; $('sClose').onclick = $('bookClose').onclick = $('mClose').onclick = () => U.hideAll(); for (const id of ['sheet', 'book', 'menu']) $(id).addEventListener('click', (e) => { if (e.target.id === id) U.hideAll(); });
$('mHow').onclick = () => { U.hideAll(); teach(); }; $('mFlee').onclick = Q.flee; $('mExit').onclick = $('walkOut').onclick = leaveGame; $('oBack').onclick = () => location.reload(); $('mReset').onclick = (e) => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = t('mResetSure'); return; } Q.S.stage = 'gone'; Q.wipe(); location.reload(); };
const toLang = (l) => { if (l === lang) return; U.useLang(l); opt.lang = l; keepOpt(); $('iGo').textContent = t(!ready ? 'loading' : Q.saved() ? 'cont' : 'go'); if (playing) { Q.bagUI(); Q.regoal(); } if (!$('deal').hidden) $('deal').speak(); }; $('mLang').onclick = () => toLang(lang === 'te' ? 'en' : 'te'); document.querySelectorAll('.lang button').forEach((b) => { b.onclick = () => toLang(b.dataset.l); });
for (const [id, k] of [['vMusic', 'music'], ['vSfx', 'sfx'], ['vSens', 'sens'], ['vBright', 'bright']]) $(id).oninput = (e) => { opt[k] = +e.target.value; applyOpt(); keepOpt(); }; for (const id of ['vCalm', 'dCalmV', 'qCalmV']) $(id).onchange = (e) => { opt.calm = e.target.checked; applyOpt(); keepOpt(); if (U.ui.open === 'check') A.low(true); };
initCheck(); Q.care.ask = () => { P.push = 0; P.path = null; P.keys = {}; turn = 0; stickOff(); Q.save(); check({ speak: () => tell('v_check', 500), on: () => { hushTale(); Q.carryOn(); $('view').focus({ preventScroll: true }); }, stop: leaveGame }); }; $('vGuide').onchange = (e) => { opt.guide = e.target.checked; applyOpt(); keepOpt(); };
try { window.claude?.hot?.snapshot?.(() => Q.snapshot()); } catch { /* not inside claude.ai */ }
if (/[?&#]dev/.test(location.href)) window.__g = { ...Q.debug, Q, U, E, W, A, P, get G() { return G; }, get M() { return M; }, get angel() { return Q.debug.angel; }, step, pause: (v) => { paused = v; }, busy, begin: () => { A.start(); $('intro').hidden = true; Q.begin(); play(); } };
if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data);
