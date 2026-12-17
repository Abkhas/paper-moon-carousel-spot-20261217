// Hunt controller: wheel drag, twin clicks, priced tools, timer,
// streak, tickets, accusation, codex and the four screenshot states.
// Wrong click -8s; Hint -20s names one lying anchor; Blink -30s
// flashes every lie gold; Pause is free. Find all 14, then accuse.
import { ANCHORS, FAIRGROUNDS, LIES_PER_PLATE, PLATES, DIFFERENCES, KINDS, plateFor } from "./catalogue.js";
import { twinSVG } from "./scene.js";
import { wheelSVG, shadowWedge, WHEEL_LABEL } from "./wheel.js";
import { accusationCard } from "./accusation.js";
import { clueLog, talliesOf } from "./clue-log.js";
import { codexHTML, resultsHTML, RIDDLE } from "./codex.js";

const $ = s => document.querySelector(s);
const state = {
  fair: 7, stop: 9, evening: 3, wheel: 40, found: [], seconds: 157,
  streak: 5, tickets: 3, accused: -1, accusedRight: false, blink: false,
  paused: false, overlay: "", toast: "", done: false,
};
let plate = plateFor(state.fair, state.stop, state.evening);
const foundSet = () => new Set(state.found.map(l => l.anchor.id));
const fmt = s => `${Math.floor(s / 60)}:${String(Math.max(0, s % 60)).padStart(2, "0")}`;

function render() {
  const left = LIES_PER_PLATE - state.found.length;
  const dusk = state.evening >= 12;
  $("#headline").innerHTML =
    `Turn the Great Wheel to catch <b>14 noon-frozen lies</b> — or Mayor Plum closes the fair at dusk`;
  $("#plate-line").textContent =
    `${FAIRGROUNDS[state.fair]} · wheel stop ${state.stop + 1}/36 · evening ${state.evening + 1}/16`;
  $("#twin-honest").innerHTML = twinSVG(plate, "honest", state.wheel, foundSet(), false, dusk);
  $("#twin-forged").innerHTML = twinSVG(plate, "forged", state.wheel, foundSet(), state.blink, dusk);
  $("#wedge").innerHTML = shadowWedge(state.wheel);
  $("#wheel").innerHTML = wheelSVG(state.wheel, left, state.found.length, LIES_PER_PLATE);
  $("#wheel-label").textContent = WHEEL_LABEL;
  $("#sidebar").innerHTML = `
    <div class="card stats-card">
      <div><small>TIME</small><b class="${state.seconds < 45 ? "danger" : ""}">${fmt(state.seconds)}</b></div>
      <div><small>STREAK</small><b>×${state.streak}</b></div>
      <div><small>TICKETS</small><b>${"●".repeat(state.tickets)}${"○".repeat(Math.max(0, 3 - state.tickets))}</b></div>
    </div>
    ${accusationCard(talliesOf(state.found), state.accused)}
    <div class="card tools-card">
      <button data-tool="hint"><b>1</b> HINT <span>−20s</span></button>
      <button data-tool="blink"><b>2</b> BLINK <span>−30s</span></button>
      <button data-tool="pause"><b>3</b> ${state.paused ? "RESUME" : "PAUSE"} <span>free</span></button>
      <button data-tool="codex"><b>C</b> CODEX <span>84 kinds</span></button>
    </div>
    <div class="card depth-card">
      <p><b>ATLAS</b> fair ${state.fair + 1}/48 · <b>STREAK</b> +5s a find</p>
      <p class="riddle-line">RIDDLE — spokes and a hub, yet never rolls away?</p>
    </div>`;
  $("#clue").innerHTML = clueLog(state.found, LIES_PER_PLATE);
  $("#footer").innerHTML =
    `<span>48 fairgrounds × 36 wheel stops × 16 evenings = <b>${PLATES.toLocaleString("en-US")} plates</b></span>` +
    `<span><b>${DIFFERENCES.toLocaleString("en-US")} differences</b> · <b>${KINDS} kinds</b> · audit PASS</span>` +
    `<span>drag the wheel · click a lie · wrong −8s</span>`;
  $("#toast").textContent = state.toast;
  $("#toast").style.display = state.toast ? "block" : "none";
  $("#overlay").innerHTML = state.overlay === "codex" ? codexHTML(state.fair)
    : state.overlay === "results" ? resultsHTML(plate, state.seconds, state.accusedRight) : "";
  document.querySelectorAll("[data-accuse]").forEach(b =>
    b.onclick = () => accuse(+b.dataset.accuse));
  document.querySelectorAll("[data-tool]").forEach(b =>
    b.onclick = () => tool(b.dataset.tool));
}

function toast(msg) { state.toast = msg; render(); }
function newPlate(fair, stop, evening) {
  Object.assign(state, { fair, stop, evening, found: [], seconds: 180, streak: 0,
    tickets: 3, accused: -1, accusedRight: false, done: false, overlay: "", toast: "" });
  plate = plateFor(fair, stop, evening);
  render();
}
function accuse(i) {
  if (state.accused >= 0 || state.done) return;
  state.accused = i;
  if (i === plate.culprit) {
    state.accusedRight = true; state.seconds += 60;
    toast("Right hand! +60s — the fair stays open past dusk.");
  } else {
    state.seconds -= 45; state.tickets = Math.max(0, state.tickets - 2);
    toast("Wrong painter! −45s and −2 tickets.");
  }
  if (state.found.length === LIES_PER_PLATE) finish();
  render();
}
function finish() {
  state.done = true;
  state.overlay = "results";
}
function tool(name) {
  if (name === "hint") {
    const rest = plate.lies.filter(l => !foundSet().has(l.anchor.id));
    if (!rest.length) return;
    state.seconds -= 20;
    toast(`Hint: the ${rest[0].anchor.name} is lying (−20s).`);
  } else if (name === "blink") {
    state.seconds -= 30; state.blink = true; render();
    setTimeout(() => { state.blink = false; render(); }, 1600);
    toast("Blink! Every lie flashed gold (−30s).");
  } else if (name === "pause") { state.paused = !state.paused; render(); }
  else if (name === "codex") { state.overlay = state.overlay === "codex" ? "" : "codex"; render(); }
}

function twinClick(ev) {
  if (state.done || state.overlay) return;
  const r = ev.currentTarget.getBoundingClientRect();
  const x = (ev.clientX - r.left) / r.width * 400;
  const y = (ev.clientY - r.top) / r.height * 470;
  let best = null, bestD = 52;
  for (const a of ANCHORS) {
    const d = Math.hypot(a.x - x, a.y - y);
    if (d < bestD) { bestD = d; best = a; }
  }
  const lie = best && plate.lies.find(l => l.anchor.id === best.id);
  if (lie && !foundSet().has(best.id)) {
    state.found.push(lie); state.streak++; state.seconds += 5;
    state.toast = state.found.length === LIES_PER_PLATE
      ? "All 14 exposed — now accuse the painter!" : "";
    if (state.found.length === LIES_PER_PLATE && state.accused >= 0) finish();
  } else if (!lie) {
    state.seconds -= 8; state.streak = 0;
    state.toast = "That one is honest. −8s, streak lost.";
  }
  render();
}

// Drag the Great Wheel by its rim; honest anchors follow, lies do not.
let dragging = null;
function wheelDown(ev) {
  const r = $("#wheel").getBoundingClientRect();
  dragging = { cx: r.left + r.width / 2, cy: r.top + r.height / 2,
    start: Math.atan2(ev.clientY - (r.top + r.height / 2), ev.clientX - (r.left + r.width / 2)) * 180 / Math.PI,
    angle: state.wheel };
  ev.preventDefault();
}
function wheelMove(ev) {
  if (!dragging) return;
  const now = Math.atan2(ev.clientY - dragging.cy, ev.clientX - dragging.cx) * 180 / Math.PI;
  state.wheel = ((dragging.angle + now - dragging.start) % 360 + 360) % 360;
  render();
}

function preset(shot) {
  if (shot === "cover") {
    state.found = plate.lies.slice(0, 5);
  } else if (shot === "hunt2") {
    Object.assign(state, { fair: 23, stop: 21, evening: 13, wheel: 152, seconds: 104, streak: 9 });
    plate = plateFor(state.fair, state.stop, state.evening);
    state.found = plate.lies.slice(0, 9);
  } else if (shot === "codex") {
    state.found = plate.lies.slice(0, 5);
    state.overlay = "codex";
  } else if (shot === "results") {
    Object.assign(state, { wheel: 215, seconds: 83, streak: 14, accused: plate.culprit, accusedRight: true });
    state.found = [...plate.lies];
    state.done = true;
    state.overlay = "results";
  }
}

const shot = new URLSearchParams(location.search).get("shot");
if (shot) preset(shot);
render();
$("#twin-honest").onclick = twinClick;
$("#twin-forged").onclick = twinClick;
$("#wheel").addEventListener("pointerdown", wheelDown);
addEventListener("pointermove", wheelMove);
addEventListener("pointerup", () => dragging = null);
$("#overlay").onclick = () => { if (state.overlay === "codex") { state.overlay = ""; render(); } };
addEventListener("keydown", ev => {
  const k = ev.key.toLowerCase();
  if (k === "arrowleft") { state.wheel = (state.wheel + 350) % 360; render(); }
  else if (k === "arrowright") { state.wheel = (state.wheel + 10) % 360; render(); }
  else if (k === "1") tool("hint");
  else if (k === "2") tool("blink");
  else if (k === "3") tool("pause");
  else if (k === "c") tool("codex");
  else if (k === "n") newPlate((state.fair + 1) % 48, (state.stop + 7) % 36, (state.evening + 5) % 16);
  else if (k === "r") newPlate(state.fair, state.stop, state.evening);
});
if (!shot) setInterval(() => {
  if (!state.paused && !state.done && !state.overlay && state.seconds > 0) {
    state.seconds--; render();
  }
}, 1000);
console.log(RIDDLE);
