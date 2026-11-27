// Black Friday Deal Finder — list view: search, category chips, store and
// discount filters, sorting. Hash routes: #/ for the list, #/deal/<id>.
import { DEALS, CATEGORIES, CHECKED_AT, discountPct, savings, VERDICTS } from './data.js';
import { renderDetail } from './views.js';

const app = document.getElementById('app');
const statsEl = document.getElementById('stats');

const state = { q: '', cat: 'All', store: 'All', minOff: 0, sort: 'discount' };

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict ${v.cls}">${deal.verdict === 'LOW' ? '🔥 ' : ''}${v.label}</span>`;
}

function storeOptions() {
  const stores = [...new Set(DEALS.map((d) => d.store))].sort();
  return ['All', ...stores].map((s) => `<option${state.store === s ? ' selected' : ''}>${s}</option>`).join('');
}

function cardHtml(deal) {
  const pct = discountPct(deal);
  return `<article class="card">
    <div class="card-top"><span class="store-pill">${deal.store}</span><span class="cat">${deal.category}</span></div>
    <h3><a href="#/deal/${deal.id}">${deal.product}</a></h3>
    <div class="price-row"><span class="sale">${money(deal.sale)}</span><span class="was">${money(deal.was)}</span><span class="off">${pct}% OFF</span></div>
    <span class="save">You save ${money(savings(deal))}</span>
    ${verdictBadge(deal)}
    <p class="verdict-note">${deal.verdictNote}</p>
    <div class="card-foot">
      <a class="deal-btn" href="${deal.link}" target="_blank" rel="noopener">View deal at ${deal.store} ↗</a>
      <p class="meta">Source: ${deal.source} · Checked ${deal.checked}</p>
    </div>
  </article>`;
}

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.cat !== 'All' && d.category !== state.cat) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountPct(d) < state.minOff) return false;
    if (q && !(d.product + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === 'discount') list = [...list].sort((a, b) => discountPct(b) - discountPct(a));
  if (state.sort === 'price-low') list = [...list].sort((a, b) => a.sale - b.sale);
  if (state.sort === 'price-high') list = [...list].sort((a, b) => b.sale - a.sale);
  if (state.sort === 'savings') list = [...list].sort((a, b) => savings(b) - savings(a));
  return list;
}

function renderList() {
  const list = applyFilters();
  const chips = ['All', ...CATEGORIES].map(
    (c) => `<button class="chip" data-cat="${c}" aria-pressed="${state.cat === c}">${c}</button>`,
  ).join('');
  app.innerHTML = `<section class="controls">
      <input class="search" id="q" type="search" placeholder="Search deals — try “AirPods”, “TV”, “robot vacuum”…" value="${state.q.replace(/"/g, '&quot;')}" aria-label="Search deals">
      <div class="chips">${chips}</div>
      <div class="filters">
        <label>Store
          <select id="store">${storeOptions()}</select>
        </label>
        <label>Min. discount
          <select id="minoff">
            <option value="0"${state.minOff === 0 ? ' selected' : ''}>Any discount</option>
            <option value="30"${state.minOff === 30 ? ' selected' : ''}>30% off or more</option>
            <option value="40"${state.minOff === 40 ? ' selected' : ''}>40% off or more</option>
            <option value="50"${state.minOff === 50 ? ' selected' : ''}>50% off or more</option>
          </select>
        </label>
        <label>Sort by
          <select id="sort">
            <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest discount</option>
            <option value="savings"${state.sort === 'savings' ? ' selected' : ''}>Biggest saving ($)</option>
            <option value="price-low"${state.sort === 'price-low' ? ' selected' : ''}>Lowest price</option>
            <option value="price-high"${state.sort === 'price-high' ? ' selected' : ''}>Highest price</option>
          </select>
        </label>
      </div>
    </section>
    <p class="result-line">Showing <b>${list.length}</b> of ${DEALS.length} deals · prices checked ${CHECKED_AT}</p>
    ${list.length
      ? `<div class="grid">${list.map(cardHtml).join('')}</div>`
      : `<div class="empty"><p>No deals match that search. Try a different word or clear a filter.</p><button id="clear">Clear all filters</button></div>`}`;

  document.getElementById('q').addEventListener('input', (e) => {
    state.q = e.target.value;
    const pos = e.target.selectionStart;
    renderList();
    const q2 = document.getElementById('q');
    q2.focus();
    q2.setSelectionRange(pos, pos);
  });
  app.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
    state.cat = b.dataset.cat;
    renderList();
  }));
  document.getElementById('store').addEventListener('change', (e) => {
    state.store = e.target.value;
    renderList();
  });
  document.getElementById('minoff').addEventListener('change', (e) => {
    state.minOff = Number(e.target.value);
    renderList();
  });
  document.getElementById('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderList();
  });
  const clear = document.getElementById('clear');
  if (clear) clear.addEventListener('click', () => {
    Object.assign(state, { q: '', cat: 'All', store: 'All', minOff: 0, sort: 'discount' });
    renderList();
  });
}

function renderStats() {
  const maxOff = Math.max(...DEALS.map(discountPct));
  const totalSaved = DEALS.reduce((s, d) => s + savings(d), 0);
  const lows = DEALS.filter((d) => d.verdict === 'LOW').length;
  statsEl.innerHTML = `
    <div class="stat"><b>${DEALS.length}</b><span>verified deals</span></div>
    <div class="stat"><b>${maxOff}%</b><span>biggest discount</span></div>
    <div class="stat"><b>$${Math.round(totalSaved).toLocaleString()}</b><span>total savings on this page</span></div>
    <div class="stat"><b>${lows}</b><span>all-time lows</span></div>`;
}

function route() {
  const hash = location.hash || '#/';
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) {
    const deal = DEALS.find((d) => d.id === m[1]);
    if (deal) { renderDetail(app, deal); return; }
  }
  // Shareable filtered links: #/?cat=Audio&store=Amazon&minoff=50
  const qm = hash.match(/^#\/\?(.*)$/);
  if (qm) {
    const params = new URLSearchParams(qm[1]);
    const cat = params.get('cat');
    if (cat && (cat === 'All' || CATEGORIES.includes(cat))) state.cat = cat;
    const store = params.get('store');
    if (store) state.store = store;
    const minoff = Number(params.get('minoff'));
    if (Number.isFinite(minoff) && minoff > 0) state.minOff = minoff;
    const q = params.get('q');
    if (q) state.q = q;
  }
  renderList();
}

renderStats();
window.addEventListener('hashchange', route);
route();
