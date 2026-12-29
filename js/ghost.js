// నీలవేణి. A photographed figure that never moves smoothly: she holds dead still, then is somewhere else.
import { THREE, TEX } from './kit.js';
import { E, jolt } from './engine.js';
import { A } from './audio.js';
const H = { g_stand: 1.72, g_back: 1.72, g_reach: 1.74, g_sit: .98, g_half: 1.7, g_free: .93 };
const up = new THREE.Vector3();
class Figure {
  constructor(scene, layer = 0) {
    const g = new THREE.PlaneGeometry(1, 1, 10, 26); g.translate(0, .5, 0); this.u = { sway: { value: 0 }, head: { value: 0 }, bend: { value: 0 }, t: { value: 0 } };
    this.m = new THREE.MeshLambertMaterial({ transparent: true, alphaTest: .04, depthWrite: false, side: THREE.DoubleSide, emissive: 0x8fa6b4, emissiveIntensity: .012 });
    this.m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uS: this.u.sway, uH: this.u.head, uB: this.u.bend, uT: this.u.t }); s.vertexShader = 'uniform float uS,uH,uB,uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float yy=position.y; transformed.x+=uS*(sin(uT*1.1+yy*5.)*.014*(1.-yy)+sin(uT*.7)*.006*yy);
      float hk=smoothstep(.80,.875,yy); vec2 nk=vec2(0.,.835); vec2 d=vec2(transformed.x,yy)-nk; float an=uH*hk; transformed.x=nk.x+d.x*cos(an)-d.y*sin(an); transformed.y=nk.y+d.x*sin(an)+d.y*cos(an);
      transformed.z+=uB*yy*yy; transformed.y-=abs(uB)*yy*yy*.25;`); };
    this.mesh = new THREE.Mesh(g, this.m); this.mesh.layers.set(layer); this.mesh.visible = false; this.mesh.renderOrder = 5; this.mesh.castShadow = false; scene.add(this.mesh); this.on = false; this.t = 0; this.tw = 0; this.q = [];
  }
  pose(n) { if (TEX[n].userData.missing) n = 'g_stand'; this.n = n; const T = TEX[n]; if (this.m.map !== T) { const first = !this.m.map; this.m.map = T; this.m.emissiveMap = T; if (first) this.m.needsUpdate = true; } const a = T.image.width / T.image.height; this.mesh.scale.set(H[n] * a, H[n], 1); }
  show(n, x, y, z, o = {}) { this.pose(n); this.mesh.position.set(x, y, z); this.on = true; this.mesh.visible = true; this.u.head.value = o.head || 0; this.u.bend.value = o.bend || 0; this.u.sway.value = o.sway ?? 1; this.m.opacity = o.op ?? 1; this.m.emissiveIntensity = o.glow ?? .012; this.twitch = o.twitch ?? 0; this.fade = 0; this.q.length = 0; return this; }
  hide(f = 0) { if (!this.on) return; if (f) this.fade = f; else { this.on = false; this.mesh.visible = false; } }
  // steps toward a point in frozen jumps: [seconds until next jump], distance per jump
  rush(to, { hops = 5, every = .09, pose, end } = {}) { const p = this.mesh.position, a = p.clone(); for (let i = 1; i <= hops; i++) this.q.push([every * (.6 + Math.random() * .9), () => { const k = i / hops; p.set(a.x + (to.x - a.x) * k + (Math.random() - .5) * .16, a.y + (to.y - a.y) * k, a.z + (to.z - a.z) * k); this.u.head.value = (Math.random() - .5) * 1.5; this.u.bend.value = (Math.random() - .5) * .3; if (pose) this.pose(i % 2 ? pose : this.n); if (i === hops) end?.(); }]); return this; }
  snap(a = .9, back = .09) { this.q.push([0, () => { this.u.head.value = a; A.play('latch', { vol: .5, rate: .6, pos: this.mesh.position }); }]); if (back) this.q.push([back, () => { this.u.head.value = -a * .35; }]); return this; }
  wait(s, f) { this.q.push([s, f || (() => {})]); return this; }
  tick(dt) {
    if (!this.on) return; this.m.color.setScalar(1 - .55 * (Figure.torch || 0) - .2 * (Figure.candle || 0)); this.t += dt; this.u.t.value = this.t; const c = E.cam.position, p = this.mesh.position; this.mesh.rotation.y = Math.atan2(c.x - p.x, c.z - p.z);
    if (this.q.length) { this.q[0][0] -= dt; while (this.q.length && this.q[0][0] <= 0) { const f = this.q.shift()[1]; f(); } }
    else if (this.twitch && (this.tw -= dt) < 0) { const h = this.u.head; if (Math.abs(h.value) > .05 && Math.random() < .7) { h.value = 0; this.tw = .4 + Math.random() * 2.4; } else { h.value = (Math.random() < .5 ? -1 : 1) * (.25 + Math.random() * .75) * this.twitch; this.tw = .05 + Math.random() * .16; } }
    if (this.fade) { this.m.opacity -= dt / this.fade; if (this.m.opacity <= 0) { this.fade = 0; this.hide(); } }
  }
}
export let G, M; export const torchOn = (v, c) => { Figure.torch = v; Figure.candle = c; }; export function initGhost(scene) { G = new Figure(scene, 0); M = new Figure(scene, 1); }
// how directly the player looks at a point: 1 = centre of view
export const looking = (v) => { up.copy(v).sub(E.cam.position); const d = up.length(); up.normalize(); const f = new THREE.Vector3(); E.cam.getWorldDirection(f); return { dot: f.dot(up), d }; };
// ---- full-screen face: a few hard frames, never a zoom that can be followed
let img, half, cx, cv, box, run = null;
export async function initScare(b) { box = b; cv = b.querySelector('canvas'); cx = cv.getContext('2d'); const g = async (u) => { const i = new Image(); i.src = u; try { await i.decode(); return i; } catch { return null; } }; [img, half] = await Promise.all([g('assets/img/scream.webp'), g('assets/img/half.webp')]); }
export function face(o = {}) { // o.len seconds, o.half quiet face, o.done
  if (run) return; cv.width = innerWidth; cv.height = innerHeight; run = { t: 0, len: o.len ?? .95, im: (o.half ? half : img) || img, o, z: 1, f: -1, x: 0, y: 0 }; box.hidden = false; if (!o.mute) A.play(o.half ? 'reveal' : Math.random() < .6 ? 'scream' : 'scream2', { vol: o.vol ?? 1.1, dry: true }); jolt({ shake: 1, fov: 10, tear: .1 });
}
export function faceTick(dt) {
  if (!run) return false; const r = run; r.t += dt; const W = cv.width, HH = cv.height, k = r.t / r.len;
  if (k >= 1) { cx.fillStyle = '#000'; cx.fillRect(0, 0, W, HH); if (r.t > r.len + (r.o.black ?? .7)) { box.hidden = true; run = null; r.o.done?.(); } else if (!r.mid) { r.mid = 1; r.o.mid?.(); } return true; }
  const cuts = E.calm ? [0, .5] : [0, .2, .62], fr = r.o.half ? 0 : cuts.filter((c) => r.t >= c).length - 1; if (fr !== r.f) { r.f = fr; r.x = (Math.random() - .5) * (r.o.half ? .01 : .1); r.y = (Math.random() - .5) * (r.o.half ? .01 : .07); r.a = (Math.random() - .5) * (r.o.half ? .02 : .2); } r.z = r.o.half ? 1.05 + k * .12 : [1.12, 1.5, 2.05][fr] + k * .22; const sh = r.o.half || E.calm ? 0 : .006, sx = Math.sin(r.t * 23) * sh, sy = Math.sin(r.t * 19 + 1) * sh;
  cx.fillStyle = '#000'; cx.fillRect(0, 0, W, HH); if (!r.im) return true; const s = Math.max(W / r.im.width, HH / r.im.height) * r.z, w = r.im.width * s, h = r.im.height * s;
  const d = (dx, op, al) => { cx.save(); cx.globalCompositeOperation = op; cx.globalAlpha = al; cx.translate(W / 2 + (r.x + sx) * W + dx, HH / 2 + (r.y + sy) * HH); cx.rotate(r.a); cx.drawImage(r.im, -w / 2, -h * .46, w, h); cx.restore(); }; d(0, 'source-over', 1); if (!E.calm) { d(W * .012, 'lighten', .35); d(-W * .012, 'lighten', .25); } return true;
}
export const busy = () => !!run;
