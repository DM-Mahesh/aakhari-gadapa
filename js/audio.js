import { rest } from './state.js';
// Sound: buses, room echo, positioned one-shots, seamless loops, and a heart that follows fear.
const rnd = (a, b) => a + Math.random() * (b - a);
class Sound {
  constructor() { this.buf = {}; this.wait = {}; this.loops = {}; this.vol = { music: .8, sfx: 1 }; this.fear = 0; this.beatAt = 0; this.room = 'out'; }
  // must be called from a tap
  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const c = this.ctx = new C({ latencyHint: 'interactive' }); c.resume();
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 6; comp.attack.value = .003; comp.release.value = .25;
    this.master = c.createGain(); this.master.connect(comp); const lim = c.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .08; const trim = c.createGain(); trim.gain.value = .82; comp.connect(trim); trim.connect(lim); lim.connect(c.destination); this.out = lim;
    const bus = (v) => { const g = c.createGain(); g.gain.value = v; g.connect(this.master); return g; };
    this.music = bus(this.vol.music); this.sfx = bus(this.vol.sfx); this.amb = bus(this.vol.sfx);
    this.send = c.createGain(); this.send.gain.value = .3; this.verb = c.createConvolver(); this.impulse(2.6, 2.4).then((b) => { this.verb.buffer = b; });
    this.send.connect(this.verb); this.verb.connect(this.sfx);
    this.duck = c.createBiquadFilter(); this.duck.type = 'lowpass'; this.duck.frequency.value = 20000;
    for (const [n, a] of Object.entries(this.wait)) this.decode(n, a);
    if (navigator.audioSession) try { navigator.audioSession.type = 'playback'; } catch { /* older iOS */ }
  }
  async impulse(sec, pow) {
    const c = this.ctx, n = Math.floor(sec * c.sampleRate), b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let lp = 0; for (let i = 0; i < n; i++) { if (!(i & 4095)) await rest(); const e = Math.pow(1 - i / n, pow), k = .35 + .55 * (i / n); lp += ((Math.random() * 2 - 1) - lp) * (1 - k); d[i] = lp * e; } }
    return b;
  }
  setRoom(kind) { if (!this.ctx || this.room === kind) return; this.room = kind; const w = { out: .06, hall: .42, lib: .14, pooja: .3, bed: .16, cellar: .6 }[kind] ?? .2; this.send.gain.setTargetAtTime(w, this.ctx.currentTime, .4); }
  // fetches one sound, once
  get(n) { return (this.asked ??= {})[n] ??= (async () => { const r = await fetch(`assets/sfx/${n}.mp3`); if (!r.ok) throw new Error(n + ' ' + r.status); const a = await r.arrayBuffer(); if (this.ctx) await this.decode(n, a); else this.wait[n] = a; })().catch((e) => { delete this.asked[n]; throw e; }); }
  async decode(n, a) {
    delete this.wait[n];
    try { let b = await this.ctx.decodeAudioData(a); if (/^[lm]_/.test(n)) b = await this.seamless(b, n[0] === 'm' ? 3 : 1.2); this.buf[n] = b; if (this.want?.[n]) this.loop(n, ...this.want[n]); } catch (e) { console.warn('decode', n, e.message); }
  }
  // folds the tail over the head, so a loop has no gap and no click
  async seamless(b, x) {
    const sr = b.sampleRate, f = Math.floor(Math.min(x, b.duration / 3) * sr), n = b.length - f, o = this.ctx.createBuffer(b.numberOfChannels, n, sr);
    for (let c = 0; c < b.numberOfChannels; c++) { const i = b.getChannelData(c), d = o.getChannelData(c); d.set(i.subarray(0, n)); for (let k = 0; k < f; k++) { if (!(k & 8191)) await rest(); const p = k / f; d[k] = i[k] * Math.sin(p * Math.PI / 2) + i[n + k] * Math.cos(p * Math.PI / 2); } }
    return o;
  }
  play(n, o = {}) {
    const c = this.ctx, b = this.buf[n]; if (!c || !b) return null;
    const s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = (o.rate ?? 1) * (o.vary ? rnd(1 - o.vary, 1 + o.vary) : 1);
    const g = c.createGain(); g.gain.value = o.vol ?? 1; s.connect(g); let out = g, p;
    if (o.low) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.low; g.connect(f); out = f; }
    if (o.pos) { p = c.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = o.ref ?? 1.6; p.rolloffFactor = o.roll ?? 1.1; this.place(p, o.pos); out.connect(p); out = p; }
    out.connect(o.bus ? this[o.bus] : this.sfx); if (!o.dry) out.connect(this.send);
    const at = c.currentTime + (o.delay ?? 0); s.start(at, o.offset ?? 0); if (o.dur) { g.gain.setValueAtTime(o.vol ?? 1, at + o.dur - .15); g.gain.linearRampToValueAtTime(0, at + o.dur); s.stop(at + o.dur + .02); }
    return { src: s, gain: g, pan: p, stop: (f = .2) => { g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(0, c.currentTime, f / 3); try { s.stop(c.currentTime + f * 2); } catch { /* already over */ } } };
  }
  one(list, o) { return this.play(list[Math.floor(Math.random() * list.length)], o); }
  place(p, v) { const t = this.ctx.currentTime; if (p.positionX) { p.positionX.setValueAtTime(v.x, t); p.positionY.setValueAtTime(v.y, t); p.positionZ.setValueAtTime(v.z, t); } else p.setPosition(v.x, v.y, v.z); }
  // named loop, faded to a volume; 0 stops it
  loop(n, vol, o = {}) {
    (this.want ??= {})[n] = [vol, o]; if (!this.ctx) return; let l = this.loops[n];
    if (!l) { if (vol <= 0 || !this.buf[n]) return;
      const c = this.ctx, s = c.createBufferSource(); s.buffer = this.buf[n]; s.loop = true; if (o.rate) s.playbackRate.value = o.rate; const g = c.createGain(); g.gain.value = 0; s.connect(g); let out = g, p;
      if (o.pos) { p = c.createPanner(); p.panningModel = 'HRTF'; p.refDistance = 1.2; p.rolloffFactor = 1.4; this.place(p, o.pos); g.connect(p); out = p; }
      out.connect(this[n[0] === 'm' ? 'music' : 'amb']); s.start(0, Math.random() * (n[0] === 'm' ? 0 : s.buffer.duration)); l = this.loops[n] = { s, g, p, v: 0 }; }
    if (Math.abs(l.v - vol) < .004) return; l.v = vol; l.g.gain.setTargetAtTime(vol, this.ctx.currentTime, (o.fade ?? 1.6) / 3);
  }
  hush(sec = 1.5) { for (const [n, l] of Object.entries(this.loops)) { const v = l.v; l.g.gain.cancelScheduledValues(this.ctx.currentTime); l.g.gain.setTargetAtTime(n[0] === 'm' ? 0 : v * .12, this.ctx.currentTime, .12); l.g.gain.setTargetAtTime(v, this.ctx.currentTime + sec, .8); } }
  ear(p, yaw, pitch) {
    if (!this.ctx) return; const l = this.ctx.listener, f = { x: -Math.sin(yaw) * Math.cos(pitch), y: Math.sin(pitch), z: -Math.cos(yaw) * Math.cos(pitch) };
    if (l.positionX) { const t = this.ctx.currentTime; l.positionX.setValueAtTime(p.x, t); l.positionY.setValueAtTime(p.y, t); l.positionZ.setValueAtTime(p.z, t); l.forwardX.setValueAtTime(f.x, t); l.forwardY.setValueAtTime(f.y, t); l.forwardZ.setValueAtTime(f.z, t); l.upX.setValueAtTime(0, t); l.upY.setValueAtTime(1, t); l.upZ.setValueAtTime(0, t); } else { l.setPosition(p.x, p.y, p.z); l.setOrientation(f.x, f.y, f.z, 0, 1, 0); }
  }
  thump(at, f, v) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f, at); o.frequency.exponentialRampToValueAtTime(f * .55, at + .16); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .012); g.gain.exponentialRampToValueAtTime(.001, at + .24); o.connect(g); g.connect(this.sfx); o.start(at); o.stop(at + .3); }
  // called every frame: heartbeat rate and weight from fear (0..1)
  tick() {
    const c = this.ctx; if (!c || c.state !== 'running') return 0; const now = c.currentTime;
    if (this.fear > .16 && now > this.beatAt - .05) { const at = Math.max(now, this.beatAt), v = Math.min(1, (this.fear - .1) * 1.15) * .85; this.thump(at, 74, v); this.thump(at + .19, 62, v * .72); this.beatAt = at + 1.12 - this.fear * .66; this.lastBeat = at; }
    return this.lastBeat ? Math.max(0, 1 - (now - this.lastBeat) * 3.2) : 0;
  }
  setVol(k, v) { this.vol[k] = v; if (!this.ctx) return; const g = k === 'music' ? [this.music] : [this.sfx, this.amb]; g.forEach((x) => x.gain.setTargetAtTime(v, this.ctx.currentTime, .05)); }
  // while the player is being asked how they are, the house sinks away
  low(on) { if (!this.ctx) return; const at = this.ctx.currentTime; for (const [g, v] of [[this.music, this.vol.music * (on ? .1 : 1)], [this.amb, this.vol.sfx * (on ? .14 : 1)]]) g.gain.setTargetAtTime(v, at, on ? .25 : .9); }
  // everything, down to nothing
  mute(on) { if (this.ctx) this.master.gain.setTargetAtTime(on ? 0 : 1, this.ctx.currentTime, on ? .12 : .5); }
  sleep(on) { if (this.ctx) on ? this.ctx.suspend() : this.ctx.resume(); }
}
export const A = new Sound();
// in the order they are needed: the voice of the first pages, the walk, the house, and what comes long after
export const PAGES = (l) => ['v_deal', 'v_warn', 'v_sure'].map((n) => l === 'te' ? n : n + '_en');
export const WALK = 'whispers gate l_rain l_wind ss1 ss2 ss3 ss4 ss5 thunderfar thunder reveal v_intro'.split(' ');
export const HOUSE = 'scream scream2 knock knock2 bigdoor slam creak1 creak2 creak3 doorshut thunder2 ghoststeps cry laugh scratch match blowout torch drawer paper page chime unlock bookcase bookpull bell growl anklet chain glass cloth keys latch sw1 sw2 sw3 sw4 sw5 drop1 drop2 drop3 tick l_house l_rocking l_breath l_fire v_who v_behind v_wrong v_name v_dark'.split(' ');
export const LATE = 'm_theme l_cellar collapse wheel v_check v_check_en m_cellar m_release v_free v_gold'.split(' ');
