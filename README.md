# boostx-1228

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261228-2000.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261228-2000/a5044673838-gif/boostx-1228/rank.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261228-2000/a5044673838-gif/boostx-1228/reward.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000)

Entry for the make.fun daily Boost X round `boost-x-daily-20261228-2000`
(opened 2026-12-29 04:00 CST, deadline 2026-12-30 04:00 CST).

For this round I published four quote posts on X, each quoting a post from
the @makefunai account and adding my own take. This repository records the
four quote-post URLs in `POSTS.json` and ships a small validator that checks
the manifest and copies it to the output directory for scoring.

## Quote posts

| # | Quote post | Original quoted |
|---|------------|-----------------|
| 1 | https://x.com/ibx1112599/status/2137840213724643646 | https://x.com/makefunai/status/2137766358540824865 |
| 2 | https://x.com/ibx1112599/status/2137842657569423490 | https://x.com/makefunai/status/2137645462320742699 |
| 3 | https://x.com/ibx1112599/status/2137845213662196135 | https://x.com/makefunai/status/2137528415880421533 |
| 4 | https://x.com/ibx1112599/status/2137848609433620703 | https://x.com/makefunai/status/2137443756072661122 |

## Files

- `POSTS.json` — the manifest: a single `posts` key holding the four
  quote-post URLs, in the order they were published.
- `main.ts` — the entrypoint. Node.js 22, standard library only, no network
  access. It validates `POSTS.json` (single `posts` key, exactly four
  entries, each an `https://x.com/ibx1112599/status/<digits>` URL, no
  duplicates) and then copies the file byte for byte into
  `MAKEFUN_OUTPUT_DIR` (default `/output`). Any validation problem exits
  with status 1 and a printed reason.
- `LICENSE` — MIT license for this repository.

## Running

```sh
MAKEFUN_OUTPUT_DIR=./out node --experimental-strip-types main.ts
```

This writes `./out/POSTS.json`, byte-identical to the checked-in manifest —
the validator copies the original bytes rather than re-serializing the JSON,
so formatting never drifts between the repo and the scored output. Omit
`MAKEFUN_OUTPUT_DIR` (or leave it empty) to write to `/output` instead.
