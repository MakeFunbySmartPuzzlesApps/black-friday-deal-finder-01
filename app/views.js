// HTML for the board and the deal detail page, built from the deal data.
// Every value is escaped before it goes into the page.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saved = (d) => d.was - d.price;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
const signalClass = (d) => (d.signal || '').toLowerCase().includes('new low') ? 'new-low' : (d.signal || '').toLowerCase().includes('strong') ? 'strong' : 'routine';

export function card(d) {
  return `<li class="card">
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p><span class="signal ${signalClass(d)}">${escape(d.signal)}</span></p>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="checked">Checked ${day(d.checked)} · ${escape(d.source)}</p>
  <p><a class="store-link" href="${escape(d.url)}" rel="noopener">Shop at ${escape(d.store)} &rarr;</a></p>
</li>`;
}

export function rows(deals) {
  if (deals.length === 0) return '<li class="empty">No deal matches those filters. Try clearing the search or choosing a wider discount.</li>';
  return deals.map(card).join('');
}

export function list(deals, state) {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const best = deals.reduce((m, d) => Math.max(m, percentOff(d)), 0);
  return `<h1>Black Friday deals worth your money</h1>
<p class="lede">${new Set(deals.map((d) => d.store)).size} merchants · ${deals.length} verified deals · biggest cut ${best}% off · every price checked 28 Nov 2026</p>
<div class="controls">
  <input type="search" id="q" placeholder="Search deals, stores, products…" value="${escape(state.q)}" aria-label="Search deals">
  <select id="store" aria-label="Filter by store"><option value="">All stores</option>${stores.map((s) => `<option${state.store === s ? ' selected' : ''}>${escape(s)}</option>`).join('')}</select>
  <select id="discount" aria-label="Filter by discount"><option value="0">Any discount</option><option value="30"${state.minOff === 30 ? ' selected' : ''}>30% off or more</option><option value="40"${state.minOff === 40 ? ' selected' : ''}>40% off or more</option><option value="50"${state.minOff === 50 ? ' selected' : ''}>50% off or more</option></select>
  <select id="sort" aria-label="Sort deals"><option value="off"${state.sort === 'off' ? ' selected' : ''}>Biggest % off first</option><option value="saved"${state.sort === 'saved' ? ' selected' : ''}>Biggest saving first</option><option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest price first</option></select>
</div>
<div class="chips" role="group" aria-label="Filter by category">
  <button class="chip" data-cat="" aria-pressed="${state.cat === ''}">All</button>
  ${cats.map((c) => `<button class="chip" data-cat="${escape(c)}" aria-pressed="${state.cat === c}">${escape(c)}</button>`).join('')}
</div>
<p class="count" id="count"></p>
<ul class="deals" id="deals">${rows(applyFilter(deals, state).slice(0, state.shown || 60))}</ul>
<p class="more-wrap"><button id="more" type="button">Show more deals</button></p>`;
}

export function applyFilter(deals, state) {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter((d) =>
    (state.cat === '' || d.category === state.cat) &&
    (state.store === '' || d.store === state.store) &&
    percentOff(d) >= state.minOff &&
    (q === '' || `${d.title} ${d.store} ${d.category} ${d.signal}`.toLowerCase().includes(q)));
  if (state.sort === 'saved') out = [...out].sort((a, b) => saved(b) - saved(a));
  else if (state.sort === 'price') out = [...out].sort((a, b) => a.price - b.price);
  else out = [...out].sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a));
  return out;
}

export function deal(d, all) {
  const same = all.filter((x) => x.title !== d.title && (x.category === d.category)).slice(0, 3);
  return `<div class="detail">
<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
<p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off — you save ${usd(saved(d))}</span></p>
<p><span class="signal ${signalClass(d)}">${escape(d.signal)}</span></p>
<p class="verdict"><strong>Is it really a deal?</strong> ${escape(d.evidence)}</p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Sale price</dt><dd>${usd(d.price)}</dd>
  <dt>Usual price</dt><dd>${usd(d.was)}</dd>
  <dt>Checked</dt><dd>${day(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p><a class="store-link" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} &rarr;</a></p>
${same.length ? `<h2>More in ${escape(d.category)}</h2><ul class="deals">${same.map(card).join('')}</ul>` : ''}
<p><a class="back" href="#/">&larr; Back to all deals</a></p>
</div>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
