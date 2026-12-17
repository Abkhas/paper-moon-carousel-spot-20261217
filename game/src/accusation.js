// Second deduction, cover-visible and priced: accuse 1 of 3 painters.
// The culprit signed 8 of the 14 lies, so the clue-log tally convicts.
// Wrong accusation -45s and -2 tickets; right +60s and the fair stays
// open past dusk.
import { PAINTERS } from "./catalogue.js";

export const ACCUSE_PRICE = "wrong −45s −2 tickets · right +60s";

export function portrait(p, size = 44) {
  return `<svg viewBox="0 0 60 60" width="${size}" height="${size}" aria-label="${p.name}">
  <circle cx="30" cy="30" r="28" fill="#fff7e6" stroke="#3a2438" stroke-width="3"/>
  <path d="M8 56 Q30 34 52 56 L52 60 L8 60 Z" fill="${p.coat}"/>
  <circle cx="30" cy="27" r="14" fill="${p.skin}" stroke="#3a2438" stroke-width="2.5"/>
  <path d="M16 25 Q18 9 30 10 Q43 9 44 25 Q36 16 30 17 Q23 16 16 25Z" fill="${p.hair}"/>
  <circle cx="25" cy="28" r="2.2" fill="#3a2438"/><circle cx="35" cy="28" r="2.2" fill="#3a2438"/>
  <path d="M25 35 Q30 39 35 35" stroke="#3a2438" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
}

export function accusationCard(tallies, accused) {
  const rows = PAINTERS.map((p, i) => `
    <button class="painter ${accused === i ? "accused" : ""}" data-accuse="${i}">
      ${portrait(p, 34)}
      <span class="painter-text"><b>${p.name}</b><small>${p.hand}</small></span>
      <span class="tally">${tallies[i]}<small>clues</small></span>
    </button>`).join("");
  return `<section class="card accuse-card">
    <h2>ACCUSE 1 PAINTER</h2>${rows}
    <p class="price">${ACCUSE_PRICE}</p></section>`;
}
