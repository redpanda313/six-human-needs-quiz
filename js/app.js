import { NEED_IDS, NEEDS } from "./needs.js";
import { FIXED_ITEM_COUNT, ITEMS } from "./questions.js";
import {
  buildResult,
  buildSacrificeItems,
  scoreFixedAnswers,
  selectSacrificeNeeds,
  shareText,
} from "./scoring.js";

const STORAGE_KEY = "sixNeedsQuiz.v1";
const FAMILY_KEY = "sixNeedsQuiz.family.v1";
const THEME_KEY = "sixNeedsQuiz.theme";

const els = {
  main: document.getElementById("main"),
  progressWrap: document.getElementById("progressWrap"),
  progressFill: document.getElementById("progressFill"),
  progressLabel: document.getElementById("progressLabel"),
  backBtn: document.getElementById("backBtn"),
  themeToggle: document.getElementById("themeToggle"),
};

function loadTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") {
    document.documentElement.setAttribute("data-theme", saved);
  }
}

function toggleTheme() {
  const current =
    document.documentElement.getAttribute("data-theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
}

function shuffle(list, seedText) {
  const arr = [...list];
  let seed = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    seed ^= seedText.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  const rand = () => {
    seed += 0x6d2b79f5;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function freshState() {
  return {
    name: "",
    phase: "welcome",
    index: 0,
    answers: {},
    orders: {},
    sacrificeItems: [],
    seed: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    result: null,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    return { ...freshState(), ...parsed };
  } catch {
    return freshState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadFamily() {
  try {
    return JSON.parse(localStorage.getItem(FAMILY_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveFamily(entries) {
  localStorage.setItem(FAMILY_KEY, JSON.stringify(entries.slice(-12)));
}

let state = loadState();

function currentItems() {
  if (state.phase === "sacrifice") return state.sacrificeItems;
  return ITEMS;
}

function currentItem() {
  return currentItems()[state.index];
}

function orderedOptions(item) {
  if (!state.orders[item.id]) {
    state.orders[item.id] = shuffle(
      item.options.map((option) => option.id),
      `${state.seed}:${item.id}`
    );
    saveState();
  }
  return state.orders[item.id].map((id) => item.options.find((option) => option.id === id));
}

function totalSteps() {
  return FIXED_ITEM_COUNT + (state.sacrificeItems.length || 0);
}

function stepNumber() {
  if (state.phase === "quiz") return state.index + 1;
  if (state.phase === "sacrifice") return FIXED_ITEM_COUNT + state.index + 1;
  return 0;
}

function setProgress() {
  const inQuiz = state.phase === "quiz" || state.phase === "sacrifice";
  els.progressWrap.hidden = !inQuiz;
  if (!inQuiz) return;
  const total = Math.max(totalSteps(), FIXED_ITEM_COUNT);
  const current = stepNumber();
  els.progressLabel.textContent =
    state.phase === "sacrifice"
      ? `Trade-off ${state.index + 1} of ${state.sacrificeItems.length}`
      : `Question ${current} of ${FIXED_ITEM_COUNT}`;
  els.progressFill.style.width = `${(current / total) * 100}%`;
}

function answered(item) {
  const value = state.answers[item.id];
  if (item.type === "rank") return Array.isArray(value) && value.length === item.options.length;
  if (item.type === "mostleast") return Boolean(value?.most && value?.least && value.most !== value.least);
  return Boolean(value);
}

function goWelcome() {
  state.phase = "welcome";
  saveState();
  render();
}

function startQuiz({ resume }) {
  if (!resume) {
    const name = state.name;
    state = freshState();
    state.name = name;
  }
  state.phase = "quiz";
  if (!resume) state.index = 0;
  saveState();
  render();
}

function beginSacrifice() {
  const scores = scoreFixedAnswers(state.answers);
  const needs = selectSacrificeNeeds(scores);
  state.sacrificeItems = buildSacrificeItems(needs);
  state.sacrificeItems.forEach((item) => {
    if (!state.orders[item.id]) {
      state.orders[item.id] = shuffle(
        item.options.map((option) => option.id),
        `${state.seed}:${item.id}`
      );
    }
  });
  state.phase = "sacrifice";
  state.index = 0;
  saveState();
  render();
}

function finishQuiz() {
  const result = buildResult({
    name: state.name,
    answers: state.answers,
    sacrificeItems: state.sacrificeItems,
  });
  state.result = result;
  state.phase = "results";
  const displayName = state.name || "Guest";
  const family = loadFamily().filter((entry) => entry.name !== displayName);
  family.push({
    name: displayName,
    takenAt: new Date().toISOString(),
    topTwo: result.topTwo,
    scores: result.scores,
    confidence: result.confidence.level,
  });
  saveFamily(family);
  saveState();
  render();
}

function next() {
  const items = currentItems();
  if (state.index < items.length - 1) {
    state.index += 1;
    saveState();
    render();
    return;
  }
  if (state.phase === "quiz") {
    beginSacrifice();
    return;
  }
  finishQuiz();
}

function back() {
  if (state.phase === "sacrifice" && state.index === 0) {
    state.phase = "quiz";
    state.index = ITEMS.length - 1;
    saveState();
    render();
    return;
  }
  if ((state.phase === "quiz" || state.phase === "sacrifice") && state.index > 0) {
    state.index -= 1;
    saveState();
    render();
    return;
  }
  if (state.phase === "quiz" && state.index === 0) {
    goWelcome();
  }
}

function choose(item, optionId) {
  if (item.type === "rank") {
    const current = Array.isArray(state.answers[item.id]) ? [...state.answers[item.id]] : [];
    const existing = current.indexOf(optionId);
    if (existing >= 0) current.splice(existing, 1);
    else if (current.length < item.options.length) current.push(optionId);
    state.answers[item.id] = current;
    saveState();
    render();
    return;
  }
  if (item.type === "mostleast") {
    const current = { ...(state.answers[item.id] || {}) };
    if (!current.most) current.most = optionId;
    else if (current.most === optionId) delete current.most;
    else if (!current.least) current.least = optionId;
    else if (current.least === optionId) delete current.least;
    else current.least = optionId;
    if (current.most === current.least) delete current.least;
    state.answers[item.id] = current;
    saveState();
    render();
    return;
  }
  state.answers[item.id] = optionId;
  saveState();
  render();
}

function renderWelcome() {
  const canResume = state.phase !== "results" && Object.keys(state.answers).length > 0;
  const family = loadFamily();
  els.main.innerHTML = `
    <section class="card">
      <p class="eyebrow">About 12 minutes · one question at a time</p>
      <h2>What is steering you right now?</h2>
      <p class="lead">This quiz uses everyday scenes — Saturdays, trips, group projects, small windfalls — to sketch the two drivers currently organizing your choices. Answer with what you would actually do, not what sounds admirable.</p>
      <p class="muted">There are no good or bad results. Top drivers can shift with seasons of life. Made for teens and adults.</p>
      <div class="field">
        <label for="nameInput">First name <span class="muted">(optional)</span></label>
        <input id="nameInput" maxlength="24" autocomplete="given-name" value="${escapeHtml(state.name)}" placeholder="Pete" />
      </div>
      <div class="actions">
        <button type="button" class="btn" id="startBtn">${canResume ? "Resume" : "Start the quiz"}</button>
        ${canResume ? `<button type="button" class="btn secondary" id="freshBtn">Start over</button>` : ""}
        ${family.length ? `<button type="button" class="btn ghost" id="familyBtn">Family comparison</button>` : ""}
      </div>
      <p class="hint">Progress stays on this device. Nothing is sent to a server.</p>
    </section>
  `;
  const nameInput = document.getElementById("nameInput");
  nameInput.addEventListener("input", () => {
    state.name = nameInput.value.trim();
    saveState();
  });
  document.getElementById("startBtn").addEventListener("click", () => {
    state.name = nameInput.value.trim();
    startQuiz({ resume: canResume });
  });
  document.getElementById("freshBtn")?.addEventListener("click", () => {
    const name = nameInput.value.trim();
    state = freshState();
    state.name = name;
    startQuiz({ resume: false });
  });
  document.getElementById("familyBtn")?.addEventListener("click", () => {
    state.phase = "family";
    saveState();
    render();
  });
}

function renderQuestion() {
  const item = currentItem();
  const options = orderedOptions(item);
  const value = state.answers[item.id];
  let body = "";
  if (item.type === "rank") {
    const order = Array.isArray(value) ? value : [];
    body = options
      .map((option) => {
        const rank = order.indexOf(option.id);
        const selected = rank >= 0;
        return `<button type="button" class="rank-item ${selected ? "selected" : ""}" data-id="${option.id}">
          <span class="badge">${selected ? rank + 1 : ""}</span>
          <span class="choice-text">${escapeHtml(option.text)}</span>
        </button>`;
      })
      .join("");
  } else if (item.type === "mostleast") {
    body = options
      .map((option) => {
        const mark = value?.most === option.id ? "Most" : value?.least === option.id ? "Least" : "";
        const selected = Boolean(mark);
        return `<button type="button" class="choice ${selected ? "selected" : ""}" data-id="${option.id}">
          <span class="badge">${mark ? mark[0] : ""}</span>
          <span class="choice-text">${escapeHtml(option.text)}${mark ? ` · ${mark} like me` : ""}</span>
        </button>`;
      })
      .join("");
  } else {
    body = options
      .map((option, index) => {
        const selected = value === option.id;
        return `<button type="button" class="choice ${selected ? "selected" : ""}" data-id="${option.id}">
          <span class="badge">${String.fromCharCode(65 + index)}</span>
          <span class="choice-text">${escapeHtml(option.text)}</span>
        </button>`;
      })
      .join("");
  }

  const hint =
    item.type === "rank"
      ? "Tap in order, from most like you to least like you. Tap again to undo."
      : item.type === "mostleast"
        ? "Tap once for most like you, then tap a different line for least like you."
        : "Pick what you would actually do under a little pressure.";

  els.main.innerHTML = `
    <section class="card">
      <p class="eyebrow">${escapeHtml(item.section)}</p>
      <h2>${escapeHtml(item.prompt)}</h2>
      <p class="hint">${hint}</p>
      <div class="stack">${body}</div>
      <div class="actions">
        <button type="button" class="btn" id="nextBtn" ${answered(item) ? "" : "disabled"}>
          ${isLastStep() ? "See results" : "Continue"}
        </button>
      </div>
    </section>
  `;

  els.main.querySelectorAll("[data-id]").forEach((button) => {
    button.addEventListener("click", () => choose(item, button.getAttribute("data-id")));
  });
  document.getElementById("nextBtn").addEventListener("click", () => {
    if (answered(item)) next();
  });
}

function isLastStep() {
  if (state.phase === "quiz") return false;
  return state.phase === "sacrifice" && state.index === state.sacrificeItems.length - 1;
}

function barChart(result) {
  return `<div class="bars">${NEED_IDS.map((id) => {
    const pct = Math.round((result.scores[id] / result.maxScore) * 100);
    return `<div class="bar-row">
      <div class="bar-label"><span>${NEEDS[id].name}</span><span>${result.scores[id]}</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${NEEDS[id].color}"></div></div>
    </div>`;
  }).join("")}</div>`;
}

function renderResults() {
  const result = state.result || buildResult({
    name: state.name,
    answers: state.answers,
    sacrificeItems: state.sacrificeItems,
  });
  const [first, second] = result.topTwo;
  const who = result.name ? `${escapeHtml(result.name)}, your` : "Your";
  els.main.innerHTML = `
    <section class="card">
      <p class="eyebrow">Current drivers</p>
      <h2>${who} top two right now</h2>
      <div class="top-pair">
        ${[first, second]
          .map(
            (id, index) => `<article class="driver">
              <p class="driver-kicker">${index === 0 ? "Primary" : "Second"}</p>
              <h3>${NEEDS[id].name}</h3>
              <p>${NEEDS[id].tagline}</p>
              <p>${NEEDS[id].explanation}</p>
            </article>`
          )
          .join("")}
      </div>
      <article class="driver">
        <p class="driver-kicker">The combination</p>
        <h3>${NEEDS[first].name} + ${NEEDS[second].name}</h3>
        <p>${result.pairBlurb}</p>
      </article>
      <div>
        <h3>All six scores</h3>
        ${barChart(result)}
      </div>
      <div>
        <h3>Met vs hungry</h3>
        <div class="pills">
          ${result.meters
            .map(
              (meter) =>
                `<span class="pill ${meter.status === "hungry" ? "hungry" : ""}">${NEEDS[meter.id].name}: ${meter.label}</span>`
            )
            .join("")}
        </div>
        <p class="hint" style="margin-top:10px">${NEEDS[first].hungry && result.hunger[first] ? NEEDS[first].hungry : NEEDS[first].met}</p>
      </div>
      <div class="note ${result.confidence.level === "lower" ? "warn" : ""}">
        <strong>Confidence: ${result.confidence.level}</strong>
        <p>${result.confidence.notes.join(" ")}</p>
      </div>
      <div class="stack">
        <h3>What this means in practice</h3>
        ${[first, second]
          .map(
            (id) => `<article class="driver">
              <h3>${NEEDS[id].name}</h3>
              <p><strong>Healthy ways to meet it.</strong> ${NEEDS[id].healthy}</p>
              <p><strong>When it runs the show.</strong> ${NEEDS[id].unhealthy}</p>
            </article>`
          )
          .join("")}
      </div>
      <p class="muted">This reflects current drivers, which can shift with a new job, a move, a relationship, or a season of life. Take it again later if the picture changes.</p>
      <div class="actions two-col">
        <button type="button" class="btn" id="shareBtn">Copy / share summary</button>
        <button type="button" class="btn secondary" id="retakeBtn">Retake</button>
        <button type="button" class="btn ghost" id="familyBtn">Family comparison</button>
        <button type="button" class="btn ghost" id="homeBtn">Home</button>
      </div>
      <p class="hint" id="shareStatus"></p>
    </section>
  `;
  document.getElementById("shareBtn").addEventListener("click", async () => {
    const text = shareText(result);
    const status = document.getElementById("shareStatus");
    try {
      if (navigator.share) {
        await navigator.share({ title: "Current Drivers", text });
        status.textContent = "Shared.";
      } else {
        await navigator.clipboard.writeText(text);
        status.textContent = "Copied a text summary.";
      }
    } catch {
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = "Copied a text summary.";
      } catch {
        status.textContent = text;
      }
    }
  });
  document.getElementById("retakeBtn").addEventListener("click", () => {
    const name = state.name;
    state = freshState();
    state.name = name;
    startQuiz({ resume: false });
  });
  document.getElementById("familyBtn").addEventListener("click", () => {
    state.phase = "family";
    saveState();
    render();
  });
  document.getElementById("homeBtn").addEventListener("click", goWelcome);
}

function renderFamily() {
  const family = loadFamily();
  els.main.innerHTML = `
    <section class="card">
      <p class="eyebrow">This device only</p>
      <h2>Family comparison</h2>
      <p class="lead">Each finished quiz on this phone or computer is saved here. Nothing leaves the device.</p>
      ${
        family.length
          ? `<table class="family-table">
              <thead><tr><th>Name</th><th>Top two</th><th>When</th></tr></thead>
              <tbody>
                ${family
                  .slice()
                  .reverse()
                  .map((entry) => {
                    const when = new Date(entry.takenAt);
                    return `<tr>
                      <td>${escapeHtml(entry.name)}</td>
                      <td>${entry.topTwo.map((id) => NEEDS[id].name).join(" · ")}</td>
                      <td>${when.toLocaleDateString()}</td>
                    </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>`
          : `<p class="muted">No saved results yet.</p>`
      }
      <div class="actions">
        <button type="button" class="btn" id="homeBtn">Back home</button>
        ${family.length ? `<button type="button" class="btn secondary" id="clearFamilyBtn">Clear saved results</button>` : ""}
      </div>
    </section>
  `;
  document.getElementById("homeBtn").addEventListener("click", goWelcome);
  document.getElementById("clearFamilyBtn")?.addEventListener("click", () => {
    saveFamily([]);
    render();
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function render() {
  setProgress();
  if (state.phase === "welcome") renderWelcome();
  else if (state.phase === "quiz" || state.phase === "sacrifice") renderQuestion();
  else if (state.phase === "results") renderResults();
  else if (state.phase === "family") renderFamily();
  else renderWelcome();
  els.main.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

els.backBtn.addEventListener("click", back);
els.themeToggle.addEventListener("click", toggleTheme);
loadTheme();
render();
