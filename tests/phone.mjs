import puppeteer from "puppeteer-core";
import fs from "node:fs";

const BASE = process.env.QUIZ_URL || "http://127.0.0.1:4173/";
const OUT = "/tmp/quiz-phone";
fs.mkdirSync(OUT, { recursive: true });

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function shot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
}

async function clickText(page, text) {
  const clicked = await page.evaluate((label) => {
    const buttons = [...document.querySelectorAll("button")];
    const match = buttons.find((button) => button.textContent.trim() === label);
    if (!match) return false;
    match.click();
    return true;
  }, text);
  if (!clicked) throw new Error(`Button not found: ${text}`);
}

async function answerCurrent(page, primary, secondary) {
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("sixNeedsQuiz.v1")));
  const heading = await page.$eval("h2", (el) => el.textContent);
  const hint = await page.$eval(".hint", (el) => el.textContent);
  const ids = await page.$$eval("[data-id]", (nodes) => nodes.map((node) => node.getAttribute("data-id")));

  const needFromId = (id) => {
    const tail = id.split("-").pop();
    const map = {
      c: "certainty",
      v: "variety",
      s: "significance",
      l: "love",
      g: "growth",
      n: "contribution",
      certainty: "certainty",
      variety: "variety",
      significance: "significance",
      love: "love",
      growth: "growth",
      contribution: "contribution",
    };
    return map[tail];
  };

  if (hint.includes("Tap in order")) {
    const ordered = [...ids].sort((a, b) => {
      const rank = (id) => {
        const need = needFromId(id);
        if (need === primary) return 0;
        if (need === secondary) return 1;
        return 2;
      };
      return rank(a) - rank(b);
    });
    for (const id of ordered) {
      await page.click(`[data-id="${id}"]`);
      await sleep(30);
    }
  } else if (hint.includes("most like you")) {
    const most =
      ids.find((id) => needFromId(id) === primary) ||
      ids.find((id) => needFromId(id) === secondary) ||
      ids[0];
    const least =
      [...ids].reverse().find((id) => needFromId(id) !== primary && needFromId(id) !== secondary) ||
      ids.find((id) => id !== most);
    await page.click(`[data-id="${most}"]`);
    await sleep(30);
    await page.click(`[data-id="${least}"]`);
  } else {
    const choice =
      ids.find((id) => needFromId(id) === primary) ||
      ids.find((id) => needFromId(id) === secondary) ||
      ids[0];
    await page.click(`[data-id="${choice}"]`);
  }

  await sleep(40);
  const continueBtn = await page.$("#nextBtn");
  if (!continueBtn) throw new Error(`No continue on: ${heading}`);
  const disabled = await page.$eval("#nextBtn", (el) => el.disabled);
  if (disabled) throw new Error(`Continue stayed disabled on: ${heading} / ${JSON.stringify(state?.answers)}`);
  await page.click("#nextBtn");
  await sleep(50);
}

async function runPattern(page, { name, primary, secondary, expect }) {
  await page.goto(BASE, { waitUntil: "networkidle0" });
  await page.evaluate(() => localStorage.removeItem("sixNeedsQuiz.v1"));
  await page.goto(BASE, { waitUntil: "networkidle0" });
  await page.type("#nameInput", name);
  await clickText(page, "Start the quiz");
  await page.waitForSelector("#nextBtn");

  // refresh mid-quiz after first answer path starts
  await answerCurrent(page, primary, secondary);
  await page.reload({ waitUntil: "networkidle0" });
  const progress = await page.$eval("#progressLabel", (el) => el.textContent);
  if (!progress.includes("Question 2")) {
    throw new Error(`Autosave failed, progress was ${progress}`);
  }

  for (let i = 0; i < 50; i += 1) {
    const onResults = await page.$("#shareBtn");
    if (onResults) break;
    const next = await page.$("#nextBtn");
    if (!next) throw new Error("Left the question flow unexpectedly");
    await answerCurrent(page, primary, secondary);
  }

  await page.waitForSelector("#shareBtn");
  const top = await page.$$eval(".driver h3", (nodes) => nodes.slice(0, 2).map((node) => node.textContent.trim()));
  const confidence = await page.$eval(".note strong", (el) => el.textContent);
  await shot(page, `results-${primary}-${secondary}`);
  if (top[0] !== expect[0] || top[1] !== expect[1]) {
    throw new Error(`${name}: expected ${expect.join(" + ")}, got ${top.join(" + ")}`);
  }
  return { top, confidence };
}

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu"],
});

const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

await page.goto(BASE, { waitUntil: "networkidle0" });
await shot(page, "welcome");
const title = await page.title();
if (!title.includes("Current Drivers")) throw new Error("Unexpected title");

// back button check
await page.type("#nameInput", "Alex");
await clickText(page, "Start the quiz");
await page.waitForSelector("#nextBtn");
await shot(page, "question-1");
await page.click("#backBtn");
await page.waitForSelector("#startBtn");

const results = [];
results.push(
  await runPattern(page, {
    name: "Sam",
    primary: "certainty",
    secondary: "variety",
    expect: ["Certainty", "Variety"],
  })
);
results.push(
  await runPattern(page, {
    name: "Riley",
    primary: "love",
    secondary: "contribution",
    expect: ["Love & Connection", "Contribution"],
  })
);
results.push(
  await runPattern(page, {
    name: "Jordan",
    primary: "significance",
    secondary: "growth",
    expect: ["Significance", "Growth"],
  })
);

await clickText(page, "Family comparison");
await page.waitForSelector(".family-table");
await shot(page, "family");
const rows = await page.$$eval(".family-table tbody tr", (nodes) => nodes.length);
if (rows < 3) throw new Error(`Expected family rows, got ${rows}`);

await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "dark" }]);
await page.goto(BASE, { waitUntil: "networkidle0" });
await shot(page, "welcome-dark");

console.log(JSON.stringify({ ok: true, results, rows }, null, 2));
await browser.close();
