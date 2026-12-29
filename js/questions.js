/** Fixed quiz items. Sacrifice trade-offs are generated later from running scores. */

export const ITEMS = [
  {
    id: "s1",
    type: "choice",
    section: "Scenes from ordinary life",
    prompt:
      "Think of the last Saturday that suddenly opened up — no plans, no one needing you at a set hour. What did you actually do with most of that day?",
    options: [
      {
        id: "s1-c",
        need: "certainty",
        text: "I rebuilt the usual weekend shape: same breakfast, same errands, same wind-down, so the day felt like mine again.",
      },
      {
        id: "s1-v",
        need: "variety",
        text: "I left the house with no destination and let the next hour invent itself.",
      },
      {
        id: "s1-s",
        need: "significance",
        text: "I took on the thing that would make people notice what I can pull off when I have a clear runway.",
      },
      {
        id: "s1-l",
        need: "love",
        text: "I spent the open hours with the people whose company I had missed that week.",
      },
      {
        id: "s1-g",
        need: "growth",
        text: "I used the long stretch to get sharper at a skill I have been chipping away at.",
      },
      {
        id: "s1-n",
        need: "contribution",
        text: "I put the hours into a task that would make someone else's week lighter, without making a speech about it.",
      },
    ],
  },
  {
    id: "s2",
    type: "choice",
    section: "Scenes from ordinary life",
    prompt:
      "Think of the last time a family or group plan fell apart the night before. What did you actually do in the first hour after the news?",
    options: [
      {
        id: "s2-c",
        need: "certainty",
        text: "I wrote a replacement outline with times and asked everyone to confirm before anyone wandered off.",
      },
      {
        id: "s2-v",
        need: "variety",
        text: "I treated the collapse as a gift and pushed for a completely different kind of day.",
      },
      {
        id: "s2-s",
        need: "significance",
        text: "I stepped in with a plan that had my fingerprints on it, so the rescue had a clear author.",
      },
      {
        id: "s2-l",
        need: "love",
        text: "I checked who was disappointed or left out, and I stayed with them until the mood settled.",
      },
      {
        id: "s2-g",
        need: "growth",
        text: "I used the scramble as a chance to try a harder way of organizing people than I usually manage.",
      },
      {
        id: "s2-n",
        need: "contribution",
        text: "I quietly handled the leftover logistics so the people who usually carry them could breathe.",
      },
    ],
  },
  {
    id: "s3",
    type: "choice",
    section: "Scenes from ordinary life",
    prompt:
      "A sealed envelope arrives: one free day next month, paid for, with a stranger as your guide. You may use it however you want. Which use do you pick first?",
    options: [
      {
        id: "s3-c",
        need: "certainty",
        text: "A fully mapped day with backups, receipts, and a return time I can count on.",
      },
      {
        id: "s3-v",
        need: "variety",
        text: "A day whose stops stay hidden until we arrive at each one.",
      },
      {
        id: "s3-s",
        need: "significance",
        text: "A day built around a room where my particular talent is the reason I was invited.",
      },
      {
        id: "s3-l",
        need: "love",
        text: "A day I can hand to someone I care about, so we get the hours side by side.",
      },
      {
        id: "s3-g",
        need: "growth",
        text: "A day spent inside a craft I cannot yet do well, with a coach who will not go easy.",
      },
      {
        id: "s3-n",
        need: "contribution",
        text: "A day spent finishing work that a local group has been stuck on for months.",
      },
    ],
  },
  {
    id: "s4",
    type: "choice",
    section: "Scenes from ordinary life",
    prompt:
      "You find an extra $400 that nobody is tracking. After the sensible bills, what do you actually do with the rest?",
    options: [
      {
        id: "s4-c",
        need: "certainty",
        text: "Park it where I can see it, as a cushion for the next unexpected bill.",
      },
      {
        id: "s4-v",
        need: "variety",
        text: "Spend it on a one-off experience I have never tried, even if it is a little impractical.",
      },
      {
        id: "s4-s",
        need: "significance",
        text: "Put it toward something that upgrades how I show up — gear, clothes, or a stage for my work.",
      },
      {
        id: "s4-l",
        need: "love",
        text: "Turn it into a meal or outing whose whole point is time with my people.",
      },
      {
        id: "s4-g",
        need: "growth",
        text: "Buy the course, tool, or practice hours that move a skill I care about to the next level.",
      },
      {
        id: "s4-n",
        need: "contribution",
        text: "Send it toward a person or project that is short right now, without attaching my name to the gift.",
      },
    ],
  },
  {
    id: "s5",
    type: "choice",
    section: "Scenes from ordinary life",
    prompt:
      "You are dropped into a group project with a hard deadline. Nobody has claimed a role yet. Which seat do you actually take?",
    options: [
      {
        id: "s5-c",
        need: "certainty",
        text: "The person who locks the timeline, the checklist, and the definition of done.",
      },
      {
        id: "s5-v",
        need: "variety",
        text: "The person who keeps throwing in new angles so the work does not go stale.",
      },
      {
        id: "s5-s",
        need: "significance",
        text: "The person whose name will be on the part everyone remembers.",
      },
      {
        id: "s5-l",
        need: "love",
        text: "The person who keeps the group talking to each other when tension starts.",
      },
      {
        id: "s5-g",
        need: "growth",
        text: "The person who takes the piece they are least ready for, on purpose.",
      },
      {
        id: "s5-n",
        need: "contribution",
        text: "The person who does the unglamorous work that makes everyone else's piece possible.",
      },
    ],
  },
  {
    id: "s6",
    type: "choice",
    section: "Scenes from ordinary life",
    prompt:
      "Game night is halfway through and the energy is dipping. What do you actually do?",
    options: [
      {
        id: "s6-c",
        need: "certainty",
        text: "Restate the rules, reset the score, and get the night back on a track everyone understands.",
      },
      {
        id: "s6-v",
        need: "variety",
        text: "Invent a ridiculous house rule or switch games entirely.",
      },
      {
        id: "s6-s",
        need: "significance",
        text: "Raise the stakes so the next round shows who can really play.",
      },
      {
        id: "s6-l",
        need: "love",
        text: "Pull the quieter people back in and make the table feel like a circle again.",
      },
      {
        id: "s6-g",
        need: "growth",
        text: "Suggest a harder game so the night becomes a real workout for the mind.",
      },
      {
        id: "s6-n",
        need: "contribution",
        text: "Clear plates, refill drinks, and make the next hour easier for whoever is hosting.",
      },
    ],
  },
  {
    id: "s7",
    type: "choice",
    section: "Scenes from ordinary life",
    prompt:
      "A time-machine booth offers one alternate afternoon of your life. You will remember it afterward. Which afternoon do you step into?",
    options: [
      {
        id: "s7-c",
        need: "certainty",
        text: "An afternoon from a year when the calendar, the money, and the people were all easy to predict.",
      },
      {
        id: "s7-v",
        need: "variety",
        text: "An afternoon in a city I have never walked, with no map and no itinerary.",
      },
      {
        id: "s7-s",
        need: "significance",
        text: "An afternoon when a room full of people waited to hear what I would say next.",
      },
      {
        id: "s7-l",
        need: "love",
        text: "An afternoon at a table with the people I most hate being far from.",
      },
      {
        id: "s7-g",
        need: "growth",
        text: "An afternoon with a future version of me who can do something I cannot do yet.",
      },
      {
        id: "s7-n",
        need: "contribution",
        text: "An afternoon years from now, watching a problem I helped with stay solved.",
      },
    ],
  },
  {
    id: "s8",
    type: "choice",
    section: "Scenes from ordinary life",
    prompt:
      "Your phone dies in an unfamiliar town. You have two hours before you meet your people. What do you actually do?",
    options: [
      {
        id: "s8-c",
        need: "certainty",
        text: "Find a staffed desk, confirm the meeting spot, and stay where I can be found.",
      },
      {
        id: "s8-v",
        need: "variety",
        text: "Wander the side streets and treat the dead phone as permission to get lost on purpose.",
      },
      {
        id: "s8-s",
        need: "significance",
        text: "Find a scene — a market, a court, a stage — where I can jump in and be memorable.",
      },
      {
        id: "s8-l",
        need: "love",
        text: "Head straight for the meeting place early, because the reunion is the point of the trip.",
      },
      {
        id: "s8-g",
        need: "growth",
        text: "Use the two hours to figure out the transit map and the local customs without a screen.",
      },
      {
        id: "s8-n",
        need: "contribution",
        text: "Help the lost-looking traveler nearby, even if it makes my own route messier.",
      },
    ],
  },
  {
    id: "s9",
    type: "choice",
    section: "Scenes from ordinary life",
    prompt:
      "Think of the last time someone asked you to take the lead for a day. What did you actually optimize for?",
    options: [
      {
        id: "s9-c",
        need: "certainty",
        text: "A day with no loose ends: everyone knew the plan, the backups, and when we would stop.",
      },
      {
        id: "s9-v",
        need: "variety",
        text: "A day with at least one turn nobody saw coming.",
      },
      {
        id: "s9-s",
        need: "significance",
        text: "A day that made it obvious why I was the one holding the reins.",
      },
      {
        id: "s9-l",
        need: "love",
        text: "A day where people felt looked-after and glad they were in it together.",
      },
      {
        id: "s9-g",
        need: "growth",
        text: "A day that forced me to lead in a way I had not tried before.",
      },
      {
        id: "s9-n",
        need: "contribution",
        text: "A day that left the group better off than it was that morning, credit optional.",
      },
    ],
  },
  {
    id: "s10",
    type: "choice",
    section: "Scenes from ordinary life",
    prompt:
      "Rain cancels the outing. The household is stuck indoors until evening. Where do you actually put yourself?",
    options: [
      {
        id: "s10-c",
        need: "certainty",
        text: "I restore the indoor routine: meals on time, rooms reset, tomorrow packed and ready.",
      },
      {
        id: "s10-v",
        need: "variety",
        text: "I turn the house into a different place — fort, playlist, costume, anything but the usual rooms.",
      },
      {
        id: "s10-s",
        need: "significance",
        text: "I start a project the others will ask me about later, something with my stamp on it.",
      },
      {
        id: "s10-l",
        need: "love",
        text: "I gather whoever is home onto the same couch and keep the conversation going.",
      },
      {
        id: "s10-g",
        need: "growth",
        text: "I disappear into a hard book, a language app, or a repair I have been putting off.",
      },
      {
        id: "s10-n",
        need: "contribution",
        text: "I tackle the chore pile so the rest of the house gets an easier evening.",
      },
    ],
  },

  {
    id: "t1",
    type: "tradeoff",
    section: "Two good doors",
    prompt:
      "You can finish a piece of work that will genuinely improve a shared space. Door A: your name is on the plaque. Door B: the work still happens, and nobody ever learns who did it. Which door do you walk through?",
    options: [
      {
        id: "t1-s",
        need: "significance",
        text: "Door A — I want the work and the authorship to travel together.",
      },
      {
        id: "t1-n",
        need: "contribution",
        text: "Door B — if the space is better, the missing plaque does not bother me.",
      },
    ],
  },
  {
    id: "t2",
    type: "tradeoff",
    section: "Two good doors",
    prompt:
      "Two invitations for the same evening. One room wants you because people there rely on your warmth and would miss you. The other wants you because the host wants the room to notice you. Which invitation do you take?",
    options: [
      {
        id: "t2-l",
        need: "love",
        text: "The room that would miss my warmth.",
      },
      {
        id: "t2-s",
        need: "significance",
        text: "The room that wants me noticed.",
      },
    ],
  },
  {
    id: "t3",
    type: "tradeoff",
    section: "Two good doors",
    prompt:
      "A free weekend. One ticket drops you in a town you have never seen, with a loose map. The other keeps you home with a coach and a drill that will make you measurably better at a craft. Which ticket do you use?",
    options: [
      {
        id: "t3-v",
        need: "variety",
        text: "The unseen town and the loose map.",
      },
      {
        id: "t3-g",
        need: "growth",
        text: "The coach, the drill, and the measurable jump.",
      },
    ],
  },
  {
    id: "t4",
    type: "tradeoff",
    section: "Two good doors",
    prompt:
      "Your usual role is available again, and so is a harder role you might fumble in public. The usual role will go smoothly. The harder one will stretch you. Which do you take?",
    options: [
      {
        id: "t4-c",
        need: "certainty",
        text: "The usual role. A smooth day is worth more to me right now.",
      },
      {
        id: "t4-g",
        need: "growth",
        text: "The harder role. I would rather risk the fumble than repeat the smooth day.",
      },
    ],
  },
  {
    id: "t5",
    type: "tradeoff",
    section: "Two good doors",
    prompt:
      "Evening, one block of free time. You can spend it fully with people you care about, or you can finish a quiet task that will make a neighbor's morning easier. You cannot do both well. Which wins?",
    options: [
      {
        id: "t5-l",
        need: "love",
        text: "The evening with my people.",
      },
      {
        id: "t5-n",
        need: "contribution",
        text: "The quiet task for the neighbor.",
      },
    ],
  },
  {
    id: "t6",
    type: "tradeoff",
    section: "Two good doors",
    prompt:
      "Dinner while traveling. One place is the restaurant you already know is good. The other is an unmarked door with a handwritten menu and no reviews. Which door do you open?",
    options: [
      {
        id: "t6-c",
        need: "certainty",
        text: "The restaurant I already know is good.",
      },
      {
        id: "t6-v",
        need: "variety",
        text: "The unmarked door.",
      },
    ],
  },

  {
    id: "r1",
    type: "rank",
    section: "Put these in order",
    prompt:
      "A vacation is being planned. Rank these four payoffs from most like what you want to least like what you want.",
    options: [
      { id: "r1-c", need: "certainty", text: "Every transfer, meal, and bedtime is already settled." },
      { id: "r1-v", need: "variety", text: "Each day holds at least one stop nobody has tried." },
      { id: "r1-s", need: "significance", text: "I come home with a story that is clearly mine." },
      { id: "r1-n", need: "contribution", text: "The trip leaves a place or a person better than we found them." },
    ],
  },
  {
    id: "r2",
    type: "rank",
    section: "Put these in order",
    prompt:
      "You get one unexpected free hour on a weekday. Rank these four uses from most like you to least like you.",
    options: [
      { id: "r2-c", need: "certainty", text: "Clear the inbox and reset tomorrow so nothing sneaks up." },
      { id: "r2-v", need: "variety", text: "Do something I have never done in this neighborhood." },
      { id: "r2-l", need: "love", text: "Call or sit with someone I have been too busy to really see." },
      { id: "r2-n", need: "contribution", text: "Finish a leftover task that will make someone else's hour easier." },
    ],
  },
  {
    id: "r3",
    type: "rank",
    section: "Put these in order",
    prompt:
      "A new group is forming — club, team, or trip crew. Rank these four reasons you would join, from strongest to weakest.",
    options: [
      { id: "r3-c", need: "certainty", text: "The meetings, roles, and finish line are already spelled out." },
      { id: "r3-v", need: "variety", text: "The work keeps changing shape, so no two weeks match." },
      { id: "r3-s", need: "significance", text: "There is a real chance my particular strengths get used in the open." },
      { id: "r3-g", need: "growth", text: "I would leave more capable than I arrived." },
    ],
  },
  {
    id: "r4",
    type: "rank",
    section: "Put these in order",
    prompt:
      "Think of the last compliment that actually landed. Rank these four kinds of praise from most fueling to least fueling.",
    options: [
      { id: "r4-c", need: "certainty", text: "“We can count on you. The plan holds when you are in it.”" },
      { id: "r4-l", need: "love", text: "“People feel closer after time with you.”" },
      { id: "r4-g", need: "growth", text: "“You are not the same person you were six months ago.”" },
      { id: "r4-n", need: "contribution", text: "“Things ran smoother for everyone because you bothered.”" },
    ],
  },
  {
    id: "r5",
    type: "rank",
    section: "Put these in order",
    prompt:
      "A long car ride. Rank these four ways of spending it from most like you to least like you.",
    options: [
      { id: "r5-v", need: "variety", text: "Take the odd exit just to see what is there." },
      { id: "r5-s", need: "significance", text: "Tell the story only you can tell, the one with your stamp on it." },
      { id: "r5-l", need: "love", text: "Keep the conversation going so the miles feel shared." },
      { id: "r5-g", need: "growth", text: "Listen to something dense and come out knowing more than I did." },
    ],
  },
  {
    id: "r6",
    type: "rank",
    section: "Put these in order",
    prompt:
      "You are remembered in a toast ten years from now. Rank these four lines from most wanted to least wanted.",
    options: [
      { id: "r6-s", need: "significance", text: "“You could always tell when they had been in the room.”" },
      { id: "r6-l", need: "love", text: "“People felt closer to each other after time with them.”" },
      { id: "r6-g", need: "growth", text: "“They never stopped becoming more capable.”" },
      { id: "r6-n", need: "contribution", text: "“A lot of lives ran smoother because they bothered.”" },
    ],
  },

  {
    id: "m1",
    type: "mostleast",
    section: "Most like me, least like me",
    prompt:
      "When a week gets crowded, these six moves all show up in real people. Pick the one most like you, then the one least like you.",
    options: [
      { id: "m1-c", need: "certainty", text: "I lock the calendar first and defend the blocks." },
      { id: "m1-v", need: "variety", text: "I insert one unplanned pocket so the week cannot close in." },
      { id: "m1-s", need: "significance", text: "I protect the work that shows what I can do." },
      { id: "m1-l", need: "love", text: "I protect the meals and calls that keep people close." },
      { id: "m1-g", need: "growth", text: "I protect the practice hours, even if sleep gets thinner." },
      { id: "m1-n", need: "contribution", text: "I protect the favors I already promised other people." },
    ],
  },
  {
    id: "m2",
    type: "mostleast",
    section: "Most like me, least like me",
    prompt:
      "Think of the last time you walked into a room where you knew almost nobody. Which inner move is most like you, and which is least like you?",
    options: [
      { id: "m2-c", need: "certainty", text: "I scan for the exits, the schedule, and who is in charge." },
      { id: "m2-v", need: "variety", text: "I look for the most unusual conversation in the room." },
      { id: "m2-s", need: "significance", text: "I look for a way to be more than a name tag." },
      { id: "m2-l", need: "love", text: "I look for one person who seems glad someone arrived." },
      { id: "m2-g", need: "growth", text: "I look for the person I could pick up a new idea from." },
      { id: "m2-n", need: "contribution", text: "I look for the job nobody has picked up yet." },
    ],
  },
  {
    id: "m3",
    type: "mostleast",
    section: "Most like me, least like me",
    prompt:
      "A free evening, energy still in the tank. Pick the pull that is most like you, then the pull that is least like you.",
    options: [
      { id: "m3-c", need: "certainty", text: "Reset the space so tomorrow starts clean." },
      { id: "m3-v", need: "variety", text: "Go somewhere the night might still take a turn." },
      { id: "m3-s", need: "significance", text: "Work on the thing that carries my name." },
      { id: "m3-l", need: "love", text: "Be fully with someone, phones down." },
      { id: "m3-g", need: "growth", text: "Stay with a hard problem until I understand it better." },
      { id: "m3-n", need: "contribution", text: "Finish a favor that will make someone's morning easier." },
    ],
  },
  {
    id: "m4",
    type: "mostleast",
    section: "Most like me, least like me",
    prompt:
      "You are choosing a summer project. Pick the version most like you, then the version least like you.",
    options: [
      { id: "m4-c", need: "certainty", text: "A project with a known method and a finish line I can see from day one." },
      { id: "m4-v", need: "variety", text: "A project that changes shape every week." },
      { id: "m4-s", need: "significance", text: "A project whose result people will associate with me." },
      { id: "m4-l", need: "love", text: "A project I only want to do if my people are in it." },
      { id: "m4-g", need: "growth", text: "A project that is slightly past my current ability." },
      { id: "m4-n", need: "contribution", text: "A project whose success is measured by who it helps." },
    ],
  },

  {
    id: "f1",
    type: "frustration",
    section: "What actually bugs you",
    prompt:
      "A group chat goes quiet after a half-made plan. Which part bugs you most?",
    options: [
      { id: "f1-c", need: "certainty", text: "Nobody confirmed times, places, or who is bringing what." },
      { id: "f1-v", need: "variety", text: "It is the same plan, the same jokes, the same Saturday again." },
      { id: "f1-s", need: "significance", text: "My suggestion sat there with no reply, as if I had not spoken." },
      { id: "f1-l", need: "love", text: "People drifted off without checking who was still in." },
      { id: "f1-g", need: "growth", text: "We keep repeating a format nobody is getting any better at." },
      { id: "f1-n", need: "contribution", text: "The work that would help everyone is still sitting undone." },
    ],
  },
  {
    id: "f2",
    type: "frustration",
    section: "What actually bugs you",
    prompt:
      "Think of the last meeting, class, or family huddle that drained you. What was the sharpest irritation?",
    options: [
      { id: "f2-c", need: "certainty", text: "No agenda, no clock, no decision — just fog." },
      { id: "f2-v", need: "variety", text: "We circled a familiar track and called it progress." },
      { id: "f2-s", need: "significance", text: "The useful thing I brought never got the floor." },
      { id: "f2-l", need: "love", text: "People talked past each other and nobody felt met." },
      { id: "f2-g", need: "growth", text: "I left knowing exactly what I knew when I walked in." },
      { id: "f2-n", need: "contribution", text: "We spent the hour on ourselves and none of it on the actual problem." },
    ],
  },
  {
    id: "f3",
    type: "frustration",
    section: "What actually bugs you",
    prompt:
      "A trip is going fine on paper and still feels wrong. Which mismatch would get under your skin fastest?",
    options: [
      { id: "f3-c", need: "certainty", text: "The bookings keep shifting and nobody can say what tomorrow is." },
      { id: "f3-v", need: "variety", text: "Every day is a copy: same route, same meal, same view." },
      { id: "f3-s", need: "significance", text: "I am along for the ride, with no part that is really mine." },
      { id: "f3-l", need: "love", text: "We are in the same places and somehow not with each other." },
      { id: "f3-g", need: "growth", text: "I am collecting photos and not a single new ability." },
      { id: "f3-n", need: "contribution", text: "We take from every stop and leave nothing useful behind." },
    ],
  },
  {
    id: "f4",
    type: "frustration",
    section: "What actually bugs you",
    prompt:
      "Someone describes your year as “fine.” Which hidden complaint would make that word feel least true?",
    options: [
      { id: "f4-c", need: "certainty", text: "Fine, except the ground never quite stopped moving." },
      { id: "f4-v", need: "variety", text: "Fine, except I could have slept through most of it." },
      { id: "f4-s", need: "significance", text: "Fine, except I could have been anyone." },
      { id: "f4-l", need: "love", text: "Fine, except I was rarely fully with my people." },
      { id: "f4-g", need: "growth", text: "Fine, except I ended it as the same person who started it." },
      { id: "f4-n", need: "contribution", text: "Fine, except my hours barely left a mark outside my own lane." },
    ],
  },

  {
    id: "k1",
    type: "choice",
    section: "A second look",
    consistencyWith: "s2",
    prompt:
      "Different week, same kind of wobble: you are already packed, then the route changes after dark. What do you actually do?",
    options: [
      {
        id: "k1-c",
        need: "certainty",
        text: "I stop, rebuild a clear sequence, and do not move until the new sequence is agreed.",
      },
      {
        id: "k1-v",
        need: "variety",
        text: "I treat the new route as the better story and follow it without trying to restore the old one.",
      },
      {
        id: "k1-s",
        need: "significance",
        text: "I take the map and make the recovery something people will credit to me.",
      },
      {
        id: "k1-l",
        need: "love",
        text: "I sit with whoever is rattled and let the route wait until they are steady.",
      },
      {
        id: "k1-g",
        need: "growth",
        text: "I use the mess as a drill in navigating without my usual crutches.",
      },
      {
        id: "k1-n",
        need: "contribution",
        text: "I carry the extra bags and the dull tasks so the group can keep going.",
      },
    ],
  },
  {
    id: "k2",
    type: "choice",
    section: "A second look",
    consistencyWith: "t1",
    consistencyNeeds: ["significance", "contribution"],
    prompt:
      "A community board will list the weekend's finished jobs. You can do a job that will be posted under your name, or a job that will be posted as “done” with no names. Same hours, same effort. Which job do you take?",
    options: [
      {
        id: "k2-c",
        need: "certainty",
        text: "The job with the clearest instructions and the fewest surprises, named or not.",
      },
      {
        id: "k2-v",
        need: "variety",
        text: "Whichever job I have never tried, named or not.",
      },
      {
        id: "k2-s",
        need: "significance",
        text: "The job that will appear under my name.",
      },
      {
        id: "k2-l",
        need: "love",
        text: "The job that puts me shoulder to shoulder with people I like.",
      },
      {
        id: "k2-g",
        need: "growth",
        text: "The job that teaches me a method I do not have yet.",
      },
      {
        id: "k2-n",
        need: "contribution",
        text: "The nameless job, if it is the one the board actually needs finished.",
      },
    ],
  },
];

export const SACRIFICE_PAIRS = {
  "certainty|variety": {
    prompt:
      "Last trade: you can keep the week fully mapped, or you can wipe the map and let the week take its own turns. You cannot have both. Which do you keep?",
    options: {
      certainty: "Keep the mapped week.",
      variety: "Wipe the map.",
    },
  },
  "certainty|significance": {
    prompt:
      "Last trade: a quiet, reliable role where little can go wrong, or a visible role with more risk and a clearer stamp of you. Which do you keep?",
    options: {
      certainty: "The quiet, reliable role.",
      significance: "The visible role with my stamp on it.",
    },
  },
  "certainty|love": {
    prompt:
      "Last trade: a calm evening with a locked plan and early night, or a late, slightly messy evening because someone you care about needs company. Which do you keep?",
    options: {
      certainty: "The calm, locked evening.",
      love: "The messy evening with my person.",
    },
  },
  "certainty|growth": {
    prompt:
      "Last trade: stay in the lane you already handle well, or step into a lane that will make you clumsier for a while. Which do you keep?",
    options: {
      certainty: "The lane I already handle well.",
      growth: "The clumsier lane that stretches me.",
    },
  },
  "certainty|contribution": {
    prompt:
      "Last trade: protect your buffer — time, money, sleep — or spend the buffer on a cause that is short this week. Which do you keep?",
    options: {
      certainty: "Protect the buffer.",
      contribution: "Spend the buffer on the cause.",
    },
  },
  "variety|significance": {
    prompt:
      "Last trade: a season of new scenes where you stay mostly anonymous, or a season in one scene where your particular work is easy to spot. Which do you keep?",
    options: {
      variety: "New scenes, even if I stay anonymous.",
      significance: "One scene where my work is easy to spot.",
    },
  },
  "variety|love": {
    prompt:
      "Last trade: a ticket to somewhere you have never been, traveling solo, or a familiar weekend with people you miss. Which do you keep?",
    options: {
      variety: "The unseen place, even solo.",
      love: "The familiar weekend with my people.",
    },
  },
  "variety|growth": {
    prompt:
      "Last trade: sample five new things lightly, or stay with one thing until you are clearly better at it. Which do you keep?",
    options: {
      variety: "Sample five new things.",
      growth: "Stay with one thing until I am better.",
    },
  },
  "variety|contribution": {
    prompt:
      "Last trade: a month of fresh experiences that help only you, or a month of repeating useful work that helps a group. Which do you keep?",
    options: {
      variety: "The month of fresh experiences.",
      contribution: "The month of repeating useful work.",
    },
  },
  "significance|love": {
    prompt:
      "Last trade: a room that notices you and keeps a little distance, or a room that barely notices you and keeps you close. Which do you keep?",
    options: {
      significance: "The room that notices me.",
      love: "The room that keeps me close.",
    },
  },
  "significance|growth": {
    prompt:
      "Last trade: keep doing the thing you are already known for, or become a beginner again in a harder craft. Which do you keep?",
    options: {
      significance: "Keep the thing I am already known for.",
      growth: "Become a beginner in the harder craft.",
    },
  },
  "significance|contribution": {
    prompt:
      "Last trade: the outcome is good and your name is on it, or the outcome is better and your name is gone. Which do you keep?",
    options: {
      significance: "Good outcome, my name on it.",
      contribution: "Better outcome, my name gone.",
    },
  },
  "love|growth": {
    prompt:
      "Last trade: a season of deep time with your people and little new skill, or a season of intense practice that thins those evenings. Which do you keep?",
    options: {
      love: "Deep time with my people.",
      growth: "The intense practice season.",
    },
  },
  "love|contribution": {
    prompt:
      "Last trade: keep the evening for the people in your house, or give the evening to a wider circle that needs hands. Which do you keep?",
    options: {
      love: "The evening stays in my house.",
      contribution: "The evening goes to the wider circle.",
    },
  },
  "growth|contribution": {
    prompt:
      "Last trade: a year that makes you much more capable and helps almost nobody else, or a year that helps many people and leaves your own skill flat. Which do you keep?",
    options: {
      growth: "The year that makes me more capable.",
      contribution: "The year that helps many people.",
    },
  },
};

export const FIXED_ITEM_COUNT = ITEMS.length;
