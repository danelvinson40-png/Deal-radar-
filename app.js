const cards = [...document.querySelectorAll('.deal-card')];
const filters = [...document.querySelectorAll('.filter')];
const search = document.querySelector('#search');
const noResults = document.querySelector('#no-results');
const dialog = document.querySelector('#sample-dialog');
let category = 'all';

function updateDeals() {
  const term = search.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = category === 'all' || card.dataset.category === category;
    const matchesSearch = card.dataset.name.includes(term);
    card.hidden = !(matchesCategory && matchesSearch);
    if (!card.hidden) visible++;
  });
  noResults.hidden = visible !== 0;
}
filters.forEach(button => button.addEventListener('click', () => {
  category = button.dataset.category;
  filters.forEach(item => item.classList.toggle('active', item === button));
  updateDeals();
}));
search.addEventListener('input', updateDeals);
document.querySelectorAll('[data-demo]').forEach(button => button.addEventListener('click', () => dialog.showModal()));
document.querySelectorAll('[data-plus]').forEach(button => button.addEventListener('click', () => document.querySelector('#membership').scrollIntoView({behavior:'smooth'})));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
document.querySelector('.dialog-ok').addEventListener('click', () => dialog.close());
document.querySelector('#year').textContent = new Date().getFullYear();