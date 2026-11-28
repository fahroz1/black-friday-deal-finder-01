// Deal math and filtering for Bargain Beacon.
// The verdict is honest, not hype: it comes only from the size of the cut
// against the usual price, plus what the source roundup said about it.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saveAmount(deal) {
  return Math.max(0, +(deal.was - deal.price).toFixed(2));
}

export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 40) return { label: "Standout deal", tier: "standout", why: pct + "% off — a deep cut, well past a routine sale" };
  if (pct >= 25) return { label: "Solid deal", tier: "solid", why: pct + "% off — a real saving, not just a label" };
  if (pct >= 10) return { label: "Routine sale", tier: "routine", why: "Only " + pct + "% off — a normal sale price, not a bargain" };
  return { label: "Thin cut", tier: "thin", why: "Only " + pct + "% off — barely below the usual price" };
}

export function formatUsd(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export function shortChecked(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC",
  }) + " UTC";
}

// Same product at other stores, so a shopper can compare before buying.
export function sameProductElsewhere(all, deal) {
  return all.filter((d) => d.id !== deal.id && d.product === deal.product);
}

export const SORTS = {
  discount: { label: "Biggest discount first", key: "discount" },
  saving: { label: "Biggest saving ($) first", key: "saving" },
  priceLow: { label: "Lowest price first", key: "priceLow" },
  priceHigh: { label: "Highest price first", key: "priceHigh" },
};

export function applyFilters(all, state) {
  const q = state.q.trim().toLowerCase();
  let list = all.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (q && !(d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a) || saveAmount(b) - saveAmount(a),
    saving: (a, b) => saveAmount(b) - saveAmount(a) || discountPct(b) - discountPct(a),
    priceLow: (a, b) => a.price - b.price,
    priceHigh: (a, b) => b.price - a.price,
  }[state.sort] || ((a, b) => discountPct(b) - discountPct(a));
  return [...list].sort(by);
}

export function boardStats(all) {
  const pcts = all.map(discountPct);
  const best = Math.max(...pcts);
  const avg = Math.round(pcts.reduce((s, p) => s + p, 0) / pcts.length);
  const totalSaved = all.reduce((s, d) => s + saveAmount(d), 0);
  return { count: all.length, best, avg, totalSaved };
}
