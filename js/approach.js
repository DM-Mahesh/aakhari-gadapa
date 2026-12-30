// The walk from the gate to the door: the picture follows the visitor's scroll, and answers back.
import { t } from './text.js';
import { $ } from './ui.js';
import { A } from './audio.js';
import { E, queue, turn } from './state.js';
const img = {}, spr = {}; let cv, cx, home, p = 0, to = 0, run = false, done, time = 0, shake = 0, seen = {}, bolt0 = -9, pushed = 0;
const get = (n, u) => async () => { const i = new Image(); i.src = u; await i.decode(); img[n] = i; };
export async function loadApproach() { cv = $('approach'); cx = cv.getContext('2d'); await queue([['gate', 'assets/img/gate.webp'], ['door', 'assets/img/door.webp'], ['she', 'assets/tex/g_stand.webp'], ['reach', 'assets/tex/g_reach.webp']].map(([n, u]) => get(n, u)));
  // she is graded into the picture once, with plain compositing: canvas filters do nothing on iPhones
  if (img.she) { spr.win = grade(img.she, 260, '10,7,5', .97, 1, 1); spr.far = grade(img.she, 84, '104,124,134', .5, .9, 1); spr.path = grade(img.she, 200, '88,108,120', .46, .62, .97); } if (img.reach) spr.reach = grade(img.reach, 1100, '16,22,28', .24, 1, 1);
  spr.out = document.createElement('canvas'); spr.out.width = 60; spr.out.height = 90; const o = spr.out.getContext('2d'); o.shadowColor = '#0a0f14'; o.shadowBlur = 7; o.fillStyle = '#0a0f14'; o.fillRect(9, 9, 42, 72); }
// h pixels tall, washed with a colour, legs lost in the mist between f0 and f1 of her height
function grade(im, h, rgb, k, f0, f1) { const c = document.createElement('canvas'); c.height = h; c.width = Math.round(h * im.width / im.height); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, h); x.globalCompositeOperation = 'source-atop'; x.fillStyle = `rgba(${rgb},${k})`; x.fillRect(0, 0, c.width, h); if (f0 < 1) { x.globalCompositeOperation = 'destination-out'; const g = x.createLinearGradient(0, h * f0, 0, h * f1); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, h * f0, c.width, h); } return c; }
// `house` tells how far the house is: 1 when it can be entered
export function readyApproach(on = true) { if (run) return; cv.hidden = !on; if (!on) return; cv.classList.remove('gone'); p = to = 0; size(); if (!img.gate) return; cx.fillStyle = '#030406'; cx.fillRect(0, 0, cv.width, cv.height); cover(img.gate, 1.04, .5366, .625); }
export function startApproach(cb, house) { done = cb; home = house; run = true; p = to = 0; seen = {}; pushed = -9; bolt0 = -9; cv.hidden = false; cv.classList.remove('gone'); $('walkText').hidden = false; $('walkText').classList.add('cueing'); size(); addEventListener('resize', size); A.loop('l_rain', .55); A.loop('l_wind', .4); A.play('gate', { vol: .9 }); }
const size = () => { const w = Math.round(innerWidth * Math.min(devicePixelRatio, 1.5)), h = Math.round(innerHeight * Math.min(devicePixelRatio, 1.5)); if (cv.width !== w) cv.width = w; if (cv.height !== h) cv.height = h; E.baseFov = innerWidth < innerHeight ? 74 : 62; };
export const pushApproach = (px) => { if (run) { to = Math.max(0, Math.min(1, to + px / 5200)); pushed = time; } };
export const approaching = () => run; export const jumpTo = (v) => { p = to = v; };
const bolt = (big) => { bolt0 = time; A.play(big ? 'thunder' : 'thunderfar', { vol: big ? 1 : .7, delay: big ? .12 : .8, dry: true }); };
// one hard flash that dies away with a single weaker echo
const glow = () => { const s = time - bolt0; return s < 0 || s > .7 ? 0 : Math.max(s < .07 ? 1 : Math.exp(-(s - .07) * 9), s > .24 ? .5 * Math.exp(-(s - .24) * 8) : 0) * (E.calm ? .3 : 1); };
const lines = [[.02, .15, 'w0'], [.19, .32, 'w1'], [.36, .5, 'w2'], [.56, .66, 'w3'], [.8, .95, 'w4']];
function cover(im, z, fx, fy, a = 1, dx = 0, dy = 0) { const W = cv.width, H = cv.height, s = Math.max(W / im.width, H / im.height) * z, w = im.width * s, h = im.height * s; let x = W / 2 - fx * w, y = H / 2 - fy * h; x = Math.min(0, Math.max(W - w, x)) + dx; y = Math.min(0, Math.max(H - h, y)) + dy; cx.globalAlpha = a; cx.drawImage(im, x, y, w, h); cx.globalAlpha = 1; return { x, y, w, h }; }
// the photographed door is the door of the house: at the last step it stands exactly where the built one does (2 m = 552 picture pixels, seen from 2.72 m)
export const DOOR = { px: 552, x: 1042, eye: 557, m: 2, away: 2.72 };
const doorZoom = (im) => cv.height / 2 / Math.tan(E.baseFov * Math.PI / 360) / DOOR.away * DOOR.m / DOOR.px / Math.max(cv.width / im.width, cv.height / im.height);
const ease = (k) => k * k * (3 - 2 * k), seg = (a, b, v = p) => Math.max(0, Math.min(1, (v - a) / (b - a)));
export function tickApproach(dt) {
  if (!run) return; time += dt; const hit = seen.b ? time - seen.b : -1; if (seen.b && hit < 1) to = Math.min(to, .71);
  const v = Math.max(-.12, Math.min(.12, (to - p) * (1 - Math.exp(-dt * 4)) / dt)) * dt; p += v; const W = cv.width, H = cv.height, moving = Math.min(1, Math.abs(v) / dt * 25), bob = Math.sin(p * 170) * H * .004 * moving; shake *= Math.exp(-dt * 6); const jx = (Math.random() - .5) * shake * W * .06, jy = (Math.random() - .5) * shake * W * .05;
  cx.fillStyle = '#030406'; cx.fillRect(0, 0, W, H); const step = Math.floor(p * 34); if (step !== seen.step) { if (seen.step !== undefined) A.one(['ss1', 'ss2', 'ss3', 'ss4', 'ss5'], { vol: .32, vary: .12 }); seen.step = step; }
  const quiet = time - bolt0 > 1.3, light = glow(), inside = seen.b && hit > .4 && p > .66;
  if (!seen.a && p > .1) { seen.a = 1; bolt(false); } if (!seen.gone && p > .42 && quiet) { seen.gone = 1; bolt(true); shake = .35; } if (!seen.far && seen.gone && p > .47 && quiet && p < .64) { seen.far = time; bolt(false); } if (!seen.path && seen.far && p > .56 && quiet && p < .64) { seen.path = time; bolt(true); shake = .3; A.play('whispers', { vol: .5, dur: 1.2 }); }
  if (img.gate && !inside) { const k = ease(seg(0, .78)), z = 1.04 + k * k * 4.2, r = cover(img.gate, z, .5366, .625 + .044 * k, 1, jx, jy + bob), X = (u) => r.x + r.w * u, Y = (u) => r.y + r.h * u;
    const figure = (s, x, foot, h, a) => { if (!s || a <= 0) return; const w = h * s.width / s.height; cx.globalAlpha = a; cx.drawImage(s, x - w / 2, foot - h, w, h); cx.globalAlpha = 1; };
    // upstairs somebody crosses into the lit window, stops, and tilts her head
    if (!seen.gone && p > .2) { const x0 = X(.5619), y0 = Y(.6189), w = r.w * .0068, h = r.h * .0209, k1 = ease(seg(.2, .27)); cx.save(); cx.beginPath(); cx.rect(x0, y0, w, h); cx.clip(); cx.translate(x0 + w * (1.35 - .85 * k1), y0 + h * 1.75); cx.rotate(p > .345 ? -.13 : 0); figure(spr.win, 0, 0, h * 1.62, 1); cx.restore(); }
    if (seen.gone) cx.drawImage(spr.out, X(.5619) - r.w * .0016, Y(.6189) - r.h * .0026, r.w * .0100, r.h * .0261);
    // then only the lightning shows her: in the doorway, and next on the path
    if (seen.far) figure(spr.far, X(.5369), Y(.7328), r.h * .0350, Math.min(1, (time - seen.far < .09 ? 1 : Math.exp(-(time - seen.far - .09) * 3.2)) * .9)); if (seen.path) { const a = time - seen.path < .1 ? 1 : Math.exp(-(time - seen.path - .1) * 3.6); figure(spr.path, X(.5369), Y(.775), r.h * .068, a * .95); if (a > .02) { const g = cx.createRadialGradient(X(.5369), Y(.772), 1, X(.5369), Y(.772), r.h * .05); g.addColorStop(0, `rgba(96,114,122,${.42 * a})`); g.addColorStop(1, 'rgba(96,114,122,0)'); cx.fillStyle = g; cx.fillRect(X(.5) - r.w * .05, Y(.7), r.w * .18, r.h * .14); } } }
  if (img.door && inside) { const k = ease(seg(.69, .985)), z1 = doorZoom(img.door), z0 = Math.min(1, z1); cover(img.door, z0 + (z1 - z0) * k, DOOR.x / img.door.width, (.5 + (DOOR.eye / img.door.height - .5) * k), 1, jx, jy + bob); }
  // one hard surprise on the path: she is already within reach. Eyes shut, and when they open the visitor is at the door
  if (p > .665 && !seen.b) { seen.b = time; bolt(true); shake = 1; A.play('reveal', { vol: 1, dry: true }); }
  if (seen.b && hit < 2) { const s = time - seen.b; if (s < .42) { cx.fillStyle = 'rgba(2,3,4,.86)'; cx.fillRect(0, 0, W, H); if (spr.reach) { const j = s < .15 ? 0 : 1, h = H * [1.4, 1.75][j], w = h * spr.reach.width / spr.reach.height; cx.save(); cx.translate(W / 2 + [0, -.05][j] * W, 0); cx.rotate([0, -.08][j]); cx.drawImage(spr.reach, -w / 2, H * .04, w, h); cx.restore(); } } else { cx.fillStyle = `rgba(0,0,0,${1 - ease(Math.max(0, Math.min(1, (s - .95) / 1)))})`; cx.fillRect(0, 0, W, H); } }
  else if (light > .01) { cx.fillStyle = `rgba(190,212,255,${.3 * light})`; cx.globalCompositeOperation = 'screen'; cx.fillRect(0, 0, W, H); cx.globalCompositeOperation = 'source-over'; }
  cx.strokeStyle = 'rgba(180,200,225,.22)'; cx.lineWidth = Math.max(1, W / 900); cx.beginPath(); for (let i = 0; i < 130; i++) { const sp = 1.6 + (i % 7) * .22, x = ((i * 137.5) % 1000) / 1000 * W * 1.1, y = ((i * 71.3 % 1000) / 1000 + time * sp) % 1.15 * H; cx.moveTo(x, y); cx.lineTo(x - H * .008, y + H * .055); } cx.stroke();
  const g = cx.createRadialGradient(W / 2, H * .52, H * .2, W / 2, H * .52, Math.hypot(W, H) * .56); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.86)'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
  const L = lines.find(([a, b]) => p >= a && p < b), box = $('walkText'), el = box.querySelector('p'); if (L && !(seen.b && hit < 1.2)) { const s = t(L[2]); if (el.textContent !== s) el.textContent = s; el.style.opacity = Math.min(1, (p - L[0]) * 60, (L[1] - p) * 60); } else if (p > .985 && home() < 1) { const s = t('atDoor', Math.floor(home() * 100)); if (el.textContent !== s) el.textContent = s; el.style.opacity = 1; } else el.style.opacity = 0;
  // how to walk is said until it is done, and said again whenever the visitor stands still
  box.classList.toggle('cueing', p < .93 && !(seen.b && hit < 2) && (p < .025 || time - pushed > 2.4)); box.querySelector('.trk i').style.width = p * 100 + '%';
  turn.hurry = p > .985; A.fear = .1 + p * .55; if (p > .985 && home() >= 1) { run = turn.hurry = false; box.hidden = true; removeEventListener('resize', size); cv.classList.add('gone'); setTimeout(() => { cv.hidden = true; }, 1300); done(); }
}
