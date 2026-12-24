const mode = new URLSearchParams(location.search).get('v');
if (mode === 'sport' || mode === 'studio') {
  for (const link of document.querySelectorAll('[data-home]')) link.href = mode + '.html' + link.dataset.home;
}

const options = document.querySelector('.project-demo-controls');
if (options) {
  const demo = options.closest('.project-demo');
  const result = demo.querySelector('.project-demo-result');
  const examples = demo.querySelectorAll('template');
  function renderExample() {
    const index = Number(options.querySelector(':checked').value);
    result.replaceChildren(examples[index].content.cloneNode(true));
  }
  options.addEventListener('change', renderExample);
  renderExample();
  options.hidden = false;
}
