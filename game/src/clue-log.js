// Clue log strip under the twins: every exposed lie named with its
// kind and the painter whose hand signed it, in find order.
import { PAINTERS, STAMP_LABEL } from "./catalogue.js";

export function clueLog(foundLies, total) {
  if (!foundLies.length)
    return `<div class="clue-log"><span class="clue-title">CLUE LOG</span><span class="clue-empty">turn the wheel, click a frozen lie — its painter's hand will be named here</span></div>`;
  const shown = foundLies.slice(-4);
  const earlier = foundLies.length - shown.length;
  const chips = (earlier ? `<span class="clue-chip">+${earlier} earlier in log</span>` : "") +
    shown.map((l, i) =>
    `<span class="clue-chip"><b>${earlier + i + 1}</b> ${l.anchor.name} ${STAMP_LABEL[l.stamp]} · <em>${PAINTERS[l.painter].short}</em></span>`).join("");
  return `<div class="clue-log"><span class="clue-title">CLUE LOG ${foundLies.length}/${total}</span>${chips}</div>`;
}

export function talliesOf(foundLies) {
  const t = [0, 0, 0];
  foundLies.forEach(l => t[l.painter]++);
  return t;
}
