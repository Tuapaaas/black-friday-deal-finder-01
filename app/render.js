// DealBoard — rendering: deal cards and the deal detail view.
// One job: turn deal objects into HTML strings. No network, no state.

import { DEALS, VERDICT_LABEL } from "./deals.js";

export function pctOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return deal.was - deal.price;
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2
  });
}

export function priceText(deal) {
  return deal.unit === "mo" ? money(deal.price) + "/mo" : money(deal.price);
}

export function wasText(deal) {
  return deal.unit === "mo" ? money(deal.was) + "/mo" : money(deal.was);
}

export function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function verdictClass(v) {
  return v === "new-low" ? "verdict-new-low" : v === "strong" ? "verdict-strong" : "verdict-routine";
}

export function cardHTML(deal) {
  return `
<article class="card">
  <div class="card-top">
    <span class="verdict ${verdictClass(deal.verdict)}">${esc(VERDICT_LABEL[deal.verdict])}</span>
    <span class="pct">-${pctOff(deal)}%</span>
  </div>
  <h3 class="card-title"><a href="#/deal/${deal.id}">${esc(deal.product)}</a></h3>
  <p class="card-meta">${esc(deal.store)} &middot; ${esc(deal.category)}</p>
  <p class="card-price">${priceText(deal)} <s>${wasText(deal)}</s></p>
  <p class="card-save">You save ${money(saved(deal))}${deal.unit === "mo" ? " a month" : ""}</p>
  <p class="card-evidence">${esc(deal.evidence)}</p>
  <div class="card-actions">
    <a class="btn" href="#/deal/${deal.id}">Why this is a deal</a>
    <a class="btn btn-store" href="${deal.link}" target="_blank" rel="noopener">Shop at ${esc(deal.store)} &rarr;</a>
  </div>
</article>`;
}

export function detailHTML(deal) {
  const same = DEALS.filter((d) => d.group === deal.group && d.id !== deal.id);
  const compare = same.length
    ? `<section class="compare">
         <h2>Same product, other stores</h2>
         ${same
           .map(
             (d) => `<p><strong>${esc(d.store)}</strong> — ${priceText(d)} (was ${wasText(d)}, -${pctOff(d)}%).
             ${d.price === deal.price ? "Same price as here." : d.price < deal.price ? "Cheaper than here." : "More expensive than here."}
             <a href="#/deal/${d.id}">View that listing</a></p>`
           )
           .join("")}
       </section>`
    : `<section class="compare">
         <h2>Same product, other stores</h2>
         <p>No other store on this board lists this exact product right now.</p>
       </section>`;

  return `
<article class="detail">
  <p class="crumb"><a href="#/">&larr; All deals</a></p>
  <span class="verdict ${verdictClass(deal.verdict)}">${esc(VERDICT_LABEL[deal.verdict])}</span>
  <h2>${esc(deal.product)}</h2>
  <p class="detail-meta">${esc(deal.store)} &middot; ${esc(deal.category)}</p>
  <p class="detail-price">${priceText(deal)} <s>${wasText(deal)}</s> <span class="pct">-${pctOff(deal)}%</span></p>
  <p class="detail-save">You save ${money(saved(deal))}${deal.unit === "mo" ? " every month" : ""}.</p>
  <h3>Why this is a deal</h3>
  <p>${esc(deal.evidence)}</p>
  <h3>How we checked it</h3>
  <p>Price read on 27 November 2026 at 06:30 UTC from ${esc(deal.source)}.
     The link below goes to the store's own search for this product — check the
     price again before you buy, because Black Friday prices change and stock runs out.</p>
  <p><a class="btn btn-store" href="${deal.link}" target="_blank" rel="noopener">Shop at ${esc(deal.store)} &rarr;</a></p>
  ${compare}
</article>`;
}
