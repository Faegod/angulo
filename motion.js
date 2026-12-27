// A sincronização também substitui o conteúdo. Só a navegação dispara as entradas.
const main = document.querySelector('#main');
const nav = document.querySelector('.top nav');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const setting = document.querySelector('#motion-setting');
const key = 'angulo-motion';
try {
  const saved = sessionStorage.getItem(key);
  if (saved === 'on' || saved === 'off') setting.value = saved;
} catch { /* A preferência ainda funciona com o armazenamento desativado. */ }
function applyPreference() {
  const off = setting.value === 'off' || (setting.value === 'system' && reduce.matches);
  document.documentElement.classList.toggle('motion-off', off);
  resetMotion();
}
setting.addEventListener('change', () => {
  applyPreference();
  try { sessionStorage.setItem(key, setting.value); } catch { /* Somente nesta página. */ }
});
if (navigator.hardwareConcurrency <= 4) document.documentElement.classList.add('motion-light');
let previous;

function resetMotion() {
  main.removeAttribute('data-motion');
  nav.querySelector('.move-indicator')?.classList.remove('move-indicator');
  main.querySelectorAll('.filled-step').forEach(step => step.classList.remove('filled-step'));
}

function view() {
  const page = nav.querySelector('[aria-current]')?.hash;
  if (!page) return;
  const chapter = main.querySelector('[data-lesson][aria-pressed=true]')?.dataset.lesson;
  const row = main.querySelector('[data-today][aria-pressed=true]');
  const segments = main.querySelectorAll('.segments i');
  const completed = Array.from(segments, segment => segment.classList.contains('ok'));
  const current = {page, route:location.hash, chapter, drill:row?.dataset.today, completed};
  const from = previous;
  previous = current;
  resetMotion();
  if (document.documentElement.classList.contains('motion-off') || document.hidden) return;

  // Os links são novos, mas a posição da aba anterior continua disponível na mesma linha.
  if (from && from.page !== page) {
    const active = nav.querySelector('[aria-current]');
    const origin = [...nav.querySelectorAll('a')].find(link => link.hash === from.page);
    if (origin && active.offsetWidth) {
      active.style.setProperty('--nav-delta', origin.offsetLeft - active.offsetLeft + 'px');
      active.style.setProperty('--nav-ratio', origin.offsetWidth / active.offsetWidth);
      active.classList.add('move-indicator');
    }
  }

  if (from?.route !== current.route) {
    main.dataset.motion = 'view';
  } else if (from.chapter !== chapter || from.drill !== current.drill) {
    main.dataset.motion = Number(chapter) < Number(from.chapter) ? 'back' : 'next';
  }
  if (from?.route === current.route) {
    segments.forEach((segment, i) => {
      if (completed[i] && !from.completed[i]) segment.classList.add('filled-step');
    });
  }
}

new MutationObserver(view).observe(main, {childList:true});
reduce.addEventListener('change', applyPreference);
document.addEventListener('visibilitychange', resetMotion);
applyPreference();
view();
