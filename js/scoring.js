import { NEED_IDS, NEEDS, pairBlurb, pairKey } from "./needs.js";
import { ITEMS, SACRIFICE_PAIRS } from "./questions.js";

export const RANK_POINTS = [4, 3, 2, 1];
export const MOST_POINTS = 3;
export const OTHER_POINTS = 1;
export const LEAST_POINTS = 0;
export const CHOICE_POINTS = 3;
export const SACRIFICE_POINTS = 5;

export function emptyScores() {
  return Object.fromEntries(NEED_IDS.map((id) => [id, 0]));
}

export function cloneScores(scores) {
  return { ...scores };
}

export function addScore(scores, need, points) {
  scores[need] = (scores[need] || 0) + points;
}

export function itemById(id) {
  return ITEMS.find((item) => item.id === id);
}

export function optionById(item, optionId) {
  return item.options.find((option) => option.id === optionId);
}

export function scoreAnswer(item, answer, scores) {
  if (answer == null) return;
  if (item.type === "choice" || item.type === "tradeoff" || item.type === "frustration") {
    const option = optionById(item, answer);
    if (option) addScore(scores, option.need, CHOICE_POINTS);
    return;
  }
  if (item.type === "rank") {
    if (!Array.isArray(answer)) return;
    answer.forEach((optionId, index) => {
      const option = optionById(item, optionId);
      if (option) addScore(scores, option.need, RANK_POINTS[index] ?? 0);
    });
    return;
  }
  if (item.type === "mostleast") {
    if (!answer || !answer.most || !answer.least) return;
    item.options.forEach((option) => {
      if (option.id === answer.most) addScore(scores, option.need, MOST_POINTS);
      else if (option.id === answer.least) addScore(scores, option.need, LEAST_POINTS);
      else addScore(scores, option.need, OTHER_POINTS);
    });
  }
}

export function scoreFixedAnswers(answers) {
  const scores = emptyScores();
  ITEMS.forEach((item) => scoreAnswer(item, answers[item.id], scores));
  return scores;
}

export function rankNeeds(scores) {
  return [...NEED_IDS].sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];
    return NEED_IDS.indexOf(a) - NEED_IDS.indexOf(b);
  });
}

export function selectSacrificeNeeds(scores) {
  const ranked = rankNeeds(scores);
  const third = scores[ranked[2]];
  const fourth = scores[ranked[3]];
  const spread = scores[ranked[0]] - scores[ranked[5]];
  const closeFourth = fourth >= third - Math.max(4, Math.round(spread * 0.08));
  return closeFourth ? ranked.slice(0, 4) : ranked.slice(0, 3);
}

export function buildSacrificeItems(needIds) {
  const items = [];
  for (let i = 0; i < needIds.length; i += 1) {
    for (let j = i + 1; j < needIds.length; j += 1) {
      const a = needIds[i];
      const b = needIds[j];
      const key = pairKey(a, b);
      const template = SACRIFICE_PAIRS[key];
      if (!template) continue;
      items.push({
        id: `sac-${key}`,
        type: "tradeoff",
        section: "What you would keep",
        sacrifice: true,
        prompt: template.prompt,
        options: [
          { id: `sac-${key}-${a}`, need: a, text: template.options[a] },
          { id: `sac-${key}-${b}`, need: b, text: template.options[b] },
        ],
      });
    }
  }
  return items;
}

export function scoreSacrificeAnswers(items, answers, scores) {
  items.forEach((item) => {
    const option = optionById(item, answers[item.id]);
    if (option) addScore(scores, option.need, SACRIFICE_POINTS);
  });
  return scores;
}

export function hungerFromAnswers(answers) {
  const hunger = emptyScores();
  ITEMS.filter((item) => item.type === "frustration").forEach((item) => {
    const option = optionById(item, answers[item.id]);
    if (option) addScore(hunger, option.need, 1);
  });
  return hunger;
}

export function consistencyReport(answers) {
  const flags = [];
  ITEMS.filter((item) => item.consistencyWith).forEach((item) => {
    const current = answers[item.id];
    const prior = answers[item.consistencyWith];
    if (!current || !prior) return;
    const currentItem = item;
    const priorItem = itemById(item.consistencyWith);
    const currentNeed = optionById(currentItem, current)?.need;
    const priorNeed =
      priorItem.type === "mostleast"
        ? optionById(priorItem, prior.most)?.need
        : optionById(priorItem, prior)?.need;
    if (!currentNeed || !priorNeed) return;
    if (item.consistencyNeeds) {
      const watch = item.consistencyNeeds;
      if (watch.includes(currentNeed) && watch.includes(priorNeed) && currentNeed !== priorNeed) {
        flags.push({
          itemId: item.id,
          pair: watch,
          detail: `${NEEDS[priorNeed].name} vs ${NEEDS[currentNeed].name}`,
        });
      }
      return;
    }
    if (currentNeed !== priorNeed) {
      flags.push({
        itemId: item.id,
        pair: [priorNeed, currentNeed],
        detail: `${NEEDS[priorNeed].name} vs ${NEEDS[currentNeed].name}`,
      });
    }
  });
  return flags;
}

export function confidenceFrom({ scores, flags, hunger }) {
  const ranked = rankNeeds(scores);
  const gap = scores[ranked[1]] - scores[ranked[2]];
  const topGap = scores[ranked[0]] - scores[ranked[1]];
  let level = "high";
  const notes = [];
  if (flags.length) {
    level = "lower";
    notes.push(
      "A couple of later questions asked the same underlying choice in a new costume, and the answers did not match. Treat the ranking as a sketch, not a stamp."
    );
  } else if (gap <= 3) {
    level = "medium";
    notes.push(
      "Your second and third drivers finished close together. The top two are still the best read, with a thinner margin than usual."
    );
  }
  if (topGap === 0) {
    level = flags.length ? "lower" : "medium";
    notes.push("Your top two landed in a near tie, so the order between them is a lean rather than a lock.");
  }
  const hungryTop = ranked.slice(0, 2).filter((id) => hunger[id] >= 2);
  if (hungryTop.length) {
    notes.push(
      `${hungryTop.map((id) => NEEDS[id].name).join(" and ")} also showed up in the irritation questions, which usually means the driver is loud because it wants feeding.`
    );
  }
  if (!notes.length) {
    notes.push("Your answers held together, and the top two pulled ahead of the pack.");
  }
  return { level, notes, gap, topGap };
}

export function metHungryLabel(needId, scores, hunger, ranked) {
  const hungerCount = hunger[needId] || 0;
  const isTop = ranked.slice(0, 2).includes(needId);
  if (hungerCount >= 2) return { status: "hungry", label: "Hungry" };
  if (hungerCount === 1 && isTop) return { status: "hungry", label: "Asking" };
  if (isTop && hungerCount === 0) return { status: "met", label: "Driving, fairly fed" };
  if (scores[needId] >= scores[ranked[2]] && hungerCount === 0) {
    return { status: "met", label: "Steady" };
  }
  return { status: "quiet", label: "Quieter" };
}

export function maxPossibleByNeed() {
  const max = emptyScores();
  ITEMS.forEach((item) => {
    if (item.type === "choice" || item.type === "tradeoff" || item.type === "frustration") {
      NEED_IDS.forEach((need) => {
        const best = Math.max(
          0,
          ...item.options.filter((option) => option.need === need).map(() => CHOICE_POINTS)
        );
        max[need] += best;
      });
      return;
    }
    if (item.type === "rank") {
      item.options.forEach((option) => {
        max[option.need] += RANK_POINTS[0];
      });
      return;
    }
    if (item.type === "mostleast") {
      item.options.forEach((option) => {
        max[option.need] += MOST_POINTS;
      });
    }
  });
  return max;
}

export function balanceReport() {
  const max = maxPossibleByNeed();
  const values = NEED_IDS.map((id) => max[id]);
  const highest = Math.max(...values);
  const lowest = Math.min(...values);
  const withinTen = lowest >= highest * 0.9;
  return { max, highest, lowest, withinTen, spreadPct: highest ? ((highest - lowest) / highest) * 100 : 0 };
}

export function buildResult({ name, answers, sacrificeItems }) {
  const scores = scoreFixedAnswers(answers);
  scoreSacrificeAnswers(sacrificeItems || [], answers, scores);
  const ranked = rankNeeds(scores);
  const hunger = hungerFromAnswers(answers);
  const flags = consistencyReport(answers);
  const confidence = confidenceFrom({ scores, flags, hunger });
  const topTwo = ranked.slice(0, 2);
  const maxScore = Math.max(...NEED_IDS.map((id) => scores[id]), 1);
  return {
    name: name || "",
    scores,
    ranked,
    topTwo,
    hunger,
    flags,
    confidence,
    maxScore,
    pairBlurb: pairBlurb(topTwo[0], topTwo[1]),
    meters: ranked.map((id) => ({
      id,
      ...metHungryLabel(id, scores, hunger, ranked),
      hunger: hunger[id],
      score: scores[id],
    })),
  };
}

export function shareText(result) {
  const who = result.name ? `${result.name}'s` : "My";
  const [a, b] = result.topTwo;
  const lines = [
    `${who} current top two drivers`,
    `1. ${NEEDS[a].name}`,
    `2. ${NEEDS[b].name}`,
    "",
    result.pairBlurb,
    "",
    "All six scores:",
    ...result.ranked.map((id) => `• ${NEEDS[id].name}: ${result.scores[id]}`),
    "",
    `Confidence: ${result.confidence.level}`,
    "Current drivers can shift. Inspired by Tony Robbins' Six Human Needs — self-reflection, not a clinical assessment.",
  ];
  return lines.join("\n");
}

export function preferredAnswer(item, primary, secondary, leftoverIndex = 0) {
  const leftovers = NEED_IDS.filter((id) => id !== primary && id !== secondary);
  const fallback = leftovers[leftoverIndex % leftovers.length];
  const order = [primary, secondary, fallback, ...leftovers.filter((id) => id !== fallback)];
  const rankNeed = (need) => {
    const index = order.indexOf(need);
    return index === -1 ? 99 : index;
  };
  if (item.type === "rank") {
    return [...item.options]
      .sort((a, b) => rankNeed(a.need) - rankNeed(b.need))
      .map((option) => option.id);
  }
  if (item.type === "mostleast") {
    const ordered = [...item.options].sort((a, b) => rankNeed(a.need) - rankNeed(b.need));
    return { most: ordered[0].id, least: ordered[ordered.length - 1].id };
  }
  const ordered = [...item.options].sort((a, b) => rankNeed(a.need) - rankNeed(b.need));
  return ordered[0].id;
}

export function simulatePreference(primary, secondary) {
  const answers = {};
  ITEMS.forEach((item, index) => {
    answers[item.id] = preferredAnswer(item, primary, secondary, index);
  });
  const fixed = scoreFixedAnswers(answers);
  const sacrificeNeeds = selectSacrificeNeeds(fixed);
  const sacrificeItems = buildSacrificeItems(sacrificeNeeds);
  sacrificeItems.forEach((item, index) => {
    answers[item.id] = preferredAnswer(item, primary, secondary, index);
  });
  return buildResult({ name: "Sim", answers, sacrificeItems });
}
