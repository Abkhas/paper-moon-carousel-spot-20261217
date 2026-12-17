// The Great Wheel: one huge brass carousel wheel standing on the seam
// between the twins, occupying the cover centre. Drag it by its rim
// knobs (or arrow keys); its spokes and gold shadow wedge sweep both
// scenes, honest anchors bob with it, noon-frozen lies do not. The hub
// is the giant counter: how many lies are LEFT.
export function wheelSVG(angle, left, found, total) {
  const R = 132, cx = 150, cy = 150;
  let bulbs = "", spokes = "", knobs = "";
  for (let i = 0; i < 24; i++) {
    const t = (angle + i * 15) * Math.PI / 180;
    bulbs += `<circle cx="${(cx + R * Math.cos(t)).toFixed(1)}" cy="${(cy + R * Math.sin(t)).toFixed(1)}" r="7" fill="${i % 2 ? "#ffd93b" : "#ff8fab"}" stroke="#3a2438" stroke-width="2"/>`;
  }
  for (let i = 0; i < 8; i++) {
    const t = (angle + i * 45) * Math.PI / 180;
    spokes += `<line x1="${cx}" y1="${cy}" x2="${(cx + (R - 8) * Math.cos(t)).toFixed(1)}" y2="${(cy + (R - 8) * Math.sin(t)).toFixed(1)}" stroke="#b5651d" stroke-width="11" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy}" x2="${(cx + (R - 8) * Math.cos(t)).toFixed(1)}" y2="${(cy + (R - 8) * Math.sin(t)).toFixed(1)}" stroke="#f6c453" stroke-width="5" stroke-linecap="round"/>`;
  }
  for (let i = 0; i < 4; i++) {
    const t = (angle + 22 + i * 90) * Math.PI / 180;
    knobs += `<circle cx="${(cx + R * Math.cos(t)).toFixed(1)}" cy="${(cy + R * Math.sin(t)).toFixed(1)}" r="17" fill="#c0392b" stroke="#fff7e6" stroke-width="4"/>`;
  }
  return `<svg viewBox="0 0 300 300" class="wheel-svg" aria-label="Great Wheel, ${left} lies left">
  <circle cx="${cx}" cy="${cy}" r="${R + 13}" fill="none" stroke="#3a2438" stroke-width="34"/>
  <circle cx="${cx}" cy="${cy}" r="${R + 13}" fill="none" stroke="#8a4b2a" stroke-width="26"/>
  <circle cx="${cx}" cy="${cy}" r="${R + 13}" fill="none" stroke="#f6c453" stroke-width="15"/>
  ${spokes}${bulbs}${knobs}
  <circle cx="${cx}" cy="${cy}" r="58" fill="#fff7e6" stroke="#3a2438" stroke-width="5"/>
  <circle cx="${cx}" cy="${cy}" r="50" fill="none" stroke="#c0396b" stroke-width="3" stroke-dasharray="5 5"/>
  <text x="${cx}" y="${cy - 28}" text-anchor="middle" font-size="16" font-weight="900" letter-spacing="3" fill="#7b2d5b" font-family="Georgia,serif">LEFT</text>
  <text x="${cx}" y="${cy + 24}" text-anchor="middle" font-size="58" font-weight="900" fill="#3a2438" font-family="Georgia,serif">${left}</text>
  <text x="${cx}" y="${cy + 38}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#c0392b" font-family="Georgia,serif">${found}/${total} FOUND</text>
  </svg>`;
}

// Gold shadow wedge cast by the wheel across both twins.
export function shadowWedge(angle) {
  return `<div class="shadow-wedge" style="background:conic-gradient(from ${angle}deg at 50% 50%, rgba(255,217,59,.30) 0deg 26deg, transparent 26deg 180deg, rgba(43,35,80,.20) 180deg 206deg, transparent 206deg 360deg)"></div>`;
}
export const WHEEL_LABEL = "TURN THE GREAT WHEEL — honest things bob, noon lies stay frozen";
