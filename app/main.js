// Bargain Beacon bootstrap: wires the search box, the category chips, the
// store and discount filters and the sort menu to the deal list, and routes
// between the board (#/) and a single deal (#/deal/<id>).

import { deals, CATEGORIES, STORES, CHECKED_LABEL } from "./deals.js";
import { applyFilters, boardStats, SORTS } from "./filters.js";
import { dealCard, dealDetail, emptyState, statsBar } from "./render.js";

const state = { q: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };

const $ = (sel) => document.querySelector(sel);

function readQuery() {
  const p = new URLSearchParams(location.search);
  if (p.get("q")) state.q = p.get("q");
  if (p.get("cat") && (p.get("cat") === "All" || CATEGORIES.includes(p.get("cat")))) state.category = p.get("cat");
  if (p.get("store") && (p.get("store") === "All" || STORES.includes(p.get("store")))) state.store = p.get("store");
  if (p.get("min")) state.minDiscount = Math.max(0, parseInt(p.get("min"), 10) || 0);
}

function buildControls() {
  const chips = $("#chips");
  chips.innerHTML = ["All", ...CATEGORIES].map((c) =>
    `<button type="button" class="chip${c === state.category ? " on" : ""}" data-cat="${c}">${c}</button>`).join("");
  chips.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    state.category = b.dataset.cat;
    renderBoard();
  });

  const storeSel = $("#store");
  storeSel.innerHTML = ["All", ...STORES].map((s) => `<option value="${s}"${s === state.store ? " selected" : ""}>${s === "All" ? "All stores" : s}</option>`).join("");
  storeSel.addEventListener("change", () => { state.store = storeSel.value; renderBoard(); });

  const discSel = $("#mindisc");
  discSel.innerHTML = [0, 25, 40, 50].map((n) => `<option value="${n}"${n === state.minDiscount ? " selected" : ""}>${n === 0 ? "Any discount" : "At least " + n + "% off"}</option>`).join("");
  discSel.addEventListener("change", () => { state.minDiscount = parseInt(discSel.value, 10); renderBoard(); });

  const sortSel = $("#sort");
  sortSel.innerHTML = Object.entries(SORTS).map(([k, v]) => `<option value="${k}"${k === state.sort ? " selected" : ""}>${v.label}</option>`).join("");
  sortSel.addEventListener("change", () => { state.sort = sortSel.value; renderBoard(); });

  const search = $("#search");
  search.value = state.q;
  search.addEventListener("input", () => { state.q = search.value; renderBoard(); });

  $("#clear").addEventListener("click", () => {
    Object.assign(state, { q: "", category: "All", store: "All", minDiscount: 0, sort: "discount" });
    search.value = "";
    storeSel.value = "All";
    discSel.value = "0";
    sortSel.value = "discount";
    renderBoard();
  });
}

function renderBoard() {
  const list = applyFilters(deals, state);
  document.querySelectorAll("#chips .chip").forEach((b) => b.classList.toggle("on", b.dataset.cat === state.category));
  $("#count").textContent = list.length + (list.length === 1 ? " deal" : " deals") + " shown";
  $("#results").innerHTML = list.length ? list.map(dealCard).join("") : emptyState();
  const main = $("#view");
  main.classList.remove("detail-view");
  $("#results").hidden = false;
  $("#controls").hidden = false;
}

function renderRoute() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  const view = $("#view");
  if (m) {
    const deal = deals.find((d) => d.id === m[1]);
    if (deal) {
      $("#controls").hidden = true;
      $("#results").hidden = true;
      view.classList.add("detail-view");
      view.innerHTML = dealDetail(deal);
      document.title = deal.product + " — Bargain Beacon";
      window.scrollTo(0, 0);
      return;
    }
  }
  document.title = "Bargain Beacon — Black Friday deal finder";
  view.innerHTML = "";
  renderBoard();
}

readQuery();
$("#stats").innerHTML = statsBar(boardStats(deals));
$("#checked-note").textContent = "All prices checked " + CHECKED_LABEL + " from the sources named on each deal.";
buildControls();
window.addEventListener("hashchange", renderRoute);
renderRoute();
