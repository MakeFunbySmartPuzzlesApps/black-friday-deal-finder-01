# Deal Beacon

[![Make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/MakeFunbySmartPuzzlesApps/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/MakeFunbySmartPuzzlesApps/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

Deal Beacon is a static Black Friday and Cyber Monday deal finder for the
[Make.fun](https://make.fun/c/black-friday-deal-finder-01) competition
`black-friday-deal-finder-01`: 1,133 real deals from 514 merchants, each with
its product, store, store link, sale price, usual price, discount, check time,
source, and an honest signal saying whether it is really a deal.

## What it does

- Searchable and filterable by category, store, and discount (any / 30%+ /
  40%+ / 50%+), sorted by biggest % off, biggest saving, or lowest price.
- A detail page for every deal (`#/deal/<id>`) with price, saving, verdict,
  store, category, check time, source, and store link.
- Works on desktop and phone, from static files only — no network requests,
  no build step.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open `app/index.html` directly.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` via the unchanged
`vendor/makefun-frontend.ts`.

## Screenshots

- `screenshots/1-deals.jpg` — deal board, 1280x800
- `screenshots/2-deal.jpg` — deal detail, 1280x800
- `screenshots/3-deal-phone.jpg` — deal detail on phone, 390x844

Every price was read on 28 November 2026 from the store or a deals source
that names the store. Prices can change — open the store link to confirm
before you buy. Deal Beacon is an independent deal finder, not affiliated
with any store named here.

## Licence

MIT — see [LICENSE](LICENSE).
