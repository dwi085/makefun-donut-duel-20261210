import { mkdirSync, writeFileSync } from "node:fs";

// Donut Duel entry: one complete, beginner-friendly donut recipe.
// Writes exactly one UTF-8 text (1-1000 chars) to /output/entry.txt.
// Deterministic: no network, no randomness, no timestamps.
const recipe = `MAPLE-GLAZED FRIED DONUTS - makes 12.

Dough: 500g bread flour, 60g sugar, 7g instant yeast, 8g salt, 2 eggs, 180ml warm milk (40°C), 60g soft butter, 1 tsp vanilla.
Mix flour, sugar, yeast and salt. Add eggs, milk and vanilla; knead 8 min. Work in the butter; knead 5 min more until smooth and elastic. Cover and rise 1 hour until doubled.
Roll out 1.5cm thick. Cut 12 rings with an 8cm cutter and a 3cm hole. Rest 30 min until puffy.
Heat oil to 175°C and keep it at 170-180°C. Fry 3-4 at a time, 60-75 seconds per side, until deep golden. Drain on paper towels; cut one open to check no raw dough remains.
Glaze: whisk 120g icing sugar, 3 tbsp maple syrup, 2 tbsp milk and a pinch of salt until smooth. Dip the warm donuts, let set 10 min, and serve the same day.`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe, "utf8");
