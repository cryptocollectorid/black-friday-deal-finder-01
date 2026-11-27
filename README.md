[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/cryptocollectorid/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/cryptocollectorid/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Black Friday Deal Finder 2026

A static deal-finder site for Black Friday & Cyber Monday 2026, built for the
[make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01).

**26 real deals**, each found and price-checked at its store on 27 Nov 2026
(Black Friday itself). Every deal shows the product, store, store link, sale
price, usual price, discount, the source the price was read from, and the
check time — plus an honest verdict: **all-time low**, **strong deal**,
**good deal**, or **modest cut** (small cuts are labelled as such, not dressed
up as bargains).

## Features

- Search across all deals
- Filter by category (Audio, Laptops, TVs, Phones & Wearables, Gaming, Home & Kitchen, Storage & PC), store (Amazon, Best Buy, Walmart, Target), and minimum discount (30%+, 40%+, 50%+)
- Sort by biggest discount, biggest saving, lowest or highest price
- A detail page for every deal with the full price breakdown, the verdict explained, and related deals
- Responsive layout — works on desktop and on a phone
- Runs offline from static files; nothing loads over the network

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Or open `app/index.html` directly in a desktop browser.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the vendored
`vendor/makefun-frontend.ts` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How the prices were checked

Each price was read on 27 Nov 2026 from the named store or from a deals
source that names the store; the source is printed on every deal. Prices move
fast on Black Friday — the site tells shoppers to confirm the live price at
checkout. This site is not affiliated with any store and earns nothing from
the links.

## License

MIT — see [LICENSE](LICENSE).
