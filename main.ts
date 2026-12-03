import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one original 10-minute, high-protein breakfast recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22+, stdlib only. Deterministic: the same bytes every run.

const RECIPE = `Sunrise Smash — Cheesy Oat-Egg Fritter on Toast
Serves 1 · 10 minutes · one pan · about 38 g protein

Ingredients
- 2 eggs
- 40 g rolled oats
- 100 g Greek yogurt
- 30 g grated cheddar
- 1 slice of bread
- 50 g frozen peas
- 1 tsp butter or oil
- Salt, black pepper and chilli flakes

Method
1. Beat the eggs with the yogurt, then stir in the oats, cheddar, peas, a pinch of salt and a good grind of pepper. Leave 1 minute so the oats soften.
2. Melt the butter in a pan over medium heat. Toast the bread 1 minute each side, then set it aside.
3. Pour the batter into the same pan and press it into a thick round. Cook 3 minutes, until the underside is golden and the top is just set.
4. Flip and cook 2 minutes more until golden all over and cooked through.
5. Slide the fritter onto the toast, scatter chilli flakes over the top and eat straight away.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
