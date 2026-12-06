# Hot Take

[![Rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/muhamadyusufseptian6-lab/makefun-u-pucuys-hot-take-adf310bb/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![Reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/muhamadyusufseptian6-lab/makefun-u-pucuys-hot-take-adf310bb/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![Bounty](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

One line, 82 characters: my most controversial but true take on AI coding agents,
stated as a single sentence with no hedging, for the
[Hot Take](https://make.fun/bounty/u-pucuys-hot-take-adf310bb) bounty on make.fun.

## The line

> All 214 tests pass and the bug still ships, because the agent wrote the tests too.

## How it works

`main.ts` (Node, stdlib only, deterministic, no network) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. A self-validation guard checks the kit gate
before writing: UTF-8 text, 1–199 characters, a single non-blank line.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Tests

```sh
node test.mjs
```

`test.mjs` checks the gate (1–199 chars, single line, one sentence), the
winning line byte for byte, stdlib-only imports, and determinism (two runs
into separate directories produce byte-identical output).

## License

MIT — see [LICENSE](LICENSE).

---
Built for the make.fun Hot Take bounty. Referral: 515temp1
