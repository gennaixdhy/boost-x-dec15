# boost-x-dec15

[![make.fun · boost-x-daily-20261214-2000](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261214-2000/gennaixdhy/boost-x-dec15/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261214-2000/gennaixdhy/boost-x-dec15/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)

Four quote posts boosting make.fun on X for the daily edition
`boost-x-daily-20261214-2000` (opened 15 Dec 2026 03:00 WIB,
closes 16 Dec 2026 03:00 WIB), entered by @74gennaixdhy.

Each quote answers a different @makefunai pool post from the
floor post onward, in its own words, carrying make.fun, a tag
of @makefunai and the entrant's play code; each answered post
also carries a like from the same account. The four addresses
sit in `POSTS.json`.

## Running it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates the address list (one account, no repeats,
one to four posts) and writes a stable copy to
`$MAKEFUN_OUTPUT_DIR/posts.json`. Node 22, standard library
only, no network calls.

## License

MIT — see `LICENSE`.
