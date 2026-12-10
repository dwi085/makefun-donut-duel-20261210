# Donut Duel: Recipes Go Head to Head

[![Donut Duel](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![Rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/dwi085/makefun-donut-duel-20261210/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![Reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/dwi085/makefun-donut-duel-20261210/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

A make.fun entry for **Donut Duel: Recipes Go Head to Head** — one complete,
beginner-friendly fried donut recipe with a maple glaze, written to be cooked
for real: exact ingredient amounts, step-by-step timing and temperatures, and
a glaze described as precisely as the dough.

## How it works

`main.ts` (Node) writes a single recipe text to `/output/entry.txt` — UTF-8,
766 characters, within the 1–1000 character gate. The program is fully
deterministic: no network, no randomness, no timestamps, so two runs produce
byte-identical output.

## The recipe

Maple-glazed fried donuts (makes 12): a yeasted dough of bread flour, sugar,
instant yeast, salt, eggs, warm milk, soft butter and vanilla — kneaded,
risen 1 hour, rolled 1.5cm thick, cut into rings, rested 30 minutes, then
fried at 175°C (kept at 170–180°C) for 60–75 seconds per side until deep
golden. Finished with a maple glaze of icing sugar, maple syrup, milk and
salt, dipped while warm and left to set for 10 minutes.

## Verify

```sh
node main.ts
sha256sum /output/entry.txt
```

Two runs give the same sha256: `16132c3e7da50679e7882bb9a7c8fe4f1bfa4b4fa60040f8e1501e62fa0d7d0d`.

## License

MIT — see [LICENSE](LICENSE).
