// Catalogue: 48 fairgrounds, 36 wheel stops, 16 evenings, 28 anchors,
// 3 painters and the deterministic plate generator. Every number the
// cover claims is derived here and audited by tools/verify.mjs.
export const FAIR_ADJECTIVES = ["Plum", "Paper-Moon", "Brass", "Velvet", "Honey", "Cinder", "Moth", "Juniper", "Copper", "Lantern", "Willow", "Ember"];
export const FAIR_NOUNS = ["Quay", "Meadow", "Arcade", "Hollow"];
export const FAIRGROUNDS = FAIR_ADJECTIVES.flatMap(a => FAIR_NOUNS.map(n => `${a} ${n}`)); // 48
export const WHEEL_STOPS = 36;
export const EVENINGS = 16;
export const LIES_PER_PLATE = 14;
export const PLATES = FAIRGROUNDS.length * WHEEL_STOPS * EVENINGS; // 27,648
export const DIFFERENCES = PLATES * LIES_PER_PLATE; // 387,072

export const PAINTERS = [
  { id: "mabel", name: "Mabel Vermilion", short: "MABEL", stamp: "colour", hand: "swaps colours", skin: "#f2c49b", hair: "#c0392b", coat: "#e4572e" },
  { id: "otto", name: "Otto Patch", short: "OTTO", stamp: "patch", hand: "adds or drops pieces", skin: "#d99a68", hair: "#34495e", coat: "#1d7874" },
  { id: "rue", name: "Rue Lettering", short: "RUE", stamp: "letter", hand: "reletters badges", skin: "#f7d7b5", hair: "#5b2a86", coat: "#7b4b94" },
];
export const STAMP_LABEL = { colour: "colour swapped", patch: "piece dropped", letter: "badge relettered" };

// 28 big anchors packed in three depth rows. x,y in twin space 400x470,
// s = half-size in px. Every anchor carries a main colour, a removable
// piece and a letter badge, so all three painters can sign any anchor:
// 28 anchors x 3 stamps = 84 kinds of lie.
export const ANCHORS = [
  { id: "moon", name: "paper moon", kind: "moon", x: 52, y: 54, s: 34, c: "#f6c453", alt: "#7fb3d5", letter: "M" },
  { id: "kite", name: "star kite", kind: "kite", x: 138, y: 48, s: 30, c: "#e4572e", alt: "#1d7874", letter: "K" },
  { id: "balloon", name: "striped balloon", kind: "balloon", x: 224, y: 58, s: 32, c: "#c0396b", alt: "#f6c453", letter: "B" },
  { id: "owl", name: "signpost owl", kind: "owl", x: 312, y: 52, s: 30, c: "#7b4b94", alt: "#e4572e", letter: "O" },
  { id: "pennant", name: "gold pennant", kind: "pennant", x: 368, y: 108, s: 26, c: "#f6c453", alt: "#c0396b", letter: "P" },
  { id: "tentL", name: "plum tent", kind: "tent", x: 62, y: 150, s: 48, c: "#7b2d5b", alt: "#1d7874", letter: "T" },
  { id: "canopy", name: "carousel canopy", kind: "canopy", x: 200, y: 138, s: 56, c: "#c0392b", alt: "#2e6f8e", letter: "C" },
  { id: "tentR", name: "teal tent", kind: "tent", x: 338, y: 150, s: 48, c: "#1d7874", alt: "#e4572e", letter: "G" },
  { id: "lampL", name: "left lamp", kind: "lamp", x: 118, y: 168, s: 30, c: "#f6c453", alt: "#a8dadc", letter: "L" },
  { id: "lampR", name: "right lamp", kind: "lamp", x: 284, y: 168, s: 30, c: "#f6c453", alt: "#f4a6c0", letter: "R" },
  { id: "sign", name: "PLUM sign", kind: "sign", x: 200, y: 196, s: 34, c: "#5b2a86", alt: "#b5651d", letter: "S" },
  { id: "popcorn", name: "popcorn cart", kind: "cart", x: 48, y: 248, s: 40, c: "#e4572e", alt: "#2e6f8e", letter: "N" },
  { id: "booth", name: "ticket booth", kind: "booth", x: 128, y: 242, s: 40, c: "#2e6f8e", alt: "#c0396b", letter: "V" },
  { id: "duck", name: "pond duck", kind: "duck", x: 204, y: 252, s: 34, c: "#f2d16b", alt: "#7fb3d5", letter: "D" },
  { id: "bell", name: "strongman bell", kind: "bell", x: 282, y: 240, s: 38, c: "#b5651d", alt: "#5b2a86", letter: "H" },
  { id: "candy", name: "candy stall", kind: "stall", x: 356, y: 250, s: 40, c: "#c0396b", alt: "#1d7874", letter: "Y" },
  { id: "bear", name: "dancing bear", kind: "bear", x: 84, y: 326, s: 42, c: "#8d5a3b", alt: "#34495e", letter: "E" },
  { id: "fiddler", name: "fiddler", kind: "person", x: 162, y: 322, s: 40, c: "#1d7874", alt: "#c0392b", letter: "F" },
  { id: "juggler", name: "juggler", kind: "person", x: 240, y: 322, s: 40, c: "#e4572e", alt: "#5b2a86", letter: "J" },
  { id: "cat", name: "fair cat", kind: "cat", x: 322, y: 330, s: 36, c: "#34495e", alt: "#e8a13a", letter: "A" },
  { id: "horseL", name: "cream horse", kind: "horse", x: 56, y: 398, s: 46, c: "#f3e5cf", alt: "#a8dadc", letter: "W" },
  { id: "horseC", name: "plum horse", kind: "horse", x: 150, y: 404, s: 48, c: "#7b2d5b", alt: "#f6c453", letter: "X" },
  { id: "horseR", name: "teal horse", kind: "horse", x: 248, y: 398, s: 46, c: "#1d7874", alt: "#e4572e", letter: "Z" },
  { id: "child", name: "child with ticket", kind: "child", x: 332, y: 396, s: 40, c: "#f6c453", alt: "#7b4b94", letter: "Q" },
  { id: "flowers", name: "flower barrow", kind: "flowers", x: 104, y: 440, s: 30, c: "#c0396b", alt: "#f2d16b", letter: "U" },
  { id: "boat", name: "puddle boat", kind: "boat", x: 204, y: 440, s: 32, c: "#2e6f8e", alt: "#e4572e", letter: "I" },
  { id: "dog", name: "spotty dog", kind: "dog", x: 292, y: 438, s: 32, c: "#e8dcc8", alt: "#8d5a3b", letter: "G" },
  { id: "umbrella", name: "striped umbrella", kind: "umbrella", x: 368, y: 356, s: 36, c: "#c0392b", alt: "#f6c453", letter: "N" },
];
export const KINDS = ANCHORS.length * PAINTERS.length; // 84

function hashSeed(a, b, c) {
  let h = (a + 1) * 2654435761 ^ (b + 1) * 40503 ^ (c + 1) * 65599;
  h = (h ^ (h >> 13)) * 1274126177;
  return (h ^ (h >> 16)) >>> 0;
}
function rng(seed) {
  let s = seed || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// One plate: 14 lies on 14 distinct anchors. The culprit signs 8 of
// them, the other painters 3 each, so the clue-log tally is a real
// deduction with a strict plurality on every plate.
export function plateFor(fair, stop, evening) {
  const rand = rng(hashSeed(fair, stop, evening));
  const culprit = Math.floor(rand() * 3);
  const order = ANCHORS.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const chosen = order.slice(0, LIES_PER_PLATE);
  const others = [0, 1, 2].filter(p => p !== culprit);
  const hands = [...Array(8).fill(culprit), ...Array(3).fill(others[0]), ...Array(3).fill(others[1])];
  for (let i = hands.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [hands[i], hands[j]] = [hands[j], hands[i]];
  }
  const lies = chosen.map((ai, i) => ({
    anchor: ANCHORS[ai], painter: hands[i], stamp: PAINTERS[hands[i]].stamp,
  }));
  const signature = `${fair}/${stop}/${evening}/` + lies.map(l => `${l.anchor.id}:${l.stamp}`).sort().join(",");
  return { fair, stop, evening, culprit, lies, signature };
}

export function auditPlates(sampleEvery = 1) {
  const seen = new Set();
  let plurality = 0, checked = 0, minGap = 1e9;
  for (let f = 0; f < FAIRGROUNDS.length; f++)
    for (let s = 0; s < WHEEL_STOPS; s++)
      for (let e = 0; e < EVENINGS; e++) {
        const p = plateFor(f, s, e);
        seen.add(p.signature);
        if ((f * WHEEL_STOPS * EVENINGS + s * EVENINGS + e) % sampleEvery) continue;
        checked++;
        const tally = [0, 0, 0];
        p.lies.forEach(l => tally[l.painter]++);
        if (tally[p.culprit] > Math.max(...tally.filter((_, i) => i !== p.culprit))) plurality++;
        for (let i = 0; i < p.lies.length; i++)
          for (let j = i + 1; j < p.lies.length; j++) {
            const a = p.lies[i].anchor, b = p.lies[j].anchor;
            minGap = Math.min(minGap, Math.hypot(a.x - b.x, a.y - b.y));
          }
      }
  return { plates: PLATES, unique: seen.size, checked, plurality, minGap: Math.round(minGap) };
}
