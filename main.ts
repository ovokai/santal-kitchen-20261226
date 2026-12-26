// Santal 33 at the Kitchen Table: a beginner's perfume recipe.
// Zero-dependency Node/TypeScript program: it assembles one short recipe
// text (at most 1000 characters) and writes it to entry.txt in the output
// directory provided by the grader.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 1: List every ingredient with its grams for a 100 gram batch.
// The batch is mostly perfumer's alcohol, with dipropylene glycol (DPG)
// as a helper solvent; the aroma materials total about 15% of the batch,
// a realistic eau de parfum strength. Very potent or powdery materials
// (ambroxan, violet leaf, leather) are used as 10% dilutions in DPG so a
// beginner can weigh them accurately on a small kitchen scale.
const ingredients: Array<[string, number]> = [
  ["perfumer's alcohol (190-proof)", 81.0],
  ["DPG (dipropylene glycol)", 4.0],
  ["sandalwood oil", 6.0],
  ["cedarwood oil", 3.0],
  ["ambroxan 10% in DPG", 2.0],
  ["cardamom oil", 1.2],
  ["cypriol (papyrus note)", 1.0],
  ["orris butter (iris)", 0.8],
  ["violet leaf 10% in DPG", 0.6],
  ["leather accord (birch tar 10%)", 0.4],
];

// Step 2: Sanity-check the formula before writing anything: the grams
// must add up to exactly 100.0 for the promised 100 gram batch.
const totalGrams = ingredients.reduce((sum, [, grams]) => sum + grams, 0);
if (Math.abs(totalGrams - 100) > 0.001) {
  throw new Error(`Formula sums to ${totalGrams} g, not 100 g`);
}

// Step 3: Render the ingredient list as one compact line, each material
// with its grams, so the proportions are easy to follow at the table.
const ingredientLine = ingredients
  .map(([name, grams]) => `${name} ${grams.toFixed(1)} g`)
  .join("; ");

// Step 4: Assemble the full recipe text: title, ingredients, simple
// mixing steps, maceration/curing time, and a clear safety warning.
const recipe = [
  "Santal 33-Inspired Kitchen Perfume (100 g)",
  `Ingredients: ${ingredientLine}. Total: 100.0 g.`,
  "Method: 1) Weigh all (0.01 g scale) into an amber bottle. " +
    "2) Stir ambroxan and orris into the DPG; warm bottle in warm " +
    "water 5 min until clear. 3) Add sandalwood, cedar, cypriol, then " +
    "cardamom, violet, leather. 4) Add alcohol, cap, shake 1 min.",
  "Macerate dark/cool 4 weeks, shaking daily in week 1; rest 1 week, " +
    "coffee-filter into a spray bottle. Curing softens the scent " +
    "and improves longevity.",
  "Safety: flammable - keep from flames, eyes and children. Patch-test a " +
    "drop inside the elbow; wait 24 h before wearing. Stop if redness or " +
    "itching occurs; never on broken skin; obey supplier limits.",
].join("\n");

// Step 5: Guard the contest limit: the text must be 1-1000 characters.
const charCount = [...recipe].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`Recipe is ${charCount} characters, outside 1-1000`);
}

// Step 6: Write entry.txt into the grader's output directory (falling
// back to a local folder when run by hand). Create the directory if
// needed, never delete or chmod the directory itself, and make the
// written file readable (0644).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe + "\n", "utf8");
chmodSync(outPath, 0o644);

console.log(`Wrote ${outPath}: ${charCount} characters, ${totalGrams.toFixed(1)} g total.`);
