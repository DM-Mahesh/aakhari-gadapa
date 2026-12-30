// Building blocks: textures, materials, merged static geometry, canvas-drawn surfaces.
import * as THREE from 'three';
import { mergeGeometries } from '../lib/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from '../lib/RoundedBoxGeometry.js';
import { queue, rest } from './state.js';
export { THREE };
export const TEX = {};
const FLAT = { wall_hall: '#3f5f5c', wall_lib: '#3e4a37', wall_pooja: '#6e3524', wall_bed: '#5a4a45', brick: '#4a3a30', tiles: '#5d4a3c', boards: '#3a2a1e', flags: '#4c4c48', ceil: '#2b2019', teak: '#3b2415', rust: '#4a3023', brass: '#8a6a2c', cloth: '#a59c88', carpet: '#4a1f1a', paper: '#c0ab80', books: '#33241a', gold: '#b08a2e', mud: '#2b241d' };
const TILE = new Set(['wall_hall', 'wall_lib', 'wall_pooja', 'wall_bed', 'brick', 'tiles', 'boards', 'flags', 'ceil', 'teak', 'rust', 'brass', 'cloth', 'mud', 'gold']);
export const FILES = [...TILE].flatMap((n) => [n, n + '_n']).concat(['carpet', 'paper', 'books', 'cobweb', 'hands', 'p1', 'p2', 'p3', 'p4', 'door_main', 'door_front', 'door_in', 'almirah', 'shrine', 'doll', 'window', 'g_stand', 'g_back', 'g_reach', 'g_sit', 'g_half', 'g_free']);
// Where the browser can do it well, a picture is unpacked away from the page's own thread and is already the right way up; older iPhones and Firefoxes take the plain way.
const UA = navigator.userAgent, ver = (r) => +(r.exec(UA)?.[1] ?? 0), FAST = typeof createImageBitmap === 'function' && !(/^((?!chrome|android|crios|fxios).)*safari/i.test(UA) && ver(/version\/(\d+)/i) < 17) && !(/iPhone|iPad/.test(UA) && ver(/OS (\d+)_/) < 17) && !(ver(/Firefox\/(\d+)/) && ver(/Firefox\/(\d+)/) < 98);
const file = (n) => `assets/tex/${n}.webp`, picture = async (n) => { if (FAST) { const r = await fetch(file(n)); if (!r.ok) throw new Error(n + ' ' + r.status); return createImageBitmap(await r.blob(), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } const i = new Image(); i.decoding = 'async'; i.src = file(n); await i.decode(); return i; };
export async function loadTextures(aniso, onOne) {
  await queue(FILES.map((n) => async () => { const i = await picture(n), t = new THREE.Texture(i); if (FAST) t.flipY = false; t.userData.a = i.width / i.height; TEX[n] = t; }), onOne);
  for (const n of FILES) {
    let t = TEX[n]; if (!t) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); if (n.endsWith('_n')) { x.fillStyle = '#8080ff'; x.fillRect(0, 0, 64, 64); } else { x.fillStyle = FLAT[n] || 'rgba(120,110,95,0)'; x.fillRect(0, 0, 64, 64); } t = TEX[n] = new THREE.CanvasTexture(c); t.userData.missing = true; t.userData.a = 1; }
    if (!n.endsWith('_n')) t.colorSpace = THREE.SRGBColorSpace; if (TILE.has(n.replace(/_n$/, ''))) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; t.needsUpdate = true;
  }
}
// once the 3D screen holds them the unpacked copies are let go: on a phone they are 100 MB or more
const dot = document.createElement('canvas'); dot.width = dot.height = 1;
export const closePictures = () => { for (const t of Object.values(TEX)) if (t.source.data?.close) { t.source.data.close(); t.source.data = dot; } }, reopenPictures = () => queue(FILES.filter((n) => TEX[n].source.data === dot).map((n) => async () => { TEX[n].source.data = await picture(n); }), null, true);
export const MAT = {};
export function makeMaterials() {
  const m = (n, size, rough, o = {}) => { const { n: ns = 1, ...rest } = o; const x = new THREE.MeshStandardMaterial({ map: TEX[n], normalMap: TEX[n + '_n'], normalScale: new THREE.Vector2(ns, ns), roughness: rough, metalness: 0, vertexColors: true, ...rest }); x.userData.m = size; MAT[o.as || n] = x; delete x.as; return x; };
  m('wall_hall', 3, .94); m('wall_lib', 3, .95); m('wall_pooja', 2.8, .96); m('wall_bed', 2.1, .95); m('brick', 1.7, .97, { n: 1.5 }); m('tiles', 1.35, .42, { n: .5 }); m('boards', 2, .74); m('flags', 2.4, .9, { n: 1.3 }); m('ceil', 2.6, .95); m('teak', 1.3, .56, { n: .6 }); m('rust', 1.1, .72, { metalness: .55 }); m('brass', .8, .36, { metalness: .9, n: .4 }); m('cloth', 1.4, .97, { side: THREE.DoubleSide }); m('mud', 3, .55, { n: 1.4 }); m('gold', .7, .3, { metalness: .95, color: 0xffe2a0 });
  MAT.wet = MAT.flags.clone(); MAT.wet.roughness = .3; MAT.wet.color.set(0x6f7672); MAT.wet.userData.m = 2.4;
  const plain = (n, o) => { MAT[n] = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, ...o }); MAT[n].userData.m = 1; };
  plain('wax', { color: 0xd8ccb0, roughness: .55 }); plain('black', { color: 0x060606, roughness: 1 }); plain('dark', { color: 0x17110c, roughness: .85 }); plain('stone', { color: 0x77736a, roughness: .95, map: TEX.flags, normalMap: TEX.flags_n }); MAT.stone.userData.m = 1.6; plain('paperM', { map: TEX.paper, roughness: .95 }); plain('books', { map: TEX.books, roughness: .85 }); plain('glass', { color: 0x9fb2b5, roughness: .08, metalness: .2, transparent: true, opacity: .16 }); plain('silver', { color: 0x9a9a98, roughness: .4, metalness: .85 }); plain('bone', { color: 0xa79a80, roughness: .9 });
}
const V = new THREE.Vector3(), Va = new THREE.Vector3(), Vb = new THREE.Vector3();
// flat, world-sized uv from the direction of each triangle
export function worldUV(g, m = 1, turn = false) {
  g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i += 3) {
    V.fromBufferAttribute(p, i); Va.fromBufferAttribute(p, i + 1).sub(V); Vb.fromBufferAttribute(p, i + 2).sub(V); Va.cross(Vb);
    const x = Math.abs(Va.x), y = Math.abs(Va.y), z = Math.abs(Va.z), k = x > y && x > z ? 0 : y > z ? 1 : 2;
    for (let j = i; j < i + 3; j++) { let u = k === 0 ? p.getZ(j) : p.getX(j), v = k === 1 ? p.getZ(j) : p.getY(j); if (turn) [u, v] = [v, u]; uv[j * 2] = u / m; uv[j * 2 + 1] = v / m; }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g;
}
export function finish(g, mat, { uv = 'world', m, turn, shade = 1, matrix } = {}) {
  if (matrix) g.applyMatrix4(matrix);
  g = uv === 'keep' ? (g.index ? g.toNonIndexed() : g) : worldUV(g, m ?? mat.userData.m ?? 1, turn);
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
  if (!g.attributes.color) { const c = new Float32Array(g.attributes.position.count * 3).fill(shade); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
  g.morphAttributes = {}; return g;
}
// static things of one room, merged per material into a few draw calls
export class Batch {
  constructor() { this.by = new Map(); }
  add(mat, g, o) { if (typeof mat === 'string') mat = MAT[mat]; const r = finish(g, mat, o); if (!this.by.has(mat)) this.by.set(mat, []); this.by.get(mat).push(r); return this; }
  one(group, shadow, mat, list) { const me = new THREE.Mesh(mergeGeometries(list), mat); me.castShadow = shadow && !mat.transparent; me.receiveShadow = true; me.matrixAutoUpdate = false; me.name = 'static'; group.add(me); }
  build(group, shadow = true) { for (const [mat, list] of this.by) this.one(group, shadow, mat, list); }
  async join(group, shadow = true) { for (const [mat, list] of this.by) { await rest(); this.one(group, shadow, mat, list); } }
}
export const box = (w, h, d, x = 0, y = 0, z = 0, r = 0) => (r ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d)).translate(x, y, z);
export const cyl = (r0, r1, h, x = 0, y = 0, z = 0, s = 18) => new THREE.CylinderGeometry(r0, r1, h, s).translate(x, y, z);
export const lathe = (pts, x = 0, y = 0, z = 0, s = 24) => new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), s).translate(x, y, z);
export const tube = (pts, r, s = 24, k = 7) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), s, r, k);
export const at = (x, y, z, ry = 0, s = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s));
export const mesh = (g, mat, o = {}) => { if (typeof mat === 'string') mat = MAT[mat]; const me = new THREE.Mesh(mat.vertexColors ? finish(g, mat, o) : g, mat); me.castShadow = o.cast !== false && !mat.transparent; me.receiveShadow = true; return me; };
// one wall / floor plane made of a fine grid, darkened toward its edges like real corners
export function slab(mat, { axis, at: c, a, b, y0, y1, face, holes = [], soft = .55 }) {
  const out = [], cuts = [...holes].sort((p, q) => p[0] - q[0]); let x = a; const rects = [];
  for (const [h0, h1, hy0, hy1] of cuts) { if (h0 > x) rects.push([x, h0, y0, y1]); if (hy0 > y0) rects.push([h0, h1, y0, hy0]); if (hy1 < y1) rects.push([h0, h1, hy1, y1]); x = h1; }
  if (x < b) rects.push([x, b, y0, y1]);
  for (const [u0, u1, v0, v1] of rects) {
    const w = u1 - u0, h = v1 - v0, nx = Math.max(1, Math.ceil(w / .5)), ny = Math.max(1, Math.ceil(h / .5)), g = new THREE.PlaneGeometry(w, h, nx, ny);
    if (axis === 'x') { if (face < 0) g.rotateY(Math.PI); g.translate((u0 + u1) / 2, (v0 + v1) / 2, c); }
    else if (axis === 'z') { g.rotateY(face * Math.PI / 2); g.translate(c, (v0 + v1) / 2, (u0 + u1) / 2); }
    else { g.rotateX(-face * Math.PI / 2); g.translate((u0 + u1) / 2, c, (v0 + v1) / 2); }
    const f = worldUV(g, (typeof mat === 'string' ? MAT[mat] : mat).userData.m), p = f.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const u = axis === 'z' ? p.getZ(i) : p.getX(i), v = axis === 'y' ? p.getZ(i) : p.getY(i); let k = 1; for (const d of [u - a, b - u, v - y0, y1 - v]) k *= 1 - soft * Math.exp(-Math.max(0, d) / .38); col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k; }
    f.setAttribute('color', new THREE.BufferAttribute(col, 3)); out.push(f);
  }
  return out;
}
// a big canvas marked `later` is drawn when the rooms stand, before anything is handed to the 3D screen; its drawing may stop at each `yield`
const LATER = []; export const drawLater = async () => { for (const f of LATER.splice(0)) { await rest(); const g = f(); if (g?.next) while (!g.next().done) await rest(); } };
export function ctex(w, h, draw, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), all = () => { const g = draw(x, w, h, c); if (g?.next) while (!g.next().done); }; if (o.later) { delete o.later; LATER.push(() => draw(x, w, h, c)); } else all(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; Object.assign(t, o); t.redraw = () => { x.clearRect(0, 0, w, h); all(); t.needsUpdate = true; }; return t; }
export const TE = '"Tiro Telugu","Nirmala UI",serif';
export function rng(s) { return () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0), ((s ^ s >>> 13) >>> 0) / 4294967296); }
// dusty cloth thrown over furniture
export function drape(w, d, h, folds = 9, seed = 1) {
  const r = rng(seed), ph = r() * 9, g = new THREE.CylinderGeometry(.5, .5, 1, 72, 22, true), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) + .5, a = Math.atan2(p.getZ(i), p.getX(i)); const sq = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))), k = .5 * (1 + (sq - 1) * .75), low = 1 - y; const f = 1 + low * .16 + low * low * .1 * Math.sin(a * folds + ph + y * 1.5) + low * .035 * Math.sin(a * folds * 2.3 + ph * 2); p.setXYZ(i, Math.cos(a) * k * w * f, y * h + low * low * .02 * Math.sin(a * 5), Math.sin(a) * k * d * f); }
  const top = new THREE.CircleGeometry(.5, 72, 0, Math.PI * 2), q = top.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getY(i), a = Math.atan2(z, x), rr = Math.hypot(x, z), sq = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))), k = 1 + (sq - 1) * .75; q.setXYZ(i, x * w * k, h + .02 * Math.sin(x * 14) * (0.5 - rr), -z * d * k); }
  const o = mergeGeometries([g.toNonIndexed(), top.toNonIndexed()]); o.computeVertexNormals(); return o;
}
