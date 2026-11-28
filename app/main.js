// Deal Beacon: board + one page per deal, on hash routes. Deals live in
// data.js, so the site needs no network to show them; each deal links out
// to its store. Search, category chips, store and discount filters and
// sorting all re-render the same list in place.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { applyFilter, deal, list, missing, rows } from './views.js';

const app = document.getElementById('app');
const state = { q: '', cat: '', store: '', minOff: 0, sort: 'off', shown: 60 };
const PAGE = 60;

function renderBoard() {
  const filtered = applyFilter(deals, state);
  const shown = filtered.slice(0, state.shown);
  const count = app.querySelector('#count');
  const grid = app.querySelector('#deals');
  const more = app.querySelector('#more');
  if (count) count.textContent = `Showing ${shown.length} of ${filtered.length} matching deals (${deals.length} verified deals from ${new Set(deals.map((d) => d.store)).size} merchants in total)`;
  if (grid) grid.innerHTML = rows(shown);
  if (more) more.hidden = filtered.length <= state.shown;
}

function resetPage() { state.shown = PAGE; }

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Deal Beacon`;
    app.innerHTML = found ? deal(found, deals) : missing();
  } else {
    document.title = 'Deal Beacon — Black Friday 2026';
    app.innerHTML = list(deals, state);
    const q = app.querySelector('#q');
    const store = app.querySelector('#store');
    const discount = app.querySelector('#discount');
    const sort = app.querySelector('#sort');
    q.addEventListener('input', () => { state.q = q.value; resetPage(); renderBoard(); });
    store.addEventListener('change', () => { state.store = store.value; resetPage(); renderBoard(); });
    discount.addEventListener('change', () => { state.minOff = Number(discount.value); resetPage(); renderBoard(); });
    sort.addEventListener('change', () => { state.sort = sort.value; resetPage(); renderBoard(); });
    app.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.cat = chip.dataset.cat;
        app.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        resetPage();
        renderBoard();
      });
    });
    const more = app.querySelector('#more');
    if (more) more.addEventListener('click', () => { state.shown += PAGE; renderBoard(); });
    renderBoard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
