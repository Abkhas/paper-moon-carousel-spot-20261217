# The Paper-Moon Carousel — turn the Great Wheel, catch 14 noon-frozen lies, accuse the painter

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/paper-moon-carousel-spot-20261217/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/paper-moon-carousel-spot-20261217/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**Turn the Great Wheel to catch 14 noon-frozen lies — or Mayor Plum
closes the fair at dusk.** Two dense storybook fairgrounds hang side
by side, packed edge to edge: bunting, striped tents, a carousel
canopy, popcorn cart, ticket booth, pond duck, strongman bell,
dancing bear, fiddler, juggler, fair cat and three carousel horses.
Standing on the seam between them, occupying the centre of the
frame, is one huge brass **Great Wheel** — rim bulbs, eight spokes,
four red drag knobs, and the giant LEFT counter in its hub. Drag it
and its gold shadow wedge sweeps both scenes while every honest
thing bobs and sways with the turning. A forged lie was painted at
noon and stays frozen, so turning the wheel betrays it. Click a lie
in either fair; found lies ring in red, numbered large.

Then the second deduction: **accuse one of three named painters.**
Mabel Vermilion swaps colours, Otto Patch drops pieces, Rue
Lettering reletters badges. The culprit signed 8 of the 14 lies, so
the clue log under the twins — naming each exposed lie's kind and
hand — convicts by tally. Accusing is priced: **wrong −45 seconds
and −2 tickets, right +60 seconds** and the fair stays open past
dusk.

The atlas behind the fair: **48 fairgrounds × 36 wheel stops × 16
evenings = 27,648 plates**, 14 lies a plate, **387,072 differences**
across **84 kinds** of lie (28 anchors × 3 signed stamps, counted
from the anchor table). `node tools/verify.mjs` audits every plate:
all 27,648 signatures unique, the culprit's hand the strict
plurality on every plate, nearest lies at least 40px apart. The
codex screen re-runs the audit live, maps all 48 fairgrounds, lists
all 84 kinds and asks the riddle of the evening: what has spokes
and a hub, yet never rolls away?

Wrong clicks cost 8 seconds and the streak; Hint costs 20 seconds
and names one lying anchor, Blink costs 30 and flashes every lie
gold, Pause is free, each find adds 5 seconds of streak time. One
warm storybook material everywhere — plum dusk, cream paper, brass,
coral ink — across twins, wheel, portraits and clue chips.

Play: open `game/index.html` in a desktop browser. Drag the Great
Wheel (or arrow keys), click lies, keys 1/2/3 for hint/blink/pause,
C for the painters' codex, N for the next fairground, R to replay.
No network, no build step.

Source layout: `game/src/catalogue.js` (fairgrounds, painters,
anchors, stamps, plate generator and audit), `game/src/scene.js`
(the dense twin fairground, honest bob vs frozen lies),
`game/src/wheel.js` (the Great Wheel on the seam: rim, spokes,
knobs, hub counter, shadow wedge), `game/src/accusation.js`
(accuse the painter, priced), `game/src/clue-log.js` (the cover
clue log naming each lie's kind and hand), `game/src/codex.js`
(codex, atlas, audit, riddle, results), `game/src/main.js` (hunt,
wheel drag, tools, timer), `game/src/style.css`,
`tools/verify.mjs`, `main.ts` (dossier). MIT licensed.
