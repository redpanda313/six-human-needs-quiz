import { simulatePreference } from "../js/scoring.js";

const patterns = [
  { primary: "certainty", secondary: "variety" },
  { primary: "love", secondary: "contribution" },
  { primary: "significance", secondary: "growth" },
  { primary: "growth", secondary: "certainty" },
  { primary: "variety", secondary: "love" },
  { primary: "contribution", secondary: "significance" },
  { primary: "certainty", secondary: "love" },
  { primary: "growth", secondary: "contribution" },
];

let failed = 0;
for (const pattern of patterns) {
  const result = simulatePreference(pattern.primary, pattern.secondary);
  const got = result.topTwo;
  const ok = got[0] === pattern.primary && got[1] === pattern.secondary;
  console.log(
    `${pattern.primary}+${pattern.secondary}: got ${got.join(" + ")} | scores`,
    result.scores,
    ok ? "OK" : "FAIL"
  );
  if (!ok) failed += 1;
}

if (failed) {
  console.error(`${failed} pattern(s) missed the expected top two.`);
  process.exit(1);
}

console.log("Pattern check passed.");
