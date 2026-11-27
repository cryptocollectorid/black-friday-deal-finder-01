// Deal detail view: one deal on its own page, with the full price breakdown,
// the verdict explained, the source, and related deals from the same store.
import { DEALS, discountPct, savings, VERDICTS } from './data.js';
import { money, verdictBadge } from './main.js';

export function renderDetail(app, deal) {
  const pct = discountPct(deal);
  const v = VERDICTS[deal.verdict];
  const related = DEALS.filter((d) => d.id !== deal.id && (d.store === deal.store || d.category === deal.category)).slice(0, 3);
  app.innerHTML = `<article class="detail">
    <a class="back" href="#/">&larr; All ${DEALS.length} deals</a>
    <h2>${deal.product}</h2>
    <div class="card-top"><span class="store-pill">${deal.store}</span><span class="cat">${deal.category}</span></div>
    <div class="price-row"><span class="sale">${money(deal.sale)}</span><span class="was">${money(deal.was)}</span><span class="off">${pct}% OFF</span></div>
    <span class="save">You save ${money(savings(deal))} vs the usual price</span>
    <p>${verdictBadge(deal)}</p>
    <p><strong>Is it really a deal?</strong> ${deal.verdictNote}</p>
    <table class="detail-table">
      <tr><th>Store</th><td>${deal.store}</td></tr>
      <tr><th>Sale price</th><td>${money(deal.sale)}</td></tr>
      <tr><th>Usual price</th><td>${money(deal.was)}</td></tr>
      <tr><th>Discount</th><td>${pct}% off — you save ${money(savings(deal))}</td></tr>
      <tr><th>Verdict</th><td>${v.label}</td></tr>
      <tr><th>Price read at</th><td>${deal.source}</td></tr>
      <tr><th>Checked</th><td>${deal.checked}</td></tr>
    </table>
    <p><a class="deal-btn" href="${deal.link}" target="_blank" rel="noopener">View deal at ${deal.store} ↗</a></p>
    <p class="meta">Prices move fast on Black Friday — confirm the live price at checkout before you buy.</p>
    ${related.length ? `<section class="related"><h3>More deals like this</h3><div class="grid">${related.map((d) => `
      <article class="card">
        <div class="card-top"><span class="store-pill">${d.store}</span><span class="cat">${d.category}</span></div>
        <h3><a href="#/deal/${d.id}">${d.product}</a></h3>
        <div class="price-row"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="off">${discountPct(d)}% OFF</span></div>
        ${verdictBadge(d)}
        <div class="card-foot"><a class="deal-btn" href="${d.link}" target="_blank" rel="noopener">View deal at ${d.store} ↗</a></div>
      </article>`).join('')}</div></section>` : ''}
  </article>`;
  window.scrollTo(0, 0);
}
