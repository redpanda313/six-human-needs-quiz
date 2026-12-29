# Current Drivers

A mobile-first, scenario-based quiz that sketches a person's **current** top two drivers from Tony Robbins' Six Human Needs: Certainty, Variety, Significance, Love & Connection, Growth, and Contribution.

This is an independent self-reflection tool. It is not an official Tony Robbins product and not a clinical assessment.

## Live quiz

https://redpanda313.github.io/six-human-needs-quiz/

## What it asks

- About 32 fixed items, then a short adaptive trade-off round
- Forced-choice scenes, two-door trade-offs, rank-four items, most/least like me, and frustration items
- Behavior and recall prompts rather than "what do you value?"
- Option order shuffled on each question
- Progress saved in the browser so a refresh does not wipe the run

## Run locally

```bash
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173`.

## Tests

```bash
npm test
```

The balance check confirms every need has roughly equal maximum scoring opportunity on the fixed items (within 10%). Pattern checks simulate several answer styles and confirm the expected top two.

## Privacy

No backend, no tracking, no analytics. Optional family comparison uses `localStorage` on the same device only.
