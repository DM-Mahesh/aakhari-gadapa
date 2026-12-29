// Renderer, lights, film look, and the camera that can be yanked.
import { THREE, ctex } from './kit.js';
export const E = { cam: new THREE.PerspectiveCamera(66, 1, .05, 60), exposure: 1, fear: 0, near: 4, calm: false, t: 0, small: matchMedia('(pointer:coarse)').matches };
const V = () => new THREE.Vector3();
export function initEngine(canvas) {
  const r = E.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.35; r.info.autoReset = false;
  E.cam.rotation.order = 'YXZ'; E.dpr = Math.min(devicePixelRatio || 1, E.small ? 1.35 : 1.5); E.aniso = Math.min(E.small ? 4 : 8, r.capabilities.getMaxAnisotropy());
  const rt = (o) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
  E.main = rt({ depthBuffer: true, samples: 4 }); E.b1 = rt(); E.b2 = rt();
  const vs = 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', mk = (fs, un, o) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: un, depthTest: false, depthWrite: false, ...o });
  E.pre = mk('uniform sampler2D a; varying vec2 u; void main(){ vec3 c=min(texture2D(a,u).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.55,1.6,l),1.); }', { a: { value: E.main.texture } }, { toneMapped: false });
  E.blur = mk('uniform sampler2D a; uniform vec2 d; varying vec2 u; void main(){ vec3 c=texture2D(a,u).rgb*.227; c+=(texture2D(a,u+d*1.385).rgb+texture2D(a,u-d*1.385).rgb)*.316; c+=(texture2D(a,u+d*3.231).rgb+texture2D(a,u-d*3.231).rgb)*.07; gl_FragColor=vec4(c,1.); }', { a: { value: null }, d: { value: new THREE.Vector2() } }, { toneMapped: false });
  E.out = mk(`uniform sampler2D a,b; uniform float t,fear,ex,tear,dark; uniform vec2 px; varying vec2 u;
    float h(vec2 p){ p=fract(p*vec2(443.897,441.423)); p+=dot(p,p.yx+19.19); return fract((p.x+p.y)*p.x); }
    void main(){ vec2 c=u-.5; float r2=dot(c,c); vec2 q=u;
      if(tear>.001){ float row=floor(u.y*38.); q.x+=(h(vec2(row,floor(t*40.)))-.5)*tear*step(.55,h(vec2(row+7.,floor(t*22.)))); }
      vec2 ca=c*r2*(.005+fear*.022+tear*.12);
      vec3 k=vec3(texture2D(a,q+ca).r,texture2D(a,q).g,texture2D(a,q-ca).b)+texture2D(b,q).rgb*.5;
      float vig=1.-smoothstep(.12,.62+.1*(1.-fear),r2*(1.25+fear*.9)); k*=mix(.16,1.,vig)*ex*(1.-dark);
      float l=dot(k,vec3(.3,.59,.11)); k=mix(k,vec3(l)*vec3(.88,1.,1.06),.18+fear*.22);
      gl_FragColor=vec4(k,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(h(u*px*.5+fract(t)*91.)-.5)*(.045+fear*.03);
    }`, { a: { value: E.main.texture }, b: { value: E.b1.texture }, t: { value: 0 }, fear: { value: 0 }, ex: { value: 1 }, tear: { value: 0 }, dark: { value: 0 }, px: { value: new THREE.Vector2(1, 1) } });
  E.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), E.out); E.quad.frustumCulled = false; E.qs = new THREE.Scene(); E.qs.add(E.quad); E.qc = new THREE.Camera(); resize();
}
export function resize() {
  const w = innerWidth, h = innerHeight; E.r.setPixelRatio(E.dpr); E.r.setSize(w, h, false); const W = Math.round(w * E.dpr), H = Math.round(h * E.dpr);
  E.main.setSize(W, H); E.b1.setSize(W >> 2, H >> 2); E.b2.setSize(W >> 2, H >> 2); E.out.uniforms.px.value.set(W, H); E.cam.aspect = w / h; E.baseFov = w < h ? 74 : 62; E.cam.fov = E.baseFov; E.cam.updateProjectionMatrix();
}
export function initLights(scene) {
  const ck = ctex(256, 256, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); const g = x.createRadialGradient(128, 128, 0, 128, 128, 127); for (const [k, c] of [[0, '#fffaf0'], [.16, '#fdf0da'], [.3, '#d8c5a4'], [.42, '#a8967a'], [.6, '#6d604c'], [.8, '#2e281f'], [1, '#000']]) g.addColorStop(k, c); x.fillStyle = g; x.fillRect(0, 0, 256, 256); x.lineWidth = 5; for (const [r, a] of [[38, .05], [58, .045], [83, .04]]) { x.strokeStyle = `rgba(255,240,210,${a})`; x.beginPath(); x.arc(127, 129, r, 0, 7); x.stroke(); } });
  const s = E.torch = new THREE.SpotLight(0xffecd0, 0, 24, .68, .6, 1.0); s.map = ck; s.castShadow = true; s.shadow.mapSize.setScalar(E.small ? 512 : 1024); s.shadow.camera.near = .25; s.shadow.camera.far = 16; s.shadow.bias = -.0006; s.shadow.normalBias = .03; s.shadow.radius = 3; scene.add(s, s.target);
  E.candle = new THREE.PointLight(0xff9a48, 0, 13, 1.5); scene.add(E.candle);
  E.pool = [0, 1, 2].map(() => { const p = new THREE.PointLight(0xff9244, 0, 8, 1.6); scene.add(p); return p; });
  E.bolt = new THREE.DirectionalLight(0x9fbcff, 0); E.bolt.position.set(3, 6, 12); scene.add(E.bolt); E.hemi = new THREE.HemisphereLight(0x32414f, 0x100b08, .34); scene.add(E.hemi);
  E.spill = new THREE.PointLight(0xffe2bd, 0, 8, 1.5); scene.add(E.spill); E.tDir = new THREE.Vector3(0, 0, -1);
}
// ---- sudden camera movement. A jolt is instant in, damped out: nothing eases in, so it cannot be seen coming.
const J = { yaw: 0, pitch: 0, roll: 0, back: 0, side: 0, drop: 0, fov: 0, v: {}, shake: 0 };
export function jolt(o = {}) { const k = E.calm ? .45 : 1; for (const a of ['yaw', 'pitch', 'roll', 'back', 'side', 'drop', 'fov']) if (o[a]) { J[a] += o[a] * k; J.v[a] = (J.v[a] || 0) - o[a] * k * 2; } J.shake = Math.max(J.shake, (o.shake || 0) * k); if (o.tear) E.tear = Math.max(E.tear || 0, o.tear * (E.calm ? .3 : 1)); if (navigator.vibrate && o.buzz !== false) try { navigator.vibrate(o.shake > .5 ? [60, 40, 120] : 45); } catch { /* not allowed */ } }
export function camera(dt, p, time) {
  for (const a of ['yaw', 'pitch', 'roll', 'back', 'side', 'drop', 'fov']) { const v = J.v[a] || 0, acc = -J[a] * 190 - v * 25; J.v[a] = v + acc * dt; J[a] += J.v[a] * dt; }
  J.shake *= Math.exp(-dt * 9.5); const s = J.shake, n = (a, b) => Math.sin(time * a) * Math.sin(time * b + 1.7);
  const c = E.cam, yaw = p.yaw + J.yaw + n(29, 13) * s * .046, pitch = p.pitch + J.pitch + n(25, 14) * s * .046; const cs = Math.cos(yaw), sn = Math.sin(yaw);
  c.position.set(p.x + sn * J.back + cs * J.side + n(23, 15) * s * .05, p.y + J.drop + n(25, 13) * s * .05, p.z + cs * J.back - sn * J.side); c.rotation.set(pitch, yaw, J.roll + (p.roll || 0) + n(21, 29) * s * .06);
  const f = (p.fov ?? E.baseFov) + J.fov; if (Math.abs(f - c.fov) > .02) { c.fov = f; c.updateProjectionMatrix(); } c.updateMatrixWorld(true);
}
const d0 = V(), q0 = V();
export function lights(dt, s) { // s: torch 0..1, candle 0..1, aim {x,y}, time
  const c = E.cam, t = s.time; c.getWorldDirection(d0); q0.set(1, 0, 0).applyQuaternion(c.quaternion); d0.addScaledVector(q0, s.aim.x * .3); q0.set(0, 1, 0).applyQuaternion(c.quaternion); d0.addScaledVector(q0, s.aim.y * .2 - .03).normalize();
  E.tDir.lerp(d0, 1 - Math.exp(-dt * 9)).normalize(); const L = E.torch; q0.set(.2, -.2, .05).applyQuaternion(c.quaternion); L.position.copy(c.position).add(q0); L.target.position.copy(c.position).addScaledVector(E.tDir, 6); L.target.updateMatrixWorld(); L.updateMatrixWorld();
  const j = 1 - .05 * Math.abs(Math.sin(t * 23) * Math.sin(t * 7.3)); const tn = s.near ?? 4; E.near += (tn - E.near) * (1 - Math.exp(-dt * (tn < E.near ? 40 : 5))); const nr = E.near, eye = Math.max(.06, Math.min(1.2, Math.pow(nr / 4.2, 1.1))); L.intensity = 30 * s.torch * j * eye * (s.close ? .7 : 1); E.spill.position.copy(c.position).addScaledVector(E.tDir, Math.min(1.1, nr * .35)); E.spill.intensity = 1.5 * s.torch * j * Math.min(1, Math.pow(nr / 3.2, 1.5));
  const fl = .82 + .1 * Math.sin(t * 11.3) + .08 * Math.sin(t * 23.7 + 1) + .05 * Math.sin(t * 5.1); q0.set(-Math.min(.26, nr * .16), -Math.min(.24, nr * .12), -Math.min(.42, nr * .16)).applyQuaternion(c.quaternion); E.candle.position.copy(c.position).add(q0); E.candle.intensity = Math.max(.5, Math.min(s.close ? 34 : 12, 3.4 * Math.pow(nr, 1.5))) * s.candle * fl * (1 - .4 * s.torch) * (s.close ? .85 : 1);
}
export function render(scene, time) {
  const r = E.r, u = E.out.uniforms; r.info.reset(); r.setRenderTarget(E.main); r.render(scene, E.cam);
  const pass = (m, to) => { E.quad.material = m; r.setRenderTarget(to); r.render(E.qs, E.qc); };
  const au = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; pass(E.pre, E.b1); E.blur.uniforms.a.value = E.b1.texture; E.blur.uniforms.d.value.set(1.6 / E.b1.width, 0); pass(E.blur, E.b2); E.blur.uniforms.a.value = E.b2.texture; E.blur.uniforms.d.value.set(0, 1.6 / E.b1.height); pass(E.blur, E.b1);
  E.tear = (E.tear || 0) * .86; u.t.value = time % 100; u.fear.value = E.fear; u.ex.value = E.exposure; u.tear.value = E.tear; u.dark.value = E.dark || 0; pass(E.out, null); r.shadowMap.autoUpdate = au;
}
// lowers resolution when a device cannot keep up
let acc = 0, n = 0, wait = 90; export function pace(ms) { if (wait-- > 0 || ms > 250) return; acc += ms; if (++n < 70) return; const a = acc / n; acc = n = 0; if (a > 27 && E.dpr > .75) { E.dpr = Math.max(.75, E.dpr * .85); resize(); wait = 60; } else if (a > 34 && E.torch.shadow.mapSize.x > 256) { E.torch.shadow.mapSize.setScalar(256); E.torch.shadow.map?.dispose(); E.torch.shadow.map = null; wait = 60; } }
