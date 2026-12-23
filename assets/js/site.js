// Filtre par langue sur la page Esberthe’s thoughts
document.querySelectorAll('.filters button').forEach((b) => {
  b.addEventListener('click', () => {
    const group = b.closest('.filters');
    group.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    group.parentElement.querySelectorAll('.texts li').forEach((li) => {
      li.hidden = b.dataset.filter && !li.dataset.lang.split(' ').includes(b.dataset.filter);
    });
  });
});
