// Everything on top of the 3D view: lines of speech, papers, clue book, settings.
import { t, NOTES, lang, setLang } from './text.js';
import { A } from './audio.js';
import { LEGAL } from './legal.js';
export const $ = (id) => document.getElementById(id);
export const ui = { open: null, onClose: null };
let sayT, coachT;
export function say(k, o = {}) { const e = $('say'); clearTimeout(sayT); e.textContent = t(k); e.classList.toggle('her', !!o.her); e.classList.add('on'); sayT = setTimeout(() => e.classList.remove('on'), (o.s ?? Math.max(3.2, 1.6 + e.textContent.length * .055)) * 1000); }
export function coach(k, s = 7) { const e = $('coach'); clearTimeout(coachT); e.textContent = t(k); e.classList.add('on'); coachT = setTimeout(() => e.classList.remove('on'), s * 1000); }
// the letters she has given so far, with the same dots the wheels carry; a missing one is in the song, a few steps away
export function found(syl) { const e = $('found'); e.querySelector('b').textContent = t('foundH'); e.querySelector('ol').innerHTML = ['నీ', 'ల', 'వే', 'ణి'].map((s, i) => `<li${syl[i] ? ' class="on"' : ''}><i>${'•'.repeat(i + 1)}</i><span>${syl[i] ? s : '?'}</span><small>${syl[i] ? '' : t('found')}</small></li>`).join(''); $('fAlt').textContent = t('wheelsAlt'); }
export const uncoach = () => $('coach').classList.remove('on');
export function gadapa(el, n, on) { el.innerHTML = Array.from({ length: n }, (_, i) => `<s${i < on ? ' class="on"' : ''}></s>`).join(''); el.style.setProperty('--k', n ? on / n : 1); }
// the one thing to do now; it never leaves the corner
export let aim = ''; export function goal(text) { aim = text || ''; const e = $('goal'); e.hidden = !text; if (!text) return; e.querySelector('b').textContent = t('now'); e.querySelector('span').textContent = text; e.classList.remove('new'); void e.offsetWidth; e.classList.add('new'); }
// terms and privacy open over anything
export function law(k) { const [h, b] = LEGAL[k][lang === 'te' ? 0 : 1]; $('lH').textContent = h; const e = $('legal'); e.querySelector('.law2').innerHTML = b; $('lClose').textContent = t('close'); e.hidden = false; e.querySelector('.cover').scrollTop = 0; e.querySelector('.law2').focus({ preventScroll: true }); }
export function show(id, onClose) { hideAll(true); const e = $(id); e.hidden = false; ui.open = id; ui.onClose = onClose; e.querySelector('button:last-of-type, .body')?.focus?.({ preventScroll: true }); }
export function hideAll(quiet) { if (!ui.open) return; $(ui.open).hidden = true; const f = ui.onClose; ui.open = ui.onClose = null; if (!quiet) f?.(); }
export function sheet(id, o = {}) {
  const [h, b] = NOTES[id], body = $('sheet').querySelector('.body'); body.innerHTML = `<h3>${t(h)}</h3>${t(b)}`; body.scrollTop = 0; const hid = body.querySelector('.hid'); if (hid) { hid.classList.toggle('on', !!o.heated); hid.setAttribute('aria-hidden', o.heated ? 'false' : 'true'); if (!o.heated) hid.style.display = 'none'; else body.querySelector('.cold').remove(); }
  const bh = $('sHeat'); bh.hidden = !(hid && !o.heated && o.canHeat); bh.textContent = t('heat'); bh.onclick = () => { bh.hidden = true; hid.style.display = ''; body.querySelector('.cold')?.remove(); A.play('match', { vol: .25 }); requestAnimationFrame(() => requestAnimationFrame(() => { hid.classList.add('on'); hid.setAttribute('aria-hidden', 'false'); body.scrollTop = 0; more(); })); o.onHeat?.(); };
  $('sClose').textContent = t('close'); A.play(id === 'report' || id === 'diary' ? 'page' : 'paper', { vol: .7 }); show('sheet', o.onClose);
  const more = () => body.parentElement.classList.toggle('more', body.scrollHeight - body.scrollTop - body.clientHeight > 12); body.onscroll = more; requestAnimationFrame(more); // an arrow while there is more to read
}
export function book(S, done, extra) {
  $('book').querySelector('h2').textContent = t('bookH'); gadapa($('book').querySelector('.gadapa'), 5, done); const pg = $('book').querySelector('.pages'), sy = ['నీ', 'ల', 'వే', 'ణి'];
  const ds = ['clock', 'books', 'lamps', 'alm', 'wheels'], cur = ds.findIndex((d) => !S.done[d]);
  pg.innerHTML = `${aim ? `<div class="aimbox"><b>${t('now')}</b><p>${aim}</p></div>` : ''}<p>${t('aim')}</p><ol class="road">${ds.map((d, i) => `<li class="${S.done[d] ? 'ok' : i === cur ? 'cur' : ''}">${t('r' + (i + 1))}</li>`).join('')}</ol>` + (S.syl.some(Boolean) ? `<div class="syl">${sy.map((s, i) => `<span>${S.syl[i] ? s : '?'}</span>`).join('')}</div>` : '') + (S.hintsSeen.length ? S.hintsSeen.map((x) => `<article><p>${t(x)}</p></article>`).join('') : '') + (S.notes.length ? S.notes.map((n) => `<article data-n="${n}"><h3>${t(NOTES[n][0])}</h3>${t(NOTES[n][1])}</article>`).join('') : `<p>${t('bookEmpty')}</p>`);
  pg.querySelectorAll('.hid').forEach((e) => { if (S.done.heat) { e.classList.add('on'); pg.querySelector('.cold')?.remove(); } else { e.remove(); const b = document.createElement('button'); b.textContent = t('heat'); b.style.cssText = 'min-height:44px;text-decoration:underline;color:#e6d39a'; b.onclick = extra.heat; if (extra.canHeat) pg.querySelector('[data-n=letter]').append(b); } });
  $('bookClose').textContent = t('close'); A.play('page', { vol: .6 }); show('book');
}
export function words() { // every fixed label, again after a language change
  const s = (id, k) => { $(id).textContent = t(k); }; s('iKick', 'kicker'); $('iBy').querySelector('span').textContent = t('by'); s('iWarn', 'tease'); s('wH', 'warnH'); for (const k of ['w1h', 'w1p', 'w2h', 'w2p', 'w3h', 'w3p', 'wGo', 'wNo']) s(k, k); gadapa($('warn').querySelector('.gadapa'), 5, 5); s('iNew', 'fresh'); $('iTitle').querySelector('small').textContent = t('sub');
  s('dH', 'dealH'); s('dP', 'dealP'); s('dNoH', 'noH'); s('dGhost', 'n6'); $('dList').innerHTML = [1, 2, 3, 4, 5].map((i) => `<li>${t('n' + i)}</li>`).join(''); for (const k of ['dk1', 'dk2', 'dk3', 'dCalm', 'dGo', 'dNo', 'dNeed', 'dNameL', 'dNameP', 'sYes', 'sNo', 'mGuide']) s(k, k); s('sH', 'sureH'); s('sP', 'sureP'); gadapa($('deal').querySelector('.gadapa'), 5, 5); document.querySelectorAll('[data-law]').forEach((b) => { b.textContent = t(b.dataset.law); b.onclick = () => law(b.dataset.law); }); document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === lang)); $('stick').querySelector('span').textContent = t('stick'); if (aim) $('goal').querySelector('b').textContent = t('now'); s('mMusic', 'mMusic'); s('mSfx', 'mSfx'); s('mSens', 'mSens'); s('mBright', 'mBright'); s('mCalm', 'mCalm'); s('mLang', 'otherLang'); s('mHow', 'mHow'); s('mFlee', 'flee'); s('mCred', 'cred'); s('mReset', 'mReset'); s('mClose', 'resume'); s('fBack', 'back');
  for (const k of ['q0', 'q0p', 'q1', 'q2', 'qa0', 'qb0', 'qa1', 'qb1', 'qa2', 'qb2', 'qNeed', 'qGo', 'qRestGo', 'qStop', 'qNo', 'qCalm', 'oH', 'oP2', 'oBack']) s(k, k); s('mExit', 'exit'); s('walkOut', 'exit');
  $('menu').querySelector('h2').textContent = t('menu'); for (const [id, k] of [['bTorch', 'torch'], ['bCandle', 'candle'], ['bAsk', 'ask'], ['bBook', 'book']]) { $(id).querySelector('i').textContent = t(k); $(id).setAttribute('aria-label', t(k)); } $('bMenu').setAttribute('aria-label', t('menu')); $('walkText').querySelector('.cue>span').textContent = t(document.body.classList.contains('touch') ? 'cue' : 'cueM');
}
export const useLang = (l) => { setLang(l); words(); }; export const flipLang = () => useLang(lang === 'te' ? 'en' : 'te');
export function fade(v, s = .6) { const f = $('fade'); f.style.transitionDuration = s + 's'; f.style.opacity = v; }
// the maker's own page. It opens only when pressed, and the address says nothing but which game it came from.
export const made = () => `<div class="made"><p><img src="assets/img/adbhutaha.webp" alt="" width="46" height="46"><b>${t('madeBy')}</b></p><p>${t('madeP')}</p><a href="https://adbhutaha.in/studio?utm_source=aakhari-gadapa" target="_blank" rel="noopener">${t('studio')}</a><a href="../">${t('more')}</a></div>`;
export function endCard({ img, h, p, stats, buttons }) { const e = $('end'); e.hidden = false; const c = e.querySelector('.center'); c.innerHTML = `${img ? `<img src="${img}" alt="">` : ''}<h2>${h}</h2><div class="gadapa"></div><p>${p}</p>${stats ? `<dl>${stats.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}<div class="row"></div>${made()}`; gadapa(c.querySelector('.gadapa'), 5, buttons.dots); for (const [label, fn, main] of buttons.list) { const b = document.createElement('button'); b.textContent = label; if (main) b.className = 'main'; b.onclick = () => fn(b); c.querySelector('.row').append(b); } }
