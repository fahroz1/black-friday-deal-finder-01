[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/fahroz1/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/fahroz1/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Bargain Beacon — Black Friday deal finder

A static deal-finder site for Black Friday 2026 (27 Nov) through Cyber Monday (30 Nov): **26 real deals** at Amazon, Walmart, Best Buy and Target, each with its product, store, store link, sale price, usual price, discount and the time its price was checked — plus an honest verdict on whether each one is really a deal.

## How the deals were checked

Every price was read on **28 Nov 2026, 04:28 UTC** from a live Black Friday roundup that names the store and the price it checked on Friday afternoon, 27 Nov 2026:

- The Shortcut, "Black Friday deals 2026" — prices checked Fri 27 Nov afternoon
- This Is Our Bliss, "The Best Black Friday Deals at Amazon, Nordstrom, Walmart & Target" — published 27 Nov 2026

Each deal card names its source and its check time. Store links go to the store's own search page for the exact product, so the link always lands on that product at that store. Prices move fast on Black Friday — the site says so and asks shoppers to confirm at the store before buying.

## The verdict, honestly

The verdict comes only from the size of the cut against the usual price:

- **Standout deal** — 40% off or more (a deep cut, well past a routine sale)
- **Solid deal** — 25–39% off (a real saving, not just a label)
- **Routine sale** — 10–24% off (a normal sale price, not a bargain)
- **Thin cut** — under 10% off (barely below the usual price)

The MacBook Neo at Target ($649.99, was $699.99 — 7% off) is labelled a thin cut on purpose: a sale label alone does not make a bargain.

## What the site does

- Search across product, store and category
- Filter by category (chips), store and minimum discount
- Sort by biggest discount, biggest dollar saving, lowest or highest price
- A detail page per deal (`#/deal/<id>`) with the full verdict, the check time and source, and the same product compared across other stores (AirPods Pro 3, for example, is $149 at Amazon, Walmart and Best Buy alike)
- A stats bar: 26 verified deals, deepest cut −68%, average discount, total savings on the board
- Responsive layout: a single-column layout on phones

## Layout

```
main.ts            entry program: stages app/ + screenshots/ to /output,
                   writes /output/dossier.json via vendor/makefun-frontend.ts
vendor/            makefun-frontend.ts (kit copy, unchanged)
app/
  index.html       page shell: header, stats, controls, results grid
  style.css        the whole look: dark "midnight sale" theme, amber accent
  deals.js         the 26 checked deals + store link builders
  filters.js       discount math, verdicts, filtering and sorting
  render.js        deal cards, detail page, stats bar
  main.js          bootstrap: controls, hash routing, rendering
screenshots/      3 real renders of the site (desktop board, filtered view, phone detail)
```

## Run it locally

```sh
node serve.ts            # serves app/ at http://localhost:8080
# or: python3 -m http.server 8080 --directory app
```

Build the hand-in output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
node cli/makefun.mjs check --repo .   # from the kit directory
```

## License

MIT — see [LICENSE](LICENSE).
