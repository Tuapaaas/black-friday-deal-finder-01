// DealBoard — app state: search, filters, sorting, hash routing.
// One job: decide which deals to show and render them. No network.

import { DEALS, CATEGORIES, STORES, VERDICT_LABEL } from "./deals.js";
import { cardHTML, detailHTML, pctOff, saved, money } from "./render.js";

const state = {
  q: "",
  category: "all",
  store: "all",
  minDiscount: 0,
  sort: "biggest"
};

const $ = (id) => document.getElementById(id);

function applyFilters(list) {
  const q = state.q.trim().toLowerCase();
  return list.filter((d) => {
    if (q && !(d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (pctOff(d) < state.minDiscount) return false;
    return true;
  });
}

function applySort(list) {
  const sorted = [...list];
  if (state.sort === "biggest") sorted.sort((a, b) => pctOff(b) - pctOff(a));
  else if (state.sort === "savings") sorted.sort((a, b) => saved(b) - saved(a));
  else if (state.sort === "price-low") sorted.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-high") sorted.sort((a, b) => b.price - a.price);
  else if (state.sort === "new-low") {
    sorted.sort((a, b) => {
      const rank = (v) => (v === "new-low" ? 0 : v === "strong" ? 1 : 2);
      return rank(a.verdict) - rank(b.verdict) || pctOff(b) - pctOff(a);
    });
  }
  return sorted;
}

function renderStats(list) {
  const total = list.reduce((s, d) => s + saved(d), 0);
  const best = list.reduce((m, d) => Math.max(m, pctOff(d)), 0);
  const lows = list.filter((d) => d.verdict === "new-low").length;
  $("stat-count").textContent = list.length + " deals";
  $("stat-best").textContent = "Best cut −" + best + "%";
  $("stat-lows").textContent = lows + " new lows";
  $("stat-total").textContent = "Total savings " + money(Math.round(total));
}

function renderList() {
  const filtered = applySort(applyFilters(DEALS));
  renderStats(filtered);
  $("grid").innerHTML = filtered.length
    ? filtered.map(cardHTML).join("")
    : `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
  $("detail").innerHTML = "";
  $("list-view").hidden = false;
  $("detail-view").hidden = true;
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    location.hash = "#/";
    return;
  }
  $("detail").innerHTML = detailHTML(deal);
  $("list-view").hidden = true;
  $("detail-view").hidden = false;
  window.scrollTo(0, 0);
}

function route() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else renderList();
}

function fillSelect(id, items, label) {
  const el = $(id);
  el.innerHTML =
    `<option value="all">${label}</option>` +
    items.map((x) => `<option value="${x}">${x}</option>`).join("");
}

function init() {
  fillSelect("filter-category", CATEGORIES, "All categories");
  fillSelect("filter-store", STORES, "All stores");
  $("search").addEventListener("input", (e) => {
    state.q = e.target.value;
    renderList();
  });
  $("filter-category").addEventListener("change", (e) => {
    state.category = e.target.value;
    renderList();
  });
  $("filter-store").addEventListener("change", (e) => {
    state.store = e.target.value;
    renderList();
  });
  $("filter-discount").addEventListener("change", (e) => {
    state.minDiscount = Number(e.target.value);
    renderList();
  });
  $("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderList();
  });
  $("reset").addEventListener("click", () => {
    state.q = "";
    state.category = "all";
    state.store = "all";
    state.minDiscount = 0;
    state.sort = "biggest";
    $("search").value = "";
    $("filter-category").value = "all";
    $("filter-store").value = "all";
    $("filter-discount").value = "0";
    $("sort").value = "biggest";
    renderList();
  });
  window.addEventListener("hashchange", route);
  route();
  window.__shotReady = true;
}

document.addEventListener("DOMContentLoaded", init);
