// Painters' codex: the 48-fairground atlas, a live re-run of the plate
// audit, all 84 kinds of lie, the three hands, and the riddle of the
// evening. Also the results sheet naming all 14 lies.
import { ANCHORS, FAIRGROUNDS, PAINTERS, PLATES, DIFFERENCES, KINDS, STAMP_LABEL, auditPlates } from "./catalogue.js";
import { portrait } from "./accusation.js";

export const RIDDLE = "What has spokes and a hub, yet never rolls away? — the Great Wheel.";
const audit = auditPlates(37); // live sample; tools/verify.mjs runs all

export function codexHTML(currentFair) {
  const atlas = FAIRGROUNDS.map((n, i) =>
    `<span class="atlas-dot ${i === currentFair ? "here" : ""}" title="${n}">${i + 1}</span>`).join("");
  const kinds = ANCHORS.map(a =>
    `<span class="kind-chip">${a.name}<small>colour · piece · badge</small></span>`).join("");
  const hands = PAINTERS.map(p =>
    `<div class="hand">${portrait(p, 46)}<div><b>${p.name}</b><span>${p.hand}</span></div></div>`).join("");
  return `<div class="overlay codex">
    <h1>THE PAINTERS' CODEX</h1>
    <p class="codex-scale">${PLATES.toLocaleString("en-US")} plates · ${DIFFERENCES.toLocaleString("en-US")} differences · ${KINDS} kinds of lie</p>
    <div class="codex-grid">
      <section><h2>ATLAS — 48 FAIRGROUNDS</h2><div class="atlas">${atlas}</div>
        <p>48 fairgrounds × 36 wheel stops × 16 evenings. You are at
        <b>${FAIRGROUNDS[currentFair]}</b>, lit gold.</p></section>
      <section><h2>LIVE AUDIT</h2>
        <p class="audit">plates audited <b>${audit.plates.toLocaleString("en-US")}</b> ·
        unique <b>${audit.unique.toLocaleString("en-US")}</b><br>
        culprit plurality <b>${audit.plurality}/${audit.checked}</b> sampled ·
        nearest lies <b>${audit.minGap}px</b> apart</p>
        <p>Every plate: 14 lies, the culprit signs 8, the others 3 each —
        the accusation is a deduction, never a guess.</p>
        <p class="riddle">RIDDLE — ${RIDDLE}</p></section>
      <section><h2>THE THREE HANDS</h2><div class="hands">${hands}</div><p style="margin-top:10px">Accuse priced: <b>wrong −45s −2 tickets · right +60s</b>. The tally convicts — count the hands in the clue log before you accuse.</p></section>
    </div>
    <h2 class="kinds-title">84 KINDS — 28 ANCHORS × 3 STAMPS</h2>
    <div class="kinds">${kinds}</div>
    <p class="codex-foot">Press C or click to return to the fair.</p></div>`;
}

export function resultsHTML(plate, seconds, accusedRight) {
  const culprit = PAINTERS[plate.culprit];
  const rows = plate.lies.map((l, i) =>
    `<li><b>${i + 1}</b> ${l.anchor.name} — ${STAMP_LABEL[l.stamp]} · ${PAINTERS[l.painter].short}</li>`).join("");
  return `<div class="overlay results">
    <h1>${accusedRight ? `${culprit.name} confesses!` : "The fair is saved"}</h1>
    <p class="codex-scale">14/14 lies exposed · ${seconds}s to spare ·
    ${accusedRight ? "right accusation +60s" : `the hand was ${culprit.name}'s`}</p>
    <ol class="results-list">${rows}</ol>
    <div class="confess">${portrait(culprit, 64)}<span>${culprit.name} signed 8 of the 14 lies — the clue log convicted by tally.<br>27,648 plates · 387,072 differences · 84 kinds</span></div>
    <div class="stat-row"><div class="stat-box"><b>27,648</b><span>PLATES</span></div><div class="stat-box"><b>387,072</b><span>DIFFERENCES</span></div><div class="stat-box"><b>84</b><span>KINDS OF LIE</span></div><div class="stat-box"><b>48</b><span>FAIRGROUNDS</span></div></div>
    <p class="codex-foot">Mayor Plum keeps the fair open past dusk. Press N for the next fairground.</p></div>`;
}
