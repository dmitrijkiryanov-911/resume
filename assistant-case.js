const mode = new URLSearchParams(location.search).get('v');
if (mode === 'sport' || mode === 'studio') {
  for (const link of document.querySelectorAll('[data-home]')) {
    link.href = mode + '.html' + link.dataset.home;
  }
  document.querySelector('[data-parent]').href = 'sales.html?v=' + mode;
}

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

controls.addEventListener('change', event => renderFragment(event.target.value));
renderFragment(controls.querySelector('input:checked').value);
controls.hidden = false;
