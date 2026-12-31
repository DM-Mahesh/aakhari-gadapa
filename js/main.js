// Opens the first page at once, fetches the house behind it, listens to hands, draws the frames.
// Nothing heavy is imported here: three.js and the house come through house.js, after the first page can be used.
import { E, P, saved, wipe, queue, rest, turn as load } from './state.js';
import { A, PAGES, WALK, HOUSE, LATE } from './audio.js';
import { loadApproach, readyApproach, startApproach, tickApproach, pushApproach, approaching } from './approach.js';
import * as U from './ui.js';
import { t, setLang, lang } from './text.js';
import { stopTitle, drawTitle } from './title.js';
import { VERSION } from './legal.js';
import { initCheck, check } from './check.js';
import * as V from './visit.js';
import { makeLive } from './live.js'; import { makeCard } from './card.js';
import * as Learn from './learn.js';
let H = null, Q = null, W = null; // the house, its game and its rooms, once they are here
const { $ } = U, OPT = 'aakhari-gadapa-opt'; let opt = { music: 80, sfx: 100, sens: 100, bright: 100, calm: matchMedia('(prefers-reduced-motion:reduce)').matches, guide: true, lang: 'te' }; try { Object.assign(opt, JSON.parse(localStorage.getItem(OPT)) || {}); } catch { /* defaults */ }
const keepOpt = () => { try { localStorage.setItem(OPT, JSON.stringify(opt)); } catch { /* not kept */ } };
const applyOpt = () => { A.setVol('music', opt.music / 100); A.setVol('sfx', opt.sfx / 100); P.sens = opt.sens / 100; E.exposure = opt.bright / 100; E.calm = opt.calm; $('vMusic').value = opt.music; $('vSfx').value = opt.sfx; $('vSens').value = opt.sens; $('vBright').value = opt.bright; $('vCalm').checked = $('dCalmV').checked = $('qCalmV').checked = opt.calm; $('vGuide').checked = opt.guide; if (Q) Q.guideOn.v = opt.guide; };
const touchy = () => { if (!document.body.classList.contains('touch')) { document.body.classList.add('touch'); U.words(); } }; if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch'); addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') touchy(); }, true);
let ready = false, playing = false, last = 0;

// ---- the first page: words, the name, a button that works
let kept = null; // the night in progress, handed over when a new version of the page loads
const before = () => saved() || kept, label = () => { const s = before(); if (trouble !== 'loadBad') $('iGo').textContent = t(s ? 'cont' : 'go'); $('iNew').hidden = !s || !!trouble; };
function boot(d) { kept = d?.v === 1 && d.stage === 'play' ? d : null;
  setLang(opt.lang); U.words(); U.gadapa($('loader'), 11, 11); applyOpt(); label(); const first = (f) => { const l = company(); if (l) l.ask(f); else f(); }; $('iGo').onclick = () => trouble ? location.reload() : first(() => dealFirst(before())); $('iNew').onclick = () => first(() => dealFirst(null, true)); $('iTop').hidden = $('mTop').hidden = !company(); drawTitle($('iName')); if (window.__tap) { window.__tap = 0; $('iGo').click(); }
  setTimeout(() => { const g = document.createElement('canvas').getContext('webgl2'); if (g) g.getExtension('WEBGL_lose_context')?.loseContext(); else fail('noGL'); }, 250);
  snd(PAGES(lang)); loadApproach(); snd(WALK); fetchHouse(); setTimeout(measure, 900); }

// ---- the house, behind it
const snd = (names, onOne, first) => queue(names.map((n) => () => A.get(n)), onOne, first);
let got = 0, total = 200, trouble = ''; const CODE = 12, far = () => ready ? 1 : Math.min(.99, got / total), one = () => { got++; waitTick(); };
async function fetchHouse() {
  try { H = await import('./house.js'); } catch (e) {
    console.warn('house', e.message);
    // in the seconds after a new version goes up, one old file can arrive among new ones: open the page again, once
    if (e instanceof SyntaxError && !going && performance.getEntriesByType('navigation')[0]?.type !== 'reload') { setTimeout(() => location.reload(), 2000); return; }
    return fail('loadBad'); }
  got = CODE; total = CODE + H.PIECES + HOUSE.length; let sounds; try { const built = H.build($('view'), $('scare'), one, () => gone); sounds = snd(HOUSE, one); await built; } catch (e) { console.warn('house', e); return fail(E.r ? 'loadBad' : 'noGL'); }
  await sounds; if (gone) return; Q = H.Q; W = H.W; wire(); applyOpt(); H.resize(); H.watchLoss($('view')); ready = true; document.documentElement.dataset.house = 'ready'; waitTick(); snd([...LATE, ...PAGES(lang === 'te' ? 'en' : 'te')]);
}
// something the game cannot go on without: said plainly, wherever the player is by now
function fail(k) { if (trouble || ready) return; trouble = k; $('iWarn').textContent = t(k); if (k === 'noGL') $('iGo').hidden = true; else $('iGo').textContent = t('reopen'); label(); if (going) { hushTale(); $('approach').hidden = $('walkText').hidden = true; A.mute(true); } if (going || !$('deal').hidden) waitPage(); }
// a page that says how far it is, for the one who is quicker than the house
let then = null; const waitPage = (f) => { then = f || then; load.hurry = true; $('wait').hidden = false; $('tAgain').hidden = trouble !== 'loadBad'; waitTick(); };
function waitTick() { if ($('wait').hidden) return; if (ready && then) { const f = then; then = null; load.hurry = false; shut('wait', .8); f(); return; } const n = Math.floor(far() * 100); $('tH').textContent = t(trouble ? 'waitBad' : 'waitH'); $('tP').textContent = trouble ? t(trouble) : t('waitP', n); $('tAgain').textContent = t('reopen'); U.gadapa($('wait').querySelector('.gadapa'), 11, trouble ? 0 : Math.floor(n * .11)); }
const whenReady = (f) => { if (ready) f(); else waitPage(f); };
// ---- before the house: who must not come and what is agreed, then headphones and lights, then once more: are you sure? No other way leads in.
// The storyteller's voice reads each screen. The first tap also lets the sound start.
let voice = null, tale = 0; const tell = (n, wait, then) => { voice?.stop(.25); voice = null; const me = ++tale; let tries = 0; const go = () => { if (me !== tale) return; const f = lang === 'te' ? n : n + '_en'; if (!A.buf[f]) { if (tries++ < 60) setTimeout(go, 150); return; } voice = A.play(f, { vol: 1.05, dry: true }); then?.(me); }; setTimeout(go, wait); }, hushTale = () => { tale++; voice?.stop(.25); voice = null; };
const shut = (id, sec) => { const e = $(id); e.classList.add('gone'); setTimeout(() => { e.hidden = true; e.classList.remove('gone'); }, sec * 1000); };
const SAID = { te: [5.1, 6.7, 8.3, 9.4, 13.3, 13.3, 17], en: [5.4, 7, 8.5, 9.9, 13.4, 13.4, 17.2] };
// Making the sound machine takes a slow phone a third of a second, so the page is shown first and the sound comes right behind it. Apple's phones want it inside the tap itself.
const APPLE = /iPhone|iPad|Macintosh/.test(navigator.userAgent), sound = () => { if (A.ctx || APPLE) return A.start(); requestAnimationFrame(() => setTimeout(() => { A.start(); applyOpt(); }, 30)); };
// The long pages of words are measured once behind the title, while nobody is touching anything, so that they open at once when they are asked for.
const measure = async () => { await document.fonts?.ready; for (const id of ['deal', 'warn', 'sure']) { const e = $(id); await rest(true); if (going || !$('deal').hidden || !$('warn').hidden || !e.hidden) return; e.style.cssText = 'visibility:hidden;pointer-events:none'; e.hidden = false; void e.offsetHeight; e.hidden = true; e.style.cssText = ''; } };
function dealFirst(s, fresh) {
  sound(); applyOpt(); const d = $('deal'), go = $('dGo'), ks = ['k1', 'k2', 'k3'].map($), need = $('dNeed'), nm = $('dName'); $('dWho').hidden = !V.COUNTS; nm.value = V.COUNTS ? opt.name || LV?.me()?.n || '' : ''; d.hidden = false; d.scrollTop = 0; ks.forEach((k) => { k.checked = false; });
  const look = d.look = () => { const all = ks.every((k) => k.checked), who = !V.COUNTS || V.named(nm.value); go.disabled = !(all && who); need.textContent = t(who ? 'dNeed' : all ? 'dNeedN' : 'dNeedB'); need.style.visibility = all && who ? 'hidden' : ''; }; ks.forEach((k) => { k.onchange = look; }); nm.oninput = look; nm.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); nm.blur(); } }; look();
  // each line lights up as the voice names it
  d.speak = () => tell('v_deal', 500, (me) => { const rows = [...$('dList').children, $('dGhost')], at = SAID[lang]; rows.forEach((r, i) => { r.classList.remove('said'); setTimeout(() => { if (me === tale) r.classList.add('said'); }, at[i] * 1000); setTimeout(() => r.classList.remove('said'), (i < 4 ? at[i + 1] ?? 13 : at[6]) * 1000); }); }); d.speak();
  $('dNo').onclick = () => { hushTale(); d.hidden = true; $('iGo').focus({ preventScroll: true }); };
  go.onclick = () => { if (!ks.every((k) => k.checked) || V.COUNTS && !V.named(nm.value)) return; hushTale(); opt.agreed = { v: VERSION, at: new Date().toISOString() }; if (V.COUNTS) { opt.name = V.tidy(nm.value); } keepOpt(); going = false; V.arrive(nm.value, lang, () => ({ stage: !going ? 0 : Q?.S.stage === 'play' ? 2 : 1, gates: going && Q ? Q.crossed() : 0 })); d.hidden = true; warnFirst(s, fresh); };
}
function warnFirst(s, fresh) {
  const w = $('warn'), go = $('wGo'); let on = true, wh = []; go.disabled = true; w.hidden = false; w.scrollTop = 0;
  tell('v_warn', 600, (me) => setTimeout(() => { if (me !== tale || !on || !A.buf.whispers) return; wh = [[-.7, 0], [.7, 2]].map(([x, delay], i) => A.play('whispers', { vol: .75, pos: { x, y: 0, z: -.1 }, ref: .8, dur: 1.7, offset: i * 1.8, delay, dry: true })); }, (A.buf[lang === 'te' ? 'v_warn' : 'v_warn_en'].duration - .25) * 1000));
  const wait = setTimeout(() => { go.disabled = false; go.focus({ preventScroll: true }); }, 2400);
  const leave = (then) => { if (!on) return; on = false; clearTimeout(wait); hushTale(); wh.forEach((x) => x?.stop(.15)); then(); };
  go.onclick = () => leave(() => sureFirst(s, fresh)); $('wNo').onclick = () => leave(() => { w.hidden = true; $('iGo').focus({ preventScroll: true }); });
}
function sureFirst(s, fresh) {
  const q = $('sure'), yes = $('sYes'); let on = true; yes.disabled = true; q.hidden = false; tell('v_sure', 350); if (!s) setTimeout(() => { if (on) readyApproach(); }, 400); const wait = setTimeout(() => { yes.disabled = false; $('sNo').focus({ preventScroll: true }); }, 1600);
  const leave = (then) => { if (!on) return; on = false; clearTimeout(wait); hushTale(); then(); }; $('sNo').onclick = () => leave(() => { readyApproach(false); q.hidden = true; $('warn').hidden = true; $('iGo').focus({ preventScroll: true }); });
  yes.onclick = () => leave(() => { if (fresh) { wipe(); kept = null; } $('warn').hidden = true; shut('sure', .6); enter(s); });
}
let going = false; // from the first step of the walk
// who else is in the house right now: shown only when nothing is happening, never over a paper, a puzzle or her
let LV = null, CARD = null; const company = () => { if (!V.COUNTS && !window.__live) return null; return LV ??= makeLive({ id: 'gadapa', L: (te, en) => lang === 'te' ? te : en, level: () => playing && Q ? Math.min(5, Q.crossed() + 1) : 0, word: (l) => lang === 'te' ? `${l}వ గడప` : `threshold ${l}`, zero: () => lang === 'te' ? 'ఇంటి బయట' : 'outside the house', score: () => playing && Q ? { s: Math.floor(Q.S.time), d: Q.S.ended ? 1 : 0, h: Q.S.hints } : null, host: () => $('hud'), quiet: () => !playing || gone || !Q || Q.hold.v || !!Q.F || !!U.ui.open || H.busy() || E.fear > .25 || !$('learn').hidden || $('coach').classList.contains('on') || $('say').classList.contains('on'), onOpen: () => { if (playing && !gone && !U.ui.open && $('end').hidden) openMenu(); } }); };
const goHome = (e) => { e.preventDefault(); if (going && !gone) { Q?.save(); V.ended('exit'); } gone = true; location.href = U.HOME; };
function enter(s) {
  going = true; company(); A.start(); applyOpt(); stopTitle(); shut('intro', 1.7); try { document.documentElement.requestFullscreen && E.small && document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => 0); } catch { /* stays in the page */ }
  if (s) { whenReady(() => { Q.restore(s); play(); Learn.start(false, null, 3); V.tellNow(); }); return; } V.tellNow(); startApproach(() => { U.fade(1, 0); Q.begin(); play(); teach(); pts.clear(); g = null; arrived = performance.now(); }, far); setTimeout(() => { if (approaching()) A.play('v_intro', { vol: .95, dry: true }); }, 1500); }
// how to walk and look, then where the next thing to do is written, then that things can be touched
const teach = (again) => Learn.start(again, () => { U.coach('cGoal', 7); setTimeout(() => { if (playing && !gone) U.coach('cTap', 8); }, 7800); }), free = () => !Q.F && !U.ui.open && !H.busy() && P.frozen <= 0 && !E.dark && !(P.dead > 0) && P.room !== 'cellar' && !$('hud').hidden && !$('say').classList.contains('on');
Learn.init(opt.can || {}, (c) => { opt.can = c; keepOpt(); });
function play() { playing = true; $('hud').hidden = false; $('bTorch').classList.add('on'); Q.bagUI(); $('view').focus({ preventScroll: true }); }

// ---- the loop
export function step(dt, now, blind) { if (approaching()) { tickApproach(dt); A.tick(); return; } if (!playing || Q.hold.v || U.ui.open === 'check' || E.lost) return; const { G, M } = H; Q.tick(dt); Learn.tick(dt, free()); H.camera(dt, Q.pose, Q.debug.time()); H.lights(dt, { torch: P.tk, candle: P.ck, close: !!Q.F, aim: P.aim, near: Q.nearest(), time: Q.debug.time() }); H.torchOn(P.tk, P.ck); G.tick(dt); M.tick(dt); A.ear(E.cam.position, Q.pose.yaw, Q.pose.pitch); E.beat = A.tick(); const cover = H.faceTick(dt); if (!cover && !blind) { E.out.uniforms.ex.value = E.exposure; const x = E.exposure; E.exposure = x * (1 - (E.beat || 0) * E.fear * .16); H.render(W.scene, now); E.exposure = x; } }
// out of the game altogether: sound off, screen given back, nothing left running. No scare on this way, and nothing of the maker's for someone who left feeling unwell.
let gone = false; const leaveGame = (unwell) => { if (gone) return; hushTale(); Q?.save(); V.ended('exit'); LV?.close(); gone = true; then = null; $('wait').hidden = true; playing = false; P.keys = {}; A.mute(true); setTimeout(() => A.sleep(true), 900); try { if (document.fullscreenElement) document.exitFullscreen().catch(() => 0); } catch { /* was not full screen */ } U.hideAll(true); $('oP').textContent = t(saved() ? 'oSaved' : 'oNone'); $('oMade').innerHTML = unwell === true ? '' : U.made(); $('out').hidden = false; $('oH').focus({ preventScroll: true }); };
let paused = false; function frame(ms) { requestAnimationFrame(frame); const now = ms / 1000, d = now - last; last = now; if (paused || gone || document.hidden || !ready && !approaching()) return; if (going && !Q?.hold.v) V.spend(d); step(Math.min(.05, Math.max(.001, d)), now); if (playing) H.pace(d * 1000); }
requestAnimationFrame(frame);

// ---- hands
let arrived = -1e9; // swipes that were still walking must not turn the eyes to the floor
const pts = new Map(); let g = null; const nd = (e) => [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2], stage = (e) => e.target === $('view') || e.target === $('approach');
addEventListener('pointerdown', (e) => { if (!stage(e) || e.button > 0) return; pts.set(e.pointerId, e); const [x, y] = nd(e); g = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, ax: null, t: performance.now(), n: pts.size, touch: e.pointerType === 'touch' }; if (Q?.F?.to && pts.size === 1) { Q.F.down?.(x, y, Q.pickAt(x, y)); g.focus = true; } try { e.target.setPointerCapture(e.pointerId); } catch { /* fine */ } });
addEventListener('pointermove', (e) => { const [x, y] = nd(e); if (e.pointerType === 'mouse') { P.aim.x = x; P.aim.y = y; P.mx = x; P.my = y; } if (!g || !pts.has(e.pointerId)) return; pts.set(e.pointerId, e); const dx = e.clientX - g.x, dy = e.clientY - g.y; g.x = e.clientX; g.y = e.clientY; const tx = e.clientX - g.sx, ty = e.clientY - g.sy; if (!g.ax && Math.hypot(tx, ty) > 8) g.ax = Math.abs(tx) > Math.abs(ty) ? 'x' : 'y';
  if (approaching()) { pushApproach(-dy * 2.4); return; } if (!playing) return; if (g.focus) { if (g.ax) Q.F?.move?.(x, y, Q.pickAt(x, y)); return; } if (!g.ax || U.ui.open || performance.now() - arrived < 1800) return; const k = .0048 * P.sens * (innerWidth < 700 ? 1.25 : 1);
  if (pts.size > 1) g.n = 2; if (!g.touch) { P.yaw += dx * k; P.pitch = Math.max(-1.1, Math.min(1.1, P.pitch + dy * .003)); } else { P.yaw += dx * k; P.pitch = Math.max(-1.15, Math.min(1.1, P.pitch + dy * .0042 * P.sens)); } if (Q.S.stage === 'porch') P.pitch = Math.max(-.32, P.pitch); P.yawTo = P.pitchTo = undefined; P.lookT = Q.debug.time(); Learn.drag(dx); });
const stk = $('stick'); let sid = null; const stickTo = (e) => { const b = stk.getBoundingClientRect(), R = b.width / 2, x = (e.clientX - b.left - R) / (R * .72), y = (e.clientY - b.top - R) / (R * .72), n = Math.max(1, Math.hypot(x, y)); const X = x / n, Y = y / n; stk.firstElementChild.style.transform = `translate(${X * R * .62}px,${Y * R * .62}px)`; const dz = (v) => Math.abs(v) < .16 ? 0 : (v - Math.sign(v) * .16) / .84; P.stick = { x: dz(X), y: -dz(Y) }; }, stickOff = (e) => { if (e && e.pointerId !== sid) return; sid = null; P.stick = null; stk.classList.remove('on'); stk.firstElementChild.style.transform = ''; };
stk.addEventListener('pointerdown', (e) => { if (sid !== null) return; sid = e.pointerId; try { stk.setPointerCapture(sid); } catch { /* fine */ } stk.classList.add('on'); stickTo(e); e.preventDefault(); }); stk.addEventListener('pointermove', (e) => { if (e.pointerId === sid) stickTo(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) stk.addEventListener(n, stickOff); addEventListener('blur', () => stickOff());
const upp = (e) => { if (!pts.delete(e.pointerId) || !g) return; const [x, y] = nd(e); if (g.focus) Q?.F?.up?.(); else if (g.touch && g.ax && playing && Q && !U.ui.open && performance.now() - arrived > 1800) Learn.swiped(e.clientX - g.sx, e.clientY - g.sy); if (e.type === 'pointerup' && !g.ax && g.n === 1 && performance.now() - g.t < 600 && playing && !approaching()) { if (g.touch) { P.mx = 0; P.my = 0; } Q.tap(x, y); } if (e.type === 'pointerup' && !g.ax && approaching()) pushApproach(300); if (!pts.size) g = null; }; addEventListener('pointerup', upp); addEventListener('pointercancel', upp);
addEventListener('wheel', (e) => { if (!stage(e) && !e.target.closest?.('#hud,#walkText')) return; e.preventDefault(); const m = e.deltaMode === 1 ? 32 : 1, dy = e.deltaY * m, dx = e.deltaX * m; if (approaching()) { pushApproach(dy); return; } if (!playing || Q.F || U.ui.open) return; P.push = Math.max(-1.8, Math.min(1.8, P.push + dy * .0038)); P.yaw -= dx * .0016; }, { passive: false });
const KEYS = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', KeyD: 'r', ShiftLeft: 'run' }; let turn = 0;
addEventListener('keydown', (e) => { if (gone) return; if (e.code === 'Escape') { if (!$('legal').hidden) { $('legal').hidden = true; return; } for (const [a, b] of [['sure', 'sNo'], ['warn', 'wNo'], ['deal', 'dNo']]) if (!$(a).hidden && !$(a).classList.contains('gone')) { $(b).click(); return; } if (U.ui.open === 'check') return; if (U.ui.open && !['choice', 'check'].includes(U.ui.open)) U.hideAll(); else if (Q?.F) Q.unfocus(); else if (playing) openMenu(); return; } if (approaching()) { if (['ArrowDown', 'ArrowUp', 'KeyW', 'Space', 'PageDown'].includes(e.code)) { pushApproach(130); e.preventDefault(); } return; } if (!playing || U.ui.open) return; if (KEYS[e.code]) { P.keys[KEYS[e.code]] = true; e.preventDefault(); } if (e.code === 'ArrowLeft') turn = 1; if (e.code === 'ArrowRight') turn = -1; if (e.repeat) return; if (e.code === 'KeyF') Q.toggleTorch(); if (e.code === 'KeyC') Q.toggleCandle(); if (e.code === 'KeyJ') openBook(); if (e.code === 'KeyH') Q.hint(); if (e.code === 'KeyE' || e.code === 'Enter' && document.activeElement === $('view')) Q.F ? Q.focusDo() : Q.act(); });
addEventListener('keyup', (e) => { if (KEYS[e.code]) P.keys[KEYS[e.code]] = false; if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') turn = 0; }); addEventListener('blur', () => { P.keys = {}; turn = 0; }); setInterval(() => { if (turn && !Q?.F) P.yaw += turn * .032 * P.sens; }, 16);
let rs; addEventListener('resize', () => { if (ready) H.resize(); clearTimeout(rs); rs = setTimeout(() => { if (!$('intro').hidden && !$('intro').classList.contains('gone')) drawTitle($('iName')); }, 200); }); addEventListener('contextmenu', (e) => { if (stage(e)) e.preventDefault(); });
let left = 0; const title = document.title; document.addEventListener('visibilitychange', () => { if (gone) return; if (document.hidden) { left = performance.now(); if (playing) document.title = t('away'); Q?.save(); V.tellNow(); A.sleep(true); } else { document.title = title; A.sleep(false); if (playing) Q.returned((performance.now() - left) / 1000); } }); addEventListener('pagehide', () => { Q?.save(); if (!gone) V.tellNow(); });

// ---- buttons
const openMenu = () => { P.push = 0; $('mReset').textContent = t('mReset'); $('mReset').dataset.sure = ''; $('mFlee').hidden = Q.S.stage !== 'play'; U.show('menu'); }, openBook = () => { $('bBook').querySelector('b').hidden = true; U.book(Q.S, Q.crossed(), { canHeat: !!P.candle, heat: () => { U.hideAll(true); U.sheet('letter', { heated: Q.S.done.heat, canHeat: true, onHeat: () => { Q.S.done.heat = 1; Q.S.syl[0] = 1; Q.save(); } }); } }); };
$('bBook').onclick = openBook; $('bMenu').onclick = openMenu; $('lClose').onclick = () => { $('legal').hidden = true; }; $('sClose').onclick = $('bookClose').onclick = $('mClose').onclick = () => U.hideAll(); for (const id of ['sheet', 'book', 'menu']) $(id).addEventListener('click', (e) => { if (e.target.id === id) U.hideAll(); });
for (const id of ['bHome', 'mHome', 'iHome']) $(id).onclick = goHome; $('mHow').onclick = () => { U.hideAll(); teach(true); }; $('mExit').onclick = $('walkOut').onclick = leaveGame; $('oBack').onclick = $('tAgain').onclick = () => location.reload(); $('mReset').onclick = (e) => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = t('mResetSure'); return; } Q.S.stage = 'gone'; Q.wipe(); location.reload(); };
const toLang = (l) => { if (l === lang) return; U.useLang(l); opt.lang = l; keepOpt(); label(); if (trouble) { $('iWarn').textContent = t(trouble); if (trouble === 'loadBad') $('iGo').textContent = t('reopen'); } if (!ready) snd(PAGES(l), null, true); if (playing) { Q.bagUI(); Q.regoal(); Learn.words(); } if (!$('deal').hidden) { $('deal').look(); $('deal').speak(); } }; $('mLang').onclick = () => toLang(lang === 'te' ? 'en' : 'te'); document.querySelectorAll('.lang button').forEach((b) => { b.onclick = () => toLang(b.dataset.l); });
for (const [id, k] of [['vMusic', 'music'], ['vSfx', 'sfx'], ['vSens', 'sens'], ['vBright', 'bright']]) $(id).oninput = (e) => { opt[k] = +e.target.value; applyOpt(); keepOpt(); }; for (const id of ['vCalm', 'dCalmV', 'qCalmV']) $(id).onchange = (e) => { opt.calm = e.target.checked; applyOpt(); keepOpt(); if (U.ui.open === 'check') A.low(true); };
initCheck(); $('vGuide').onchange = (e) => { opt.guide = e.target.checked; applyOpt(); keepOpt(); };
try { window.claude?.hot?.snapshot?.(() => playing ? Q.snapshot() : kept); } catch { /* not inside claude.ai */ }
function wire() {
  $('bTorch').onclick = Q.toggleTorch; $('bCandle').onclick = Q.toggleCandle; $('bAsk').onclick = Q.hint; $('act').onclick = Q.act; $('fDo').onclick = Q.focusDo; $('fAlt').onclick = Q.focusAlt; $('fBack').onclick = Q.unfocus; $('goal').onclick = Q.showWay; $('bTurn').onclick = Q.turnBack; $('learnNo').onclick = Learn.skip; Q.hold.learn = () => Learn.lesson.v; $('mFlee').onclick = Q.flee; Q.hold.exit = leaveGame; Q.hold.told = (how) => { V.ended(how); if (how === 'free' || how === 'gold') LV?.finished(); }; U.board.result = () => LV ? LV.result() : ''; U.board.card = () => (CARD ??= makeCard({ id: 'gadapa', L: (te, en) => lang === 'te' ? te : en, live: { me: () => LV?.me(), place: () => LV?.place() }, data: () => ({ s: Math.floor(Q.S.time) }) })).block();
  Q.care.ask = () => { P.push = 0; P.path = null; P.keys = {}; turn = 0; stickOff(); Q.save(); check({ speak: () => tell('v_check', 500), on: () => { hushTale(); Q.carryOn(); $('view').focus({ preventScroll: true }); }, stop: () => leaveGame(true) }); };
  if (/[?&#]dev/.test(location.href)) window.__g = { ...Q.debug, Q, U, E, W, A, P, get G() { return H.G; }, get M() { return H.M; }, get angel() { return Q.debug.angel; }, step, pause: (v) => { paused = v; }, busy: H.busy, begin: () => { A.start(); $('intro').hidden = true; Q.begin(); play(); } };
}
if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data);
