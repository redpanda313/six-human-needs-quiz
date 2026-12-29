export const NEED_IDS = [
  "certainty",
  "variety",
  "significance",
  "love",
  "growth",
  "contribution",
];

export const NEEDS = {
  certainty: {
    id: "certainty",
    name: "Certainty",
    short: "A solid floor",
    color: "#3d6b8c",
    tagline: "You steer toward a world that holds still long enough to stand on.",
    explanation:
      "Right now, a lot of your energy goes into making life feel reliable. You notice when plans wobble, when money or timing is fuzzy, or when people leave things unsaid. You often become the one who restores order — not because you dislike fun, but because a steady floor lets everyone else relax. When this driver is loud, surprises cost more than they give back, and a clear next step feels like oxygen.",
    healthy:
      "Build simple rhythms that actually calm you: a weekly reset, a buffer in the schedule, a money cushion, honest check-ins. Let other people hold some of the plan so you are not the only one gripping it.",
    unhealthy:
      "Over-controlling the day, replaying worst cases, or saying no to anything unfamiliar just to keep the picture from moving. The floor gets thicker, and life gets smaller.",
    hungry:
      "This driver looks hungry: irritation is clustering around loose plans, mixed signals, or ground that will not stay still.",
    met: "This driver looks reasonably fed: you still care about a solid floor, but it is not the thing currently scraping at you.",
  },
  variety: {
    id: "variety",
    name: "Variety",
    short: "A live current",
    color: "#c46b3a",
    tagline: "You steer toward days that could still surprise you.",
    explanation:
      "Right now, sameness drains you faster than effort does. You come alive when a plan can still bend, when a road is new, or when the next hour is not a copy of the last one. You may be the person who pokes the routine, books the odd table, or turns a dull errand into a side quest. When this driver is loud, a perfectly fine week can feel like a waiting room.",
    healthy:
      "Put novelty on the calendar on purpose: a new route, a one-off outing, a skill sampler, a yes to the odd invitation. Keep a few anchors so the people around you can follow.",
    unhealthy:
      "Blowing up good plans just to feel awake, chasing the next spark before the current one lands, or treating other people's need for a rhythm as a personal cage.",
    hungry:
      "This driver looks hungry: irritation is clustering around repetition, stuck rooms, and days that already know how they end.",
    met: "This driver looks reasonably fed: you still like a live current, but boredom is not the main weather right now.",
  },
  significance: {
    id: "significance",
    name: "Significance",
    short: "A felt presence",
    color: "#8a4f7d",
    tagline: "You steer toward being someone whose presence counts.",
    explanation:
      "Right now, you want your particular mix of skill, taste, or nerve to register. You notice who gets the credit, who gets asked, and whether your work disappears into the pile. This is not vanity by default — it is the wish to matter as yourself, not as a replaceable extra. When this driver is loud, being overlooked stings more than being busy.",
    healthy:
      "Put your name on work you are proud of, ask for a real role, and let people see the craft. Pair it with curiosity about other people's wins so the room does not become a contest.",
    unhealthy:
      "Performing for the room, keeping score of attention, or shrinking other people so your outline stays sharp. The spotlight warms you and isolates you at the same time.",
    hungry:
      "This driver looks hungry: irritation is clustering around being skipped, copied, or treated as interchangeable.",
    met: "This driver looks reasonably fed: you still want your presence to count, but invisibility is not the current bruise.",
  },
  love: {
    id: "love",
    name: "Love & Connection",
    short: "A warm room",
    color: "#b5524a",
    tagline: "You steer toward people who feel like yours.",
    explanation:
      "Right now, closeness is doing a lot of the steering. You track who is in the room, who has gone quiet, and whether the day includes real contact rather than parallel lives. You may be the one who gathers people, remembers the small things, or would rather lose an hour of efficiency than lose the thread with someone. When this driver is loud, a productive day with no warmth can feel strangely empty.",
    healthy:
      "Protect unhurried time with the people who restore you. Say the affectionate thing out loud. Let connection be mutual — receiving care counts as much as offering it.",
    unhealthy:
      "People-pleasing to keep the peace, clinging when someone needs space, or treating every task as less real than the relationship weather in the room.",
    hungry:
      "This driver looks hungry: irritation is clustering around distance, half-presence, and rooms where nobody quite meets.",
    met: "This driver looks reasonably fed: warmth still matters, but loneliness is not the loudest signal.",
  },
  growth: {
    id: "growth",
    name: "Growth",
    short: "A rising line",
    color: "#3f7a4d",
    tagline: "You steer toward becoming more capable than you were.",
    explanation:
      "Right now, staying the same feels like slipping. You want the next layer of skill, a harder version of the problem, or a clearer view of how something actually works. You may volunteer for the stretch assignment, take notes nobody asked for, or feel restless when a day contains no new competence. When this driver is loud, comfort can feel like a stall.",
    healthy:
      "Pick one craft and go deeper. Keep a visible record of progress. Rest on purpose so the climb does not become a personality.",
    unhealthy:
      "Treating every pause as failure, collecting unfinished courses, or measuring your worth only by the next upgrade.",
    hungry:
      "This driver looks hungry: irritation is clustering around repetition without progress, unused potential, or days that leave you exactly as you were.",
    met: "This driver looks reasonably fed: you still want a rising line, but stagnation is not the current itch.",
  },
  contribution: {
    id: "contribution",
    name: "Contribution",
    short: "A useful mark",
    color: "#3d6f6a",
    tagline: "You steer toward effort that lands beyond your own story.",
    explanation:
      "Right now, you want your hours to change something for someone else — a household, a team, a stranger, a future you will not personally enjoy. You notice unfinished care, wasted surplus, and problems that stay problems because nobody picked them up. When this driver is loud, a purely private win can feel oddly thin, even if it looks successful from the outside.",
    healthy:
      "Choose a few places where your effort reliably helps, including quiet help. Let the work be enough even when nobody applauds. Receive help too, so giving does not become a one-way drain.",
    unhealthy:
      "Over-giving until you are resentful, needing to be the indispensable helper, or ignoring your own life because someone else's need feels more legitimate.",
    hungry:
      "This driver looks hungry: irritation is clustering around wasted surplus, ignored problems, and effort that never leaves your own lane.",
    met: "This driver looks reasonably fed: usefulness still matters, but unused surplus is not the current ache.",
  },
};

const PAIR_BLURBS = {
  "certainty|variety":
    "You want a floor that holds and a current that moves. The art is a life with reliable edges and a few doors left unlocked — enough rhythm to rest, enough surprise to stay awake.",
  "certainty|significance":
    "You want the ground to be steady and your place on it to be unmistakable. You do your best work when the plan is clear and your role in it is real, not decorative.",
  "certainty|love":
    "You want people close and the day predictable enough that closeness can actually happen. Warmth, for you, often arrives through kept promises and a room that does not keep shifting.",
  "certainty|growth":
    "You want to stretch without the floor dropping out. You grow fastest when the next challenge is real and the basics — time, money, trust — are not in question.",
  "certainty|contribution":
    "You want to be useful in ways that last. You are drawn to help that is organized, repeatable, and sturdy enough that people can count on it next week too.",
  "variety|significance":
    "You want a life that stays interesting and a self that stays visible inside it. New scenes matter more when they also reveal what you can do.",
  "variety|love":
    "You want shared aliveness: people you care about, plus days that do not photocopy themselves. Connection, for you, often means going somewhere new together.",
  "variety|growth":
    "You want motion and mastery. Novelty opens the door; getting better is what makes the novelty worth repeating in a harder form.",
  "variety|contribution":
    "You want to be useful without becoming a machine. The help that fits you has some improvisation in it — a fresh approach, a new setting, a problem that has not been solved the usual way.",
  "significance|love":
    "You want to be known and to be held. Being admired without being close feels hollow; being close without being seen for who you are feels incomplete.",
  "significance|growth":
    "You want your rising skill to be real and recognizable. Progress counts twice when you can feel it in your hands and see it land in the world.",
  "significance|contribution":
    "You want your effort to matter and your particular stamp to be part of that mattering. The question underneath is whether the work still counts when the credit goes quiet.",
  "love|growth":
    "You want to become more yourself without leaving your people behind. The best stretch, for you, is one you can bring home and talk about at the table.",
  "love|contribution":
    "You want care that is personal and care that travels. You are moved by helping, and you are especially moved when the help keeps a bond intact.",
  "growth|contribution":
    "You want to get better at something that is not only for you. Mastery feels complete when the new skill can be handed onward or used to ease a real problem.",
};

export function pairKey(a, b) {
  return [a, b].sort().join("|");
}

export function pairBlurb(a, b) {
  return PAIR_BLURBS[pairKey(a, b)] || "";
}

export const ALL_PAIR_KEYS = Object.keys(PAIR_BLURBS);
