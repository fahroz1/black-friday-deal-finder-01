// Rendering for Bargain Beacon: deal cards, the board header and the
// single-deal page. No network calls here — everything comes from deals.js.

import { deals, CHECKED_LABEL } from "./deals.js";
import { discountPct, saveAmount, verdictFor, formatUsd, shortChecked, sameProductElsewhere } from "./filters.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function dealCard(d) {
  const pct = discountPct(d);
  const v = verdictFor(d);
  return `<article class="card" data-id="${esc(d.id)}">
    <div class="card-top">
      <span class="store">${esc(d.store)}</span>
      <span class="cat">${esc(d.category)}</span>
      <span class="verdict ${v.tier}">${esc(v.label)}</span>
    </div>
    <h3 class="card-title"><a href="#/deal/${esc(d.id)}">${esc(d.product)}</a></h3>
    <div class="price-row">
      <span class="price">${formatUsd(d.price)}</span>
      <span class="was">${formatUsd(d.was)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="save">You save ${formatUsd(saveAmount(d))}</p>
    <p class="why">${esc(v.why)}. ${esc(d.note)}</p>
    <p class="checked">Checked ${shortChecked(d.checked)} · ${esc(d.source)}</p>
    <div class="card-actions">
      <a class="buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
      <a class="details" href="#/deal/${esc(d.id)}">Details</a>
    </div>
  </article>`;
}

export function dealDetail(d) {
  const pct = discountPct(d);
  const v = verdictFor(d);
  const others = sameProductElsewhere(deals, d);
  const compare = others.length
    ? `<section class="compare"><h2>Same product at other stores</h2><ul>` +
      others.map((o) => `<li><strong>${esc(o.store)}</strong> — ${formatUsd(o.price)} (${discountPct(o)}% off) <a href="${esc(o.url)}" target="_blank" rel="noopener">View ↗</a></li>`).join("") +
      `</ul><p class="compare-note">Same product, different store — the cheapest one wins.</p></section>`
    : `<section class="compare"><h2>Same product at other stores</h2><p class="compare-note">Only one store on this board carries this exact product right now.</p></section>`;
  return `<article class="detail">
    <p class="back"><a href="#/">← Back to all deals</a></p>
    <div class="card-top">
      <span class="store">${esc(d.store)}</span>
      <span class="cat">${esc(d.category)}</span>
      <span class="verdict ${v.tier}">${esc(v.label)}</span>
    </div>
    <h2>${esc(d.product)}</h2>
    <div class="price-row big">
      <span class="price">${formatUsd(d.price)}</span>
      <span class="was">${formatUsd(d.was)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="save">You save ${formatUsd(saveAmount(d))} off the usual price of ${formatUsd(d.was)}.</p>
    <h3>Is it really a deal?</h3>
    <p>${esc(v.why)}. ${esc(d.note)}</p>
    <h3>Checked</h3>
    <p>Price read ${shortChecked(d.checked)} from ${esc(d.source)}. Prices move fast on Black Friday — confirm at the store before you buy.</p>
    <div class="card-actions">
      <a class="buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
    </div>
    ${compare}
  </article>`;
}

export function emptyState() {
  return `<div class="empty"><h2>No deals match those filters</h2><p>Try clearing the search or lowering the minimum discount.</p></div>`;
}

export function statsBar(stats) {
  return `<div class="stats">
    <div><strong>${stats.count}</strong><span>verified deals</span></div>
    <div><strong>−${stats.best}%</strong><span>deepest cut</span></div>
    <div><strong>−${stats.avg}%</strong><span>average discount</span></div>
    <div><strong>${formatUsd(stats.totalSaved)}</strong><span>total savings on board</span></div>
  </div>`;
}
