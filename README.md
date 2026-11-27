# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Tuapaaas/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Tuapaaas/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealBeacon — a Black Friday 2026 deal finder with 38 real deals, each checked by hand against a named deals source on 27 November 2026, with an honest verdict on every deal (new low / strong price / routine cut). Search, filters by category, store and minimum discount, five sort orders, a detail page per deal that explains why it is a deal and shows the same product at other stores, and a phone layout. The site loads nothing from the network and tracks nothing; store links go to the store's own search for the product.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Or serve the site directly:

```sh
python3 -m http.server 8080 -d app
```

Then open http://localhost:8080.

---

<sub>Entered on [make.fun](https://make.fun/?ref=apaan-tu&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
