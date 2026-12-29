// Who played and for how long, for the person who sent the link. The player is told this beside the name box, before anything is sent.
// Only on the game's own address. Nothing the player says about their health is ever sent from here.
const URL_ = 'https://addreuuzafqxmrxardtv.supabase.co/rest/v1/rpc/gadapa_visit', KEY = 'sb_publishable_25_8tB8LFmdMLYFscsJFQg_83ksVg76'; // a public key: it can write one visit and read nothing
const test = /[?&]count\b/.test(location.search);
export const COUNTS = location.hostname === 'gadapa.adbhutaha.in' || (location.hostname === 'localhost' && test);
const sends = COUNTS && (test || !/[?&#]dev/.test(location.href)), EVERY = 60; // seconds between messages: few, to stay light on the database
export const tidy = (s) => [...s.replace(/[\p{Cc}\u200e\u200f\u202a-\u202e\u2066-\u2069]+/gu, ' ').replace(/\s+/g, ' ').trim()].slice(0, 40).join('').trim(), named = (s) => /[\p{L}\p{N}]/u.test(tidy(s));
let me = null, sent = 0;
const id = () => crypto.randomUUID?.() ?? '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16));
// `read` gives { stage, gates } at the moment of sending
export function arrive(name, lang, read) { if (COUNTS) { me = { v: id(), n: tidy(name), sec: 0, st: 0, g: 0, e: null, l: lang, d: matchMedia('(pointer:coarse)').matches ? 'phone' : 'computer', read }; sent = 0; tellNow(); } }
export function tellNow() {
  if (!me || !sends) return; const { read, ...b } = me, r = read(); b.st = me.st = Math.max(me.st, r.stage); b.g = me.g = Math.max(me.g, r.gates); b.sec = Math.floor(me.sec); sent = me.sec;
  try { fetch(URL_, { method: 'POST', keepalive: true, headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify(b) }).catch(() => 0); } catch { /* the game goes on without it */ }
}
// real seconds with the page in sight, counted from the start of the walk
export function spend(sec) { if (!me) return; me.sec += Math.min(1, Math.max(0, sec)); if (me.sec - sent >= EVERY) tellNow(); }
export function ended(how) { if (!me || me.e === how) return; me.e = how === 'exit' && me.e ? me.e : how; tellNow(); }
