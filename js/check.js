// The night stops now and then and asks whether the player is all right. Three honest answers and a yes, or it does not go on.
// Nothing in here frightens: the house stands still, the sound sinks, and leaving is a plain button.
import { A } from './audio.js';
import * as U from './ui.js';
import { t } from './text.js';
const { $ } = U, BODY = 0, TENSE = 1, MORE = 2, REST = 60;
let ans = [], clock = 0;
export function initCheck() { document.querySelectorAll('#qAsk [data-q]').forEach((b) => { b.onclick = () => { ans[+b.dataset.q] = +b.dataset.a; look(true); }; }); }
// what the answers lead to: her house again, a minute's rest, or the way out
function look(touched) {
  document.querySelectorAll('#qAsk [data-q]').forEach((b) => b.setAttribute('aria-pressed', String(ans[+b.dataset.q] === +b.dataset.a)));
  const bad = ans[BODY] === 0 ? 'qBody' : ans[MORE] === 0 ? 'qEnough' : ans[TENSE] === 0 ? 'qTense' : null, all = [0, 1, 2].every((i) => ans[i] === 1), e = $('qBad');
  e.hidden = !bad; e.textContent = bad ? t(bad) : ''; $('qGo').hidden = !!bad; $('qGo').disabled = !all; $('qNeed').hidden = !!bad; $('qNeed').style.visibility = all ? 'hidden' : ''; $('qRestGo').hidden = bad !== 'qTense'; $('qStop').classList.toggle('main', !!bad && bad !== 'qTense');
  if (touched && (bad || all)) $('qStop').scrollIntoView({ block: 'end', behavior: 'smooth' });
}
function questions(again) { clearInterval(clock); ans = []; $('qRest').hidden = true; $('qAsk').hidden = $('qFoot').hidden = false; $('qH').textContent = t(again ? 'qH2' : 'qH'); $('qP').textContent = t(again ? 'qP2' : 'qP'); look(); $('check').scrollTop = 0; $('qH').focus({ preventScroll: true }); }
function rest() {
  $('qAsk').hidden = $('qFoot').hidden = $('qBad').hidden = true; $('qRest').hidden = false; $('qRestGo').hidden = true; $('qH').textContent = t('qRestH'); $('qP').textContent = t('qRestP'); $('check').scrollTop = 0; const t0 = performance.now();
  const beat = () => { const s = (performance.now() - t0) / 1000; if (s >= REST) { questions(true); return; } const c = s % 10, w = t(c < 4 ? 'qIn' : 'qOut'); if ($('qBr').textContent !== w) $('qBr').textContent = w; $('qLeft').textContent = t('qLeft', Math.ceil(REST - s)); }; clearInterval(clock); beat(); clock = setInterval(beat, 250);
}
// `speak` reads the screen aloud, `on` runs when they choose to go on, `stop` when they choose to leave
export function check({ speak, on, stop }) {
  U.show('check'); A.loop('l_breath', 0); A.low(true); questions(); const e = $('check'); e.style.pointerEvents = 'none'; setTimeout(() => { e.style.pointerEvents = ''; }, 700); speak(); // a finger already on its way down must not answer
  $('qGo').onclick = () => { if (![0, 1, 2].every((i) => ans[i] === 1)) return; clearInterval(clock); U.hideAll(true); A.low(false); on(); }; $('qRestGo').onclick = rest; $('qStop').onclick = () => { clearInterval(clock); stop(); };
}
