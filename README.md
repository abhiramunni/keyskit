# KeysKit — Type Faster, Without Looking

A warm, friendly typing trainer that runs entirely in your browser. Take a
30-second test, see exactly which keys slow you down, then fix them with short
finger drills. No signup, no backend — your history lives only in your
browser's localStorage.

**Live:** https://abhiramunni.github.io/keyskit/

## What it does

- **Speed test in a typewriter carriage** — 30s, 60s or full-passage modes,
  with Everyday, Work & exams and Story passage sets. Live WPM and accuracy,
  per-character colouring, a progress line and a plain-words verdict.
- **Live keyboard map** — the next key glows, a hint names the finger that
  should press it, and keys you miss often turn rusty so you know what to drill.
- **Six finger drills** — home row, top row, bottom row, most-used words,
  number row and capitals. Each drill loads straight into the test sheet and
  ticks itself off when finished.
- **Eight short lessons** — posture, the F/J bumps, one finger one column,
  accuracy before speed, and the five-minute daily habit.
- **Speed ladder** — honest benchmarks from 20 WPM hunt-and-peck to 90 WPM
  elite, with your own best marked on the ladder.
- **Your history** — every finished test saved on-device: best WPM, average
  accuracy, practice streak, a 7-day minutes chart and a WPM goal ring.
- **Six plain-language guides** — posture, the backspace tax, typing tests in
  job exams, and why drills feel boring (that is the point).

## Design

Warm editorial palette — ivory paper, espresso ink, bronze, amber and
terracotta. Fraunces + Inter + JetBrains Mono. Cinematic keycap intro with
tap-to-skip (quick on return visits), a three-step onboarding tour, AI-generated
photography with slow Ken Burns drift, and plain-language helpers on every
screen so a first-time visitor — child or parent — understands it instantly.

## Run it

Open `index.html` in any modern browser, or visit the live link above.
Everything is one self-contained HTML file plus two photos; there is no build
step and no server.

## Privacy

Tests, drills, lessons and your goal are stored only in localStorage on your
device. Nothing is uploaded. "Erase everything" in the footer wipes it all.

## QA

`qa-test.js` is a headless jsdom suite (53 assertions) covering seeded stats,
typing accuracy maths, backspace, modes, categories, finishing a passage,
drill completion, lesson ticks, the goal slider, sample removal and erase.
Run it with Node and jsdom available:

```
node qa-test.js
```

## License

MIT — see `LICENSE`.


Verified live on 11 Dec 2026 at https://abhiramunni.github.io/keyskit/ — intro, hero, speed test and keyboard map all rendering.
