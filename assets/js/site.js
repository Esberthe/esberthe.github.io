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

// Français / English : le choix est gardé pour la prochaine visite
const switches = document.querySelectorAll('.lang-switch button');
const setUi = (l) => {
  document.documentElement.dataset.ui = l;
  switches.forEach((b) => b.setAttribute('aria-pressed', b.dataset.ui === l));
};
setUi(document.documentElement.dataset.ui || 'en');
switches.forEach((b) => b.addEventListener('click', () => {
  setUi(b.dataset.ui);
  try { localStorage.setItem('ui', b.dataset.ui); } catch (e) { /* stockage indisponible */ }
}));
