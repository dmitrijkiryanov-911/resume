const mode = new URLSearchParams(location.search).get('v');
if (mode === 'sport' || mode === 'studio') {
  for (const link of document.querySelectorAll('[data-home]')) {
    link.href = mode + '.html' + link.dataset.home;
  }
  document.querySelector('[data-parent]').href = 'sales.html?v=' + mode;
}

const cover = document.getElementById('assistant-cover');
const motion = document.getElementById('assistant-motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionSetting = 'portfolioMotion';
let paused = false;
try { paused = sessionStorage.getItem(motionSetting) === 'off'; } catch {}
let coverVisible = !('IntersectionObserver' in window);
let animationDelay;

function updateMotion() {
  clearTimeout(animationDelay);
  motion.hidden = reducedMotion.matches;
  motion.textContent = paused ? 'Продолжить анимацию' : 'Пауза анимации';
  if (reducedMotion.matches || paused || !coverVisible) {
    cover.classList.remove('is-playing');
    return;
  }
  animationDelay = setTimeout(() => cover.classList.add('is-playing'), 350);
}

motion.addEventListener('click', () => {
  paused = !paused;
  try { sessionStorage.setItem(motionSetting, paused ? 'off' : 'on'); } catch {}
  updateMotion();
});
reducedMotion.addEventListener('change', updateMotion);
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    coverVisible = entry.intersectionRatio >= .2;
    updateMotion();
  }, {threshold: .2}).observe(cover);
}
updateMotion();

const controls = document.getElementById('assistant-demo-controls');
const fragments = {
  seams: {
    quote: '«Давайте до пятницы проверим швы новой партии».',
    task: 'Проверить швы новой партии',
    owner: 'Менеджер по закупкам',
    due: 'До пятницы',
    reason: 'По глоссарию менеджер по закупкам отвечает за проверку партии.'
  },
  price: {
    quote: '«Завтра нужно согласовать с фабрикой новую цену за штуку».',
    task: 'Согласовать с фабрикой цену за штуку',
    owner: 'Руководитель отдела закупок',
    due: 'Завтра',
    reason: 'По глоссарию цену с поставщиком согласует руководитель закупок.'
  },
  shipment: {
    quote: '«По этой партии уточните у перевозчика дату отгрузки».',
    task: 'Уточнить у перевозчика дату отгрузки',
    owner: 'Логист',
    due: 'Не прозвучал',
    reason: 'Связь с перевозчиком ведёт логист. Дата отгрузки — то, что нужно выяснить, а срок поручения на встрече не назвали.'
  }
};
const fields = Object.keys(fragments.seams).map(name => [name, document.getElementById('assistant-demo-' + name)]);

function renderFragment(value) {
  const fragment = fragments[value];
  for (const [name, element] of fields) element.textContent = fragment[name];
}

const taskPreview = document.querySelector('.assistant-demo-task');
let demoHighlight;
controls.addEventListener('change', event => {
  renderFragment(event.target.value);
  demoHighlight?.cancel();
  if (!paused && !reducedMotion.matches) {
    demoHighlight = taskPreview.animate([
      {boxShadow: 'inset 0 0 0 3px var(--pop)'},
      {boxShadow: 'inset 0 0 0 0 transparent'}
    ], {duration: 650, easing: 'ease-out'});
  }
});
renderFragment(controls.querySelector('input:checked').value);
controls.hidden = false;
