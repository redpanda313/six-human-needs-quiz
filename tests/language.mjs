import { ITEMS, SACRIFICE_PAIRS } from "../js/questions.js";

const banned = [
  "secure",
  "security",
  "safe",
  "safety",
  "certain",
  "certainty",
  "predictable",
  "stability",
  "stable",
  "comfort",
  "comfortable",
  "adventure",
  "adventurous",
  "variety",
  "surprise",
  "surprising",
  "novelty",
  "spontaneous",
  "excitement",
  "exciting",
  "thrill",
  "important",
  "importance",
  "significance",
  "significant",
  "special",
  "unique",
  "recognition",
  "admire",
  "admiration",
  "status",
  "respect",
  "love",
  "loving",
  "connection",
  "connected",
  "belong",
  "belonging",
  "intimacy",
  "learn",
  "learning",
  "growth",
  "grow",
  "growing",
  "master",
  "mastery",
  "improve",
  "improvement",
  "develop",
  "development",
  "contribute",
  "contribution",
  "give back",
  "giving back",
  "help others",
  "make a difference",
];

function hits(text) {
  const lower = text.toLowerCase();
  return banned.filter((word) => {
    if (word.includes(" ")) return lower.includes(word);
    const re = new RegExp(`\\b${word}\\b`, "i");
    return re.test(text);
  });
}

const problems = [];
ITEMS.forEach((item) => {
  item.options.forEach((option) => {
    const found = hits(option.text);
    if (found.length) problems.push(`${item.id}/${option.id}: ${found.join(", ")} :: ${option.text}`);
  });
});

Object.entries(SACRIFICE_PAIRS).forEach(([key, pair]) => {
  Object.entries(pair.options).forEach(([need, text]) => {
    const found = hits(text);
    if (found.length) problems.push(`sacrifice ${key}/${need}: ${found.join(", ")} :: ${text}`);
  });
});

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log("Language check passed.");
