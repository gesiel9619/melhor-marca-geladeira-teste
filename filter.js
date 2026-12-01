const filters = document.querySelector('.filters');
filters.addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (!selected) return;
  const topic = selected.textContent;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const card of document.querySelectorAll('.card')) {
    card.hidden = topic !== 'Todos' && !card.dataset.topic.split(' ').includes(topic);
  }
});
