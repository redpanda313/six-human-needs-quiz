import { NEED_IDS } from "../js/needs.js";
import { FIXED_ITEM_COUNT, ITEMS } from "../js/questions.js";
import { balanceReport } from "../js/scoring.js";

const report = balanceReport();
console.log("Fixed items:", FIXED_ITEM_COUNT);
console.log("Max possible by need:", report.max);
console.log(
  `Spread: ${report.lowest}–${report.highest} (${report.spreadPct.toFixed(2)}%)`
);

if (FIXED_ITEM_COUNT < 30 || FIXED_ITEM_COUNT > 40) {
  console.error("Fixed item count should sit between 30 and 40.");
  process.exit(1);
}

ITEMS.forEach((item) => {
  if (item.type === "choice" || item.type === "frustration" || item.type === "mostleast") {
    const needs = item.options.map((option) => option.need).sort().join(",");
    const expected = [...NEED_IDS].sort().join(",");
    if (needs !== expected) {
      console.error(`${item.id} does not cover all six needs: ${needs}`);
      process.exit(1);
    }
  }
});

const types = new Set(ITEMS.map((item) => item.type));
for (const needed of ["choice", "tradeoff", "rank", "mostleast", "frustration"]) {
  if (!types.has(needed)) {
    console.error("Missing item type:", needed);
    process.exit(1);
  }
}

if (!report.withinTen) {
  console.error("Max scores are not within 10% across needs.");
  process.exit(1);
}

const missing = NEED_IDS.filter((id) => !report.max[id]);
if (missing.length) {
  console.error("Needs with no scoring opportunity:", missing);
  process.exit(1);
}

console.log("Balance check passed.");
