// Dense storybook fairground twin: bunting, tents, stalls, crowd and
// carousel horses packed edge to edge in three depth rows. Honest
// anchors bob and sway with the Great Wheel; a forged lie was painted
// at noon and stays frozen, so turning the wheel betrays it.
import { ANCHORS } from "./catalogue.js";

const INK = "#3a2438";
const esc = s => s.replace(/&/g, "&amp;");

function badge(a, letter, s) {
  return `<g><circle cx="${s * 0.72}" cy="${-s * 0.72}" r="11" fill="#fff7e6" stroke="${INK}" stroke-width="2.5"/>
  <text x="${s * 0.72}" y="${-s * 0.72 + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="${INK}" font-family="Georgia,serif">${letter}</text></g>`;
}
function star(x, y, r, fill) {
  let p = "";
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    p += `${(x + rad * Math.cos(ang)).toFixed(1)},${(y + rad * Math.sin(ang)).toFixed(1)} `;
  }
  return `<polygon points="${p}" fill="${fill}" stroke="${INK}" stroke-width="2"/>`;
}

// Each kind: main colour c, removable piece (dropped by Otto's stamp),
// letter badge (relettered by Rue). Mabel swaps c for the alt colour.
function drawKind(a, c, piece) {
  const s = a.s;
  const hat = piece ? `<path d="M ${-s * 0.34} ${-s * 0.62} L 0 ${-s * 1.18} L ${s * 0.34} ${-s * 0.62} Z" fill="#f6c453" stroke="${INK}" stroke-width="2.5"/>${star(0, -s * 1.2, 8, "#e4572e")}` : "";
  switch (a.kind) {
    case "moon": return `<circle r="${s}" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cx="${s * 0.42}" cy="${-s * 0.18}" r="${s * 0.78}" fill="#2b2350"/><circle cx="${-s * 0.34}" cy="${s * 0.1}" r="4" fill="${INK}"/><path d="M ${-s * 0.55} ${s * 0.42} Q ${-s * 0.3} ${s * 0.62} ${-s * 0.05} ${s * 0.42}" stroke="${INK}" stroke-width="3" fill="none"/>${piece ? star(-s * 0.7, -s * 0.8, 10, "#fff7e6") : ""}`;
    case "kite": return `<polygon points="0,${-s} ${s * 0.72},0 0,${s} ${-s * 0.72},0" fill="${c}" stroke="${INK}" stroke-width="3"/><polygon points="0,${-s} ${s * 0.72},0 0,0" fill="#fff7e6" opacity="0.55"/><path d="M0 ${s} Q 14 ${s + 18} -6 ${s + 34}" stroke="${INK}" stroke-width="2.5" fill="none"/>${piece ? star(0, 0, 11, "#f6c453") : ""}`;
    case "balloon": return `<ellipse cy="${-s * 0.25}" rx="${s * 0.78}" ry="${s * 0.95}" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M ${-s * 0.4} ${-s * 1.1} Q 0 ${-s * 0.2} ${-s * 0.4} ${s * 0.55} M ${s * 0.4} ${-s * 1.1} Q 0 ${-s * 0.2} ${s * 0.4} ${s * 0.55}" stroke="#fff7e6" stroke-width="7" fill="none"/><path d="M ${-s * 0.3} ${s * 0.62} L ${-s * 0.22} ${s * 0.95} M ${s * 0.3} ${s * 0.62} L ${s * 0.22} ${s * 0.95}" stroke="${INK}" stroke-width="2.5"/><rect x="${-s * 0.34}" y="${s * 0.92}" width="${s * 0.68}" height="${s * 0.42}" rx="4" fill="#8d5a3b" stroke="${INK}" stroke-width="2.5"/>${piece ? star(0, -s * 0.3, 12, "#fff7e6") : ""}`;
    case "owl": return `<rect x="-4" y="${s * 0.4}" width="8" height="${s * 1.1}" fill="#8d5a3b" stroke="${INK}" stroke-width="2"/><ellipse rx="${s * 0.72}" ry="${s * 0.92}" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cx="${-s * 0.3}" cy="${-s * 0.3}" r="${s * 0.3}" fill="#fff7e6"/><circle cx="${s * 0.3}" cy="${-s * 0.3}" r="${s * 0.3}" fill="#fff7e6"/><circle cx="${-s * 0.3}" cy="${-s * 0.3}" r="5" fill="${INK}"/><circle cx="${s * 0.3}" cy="${-s * 0.3}" r="5" fill="${INK}"/><polygon points="${-7},${-s * 0.02} 7,${-s * 0.02} 0,${s * 0.22}" fill="#f6c453" stroke="${INK}" stroke-width="2"/><ellipse cy="${s * 0.48}" rx="${s * 0.4}" ry="${s * 0.34}" fill="#fff7e6" opacity="0.8"/>${hat}`;
    case "pennant": return `<rect x="-3" y="${-s}" width="6" height="${s * 2.1}" fill="#8d5a3b"/><polygon points="3,${-s} ${s * 1.5},${-s * 0.55} 3,${-s * 0.08}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>${piece ? star(s * 0.5, -s * 0.55, 9, "#c0392b") : ""}`;
    case "tent": return `<polygon points="0,${-s * 1.25} ${s * 1.15},${s * 0.75} ${-s * 1.15},${s * 0.75}" fill="${c}" stroke="${INK}" stroke-width="3"/><polygon points="0,${-s * 1.25} ${s * 0.42},${s * 0.75} ${-s * 0.42},${s * 0.75}" fill="#fff7e6" opacity="0.85"/><polygon points="0,${s * 0.05} ${s * 0.34},${s * 0.75} ${-s * 0.34},${s * 0.75}" fill="${INK}"/>${piece ? `<polygon points="0,${-s * 1.25} ${s * 0.62},${-s * 1.02} 0,${-s * 0.78}" fill="#f6c453" stroke="${INK}" stroke-width="2"/>` : ""}`;
    case "canopy": return `<polygon points="0,${-s * 1.15} ${s * 1.45},${s * 0.28} ${-s * 1.45},${s * 0.28}" fill="${c}" stroke="${INK}" stroke-width="3"/><polygon points="0,${-s * 1.15} ${s * 0.55},${s * 0.28} ${-s * 0.55},${s * 0.28}" fill="#fff7e6"/><path d="M ${-s * 1.45} ${s * 0.28} ${Array.from({ length: 8 }, (_, i) => `q ${s * 0.18} ${s * 0.3} ${s * 0.36} 0`).join(" ")}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>${piece ? star(0, -s * 1.32, 13, "#f6c453") : ""}<rect x="-5" y="${s * 0.4}" width="10" height="${s * 0.85}" fill="#b5651d" stroke="${INK}" stroke-width="2"/>`;
    case "lamp": return `<rect x="-4" y="0" width="8" height="${s * 1.5}" fill="${INK}"/><circle cy="${-s * 0.35}" r="${s * 0.62}" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cy="${-s * 0.35}" r="${s * 0.95}" fill="${c}" opacity="0.25"/><path d="M ${-s * 0.5} ${-s * 0.85} Q 0 ${-s * 1.35} ${s * 0.5} ${-s * 0.85}" stroke="${INK}" stroke-width="4" fill="none"/>${piece ? star(0, -s * 1.25, 9, "#fff7e6") : ""}`;
    case "sign": return `<rect x="${-s * 1.25}" y="${-s * 0.62}" width="${s * 2.5}" height="${s * 1.24}" rx="10" fill="${c}" stroke="#f6c453" stroke-width="4"/><text y="9" text-anchor="middle" font-size="26" font-weight="900" letter-spacing="3" fill="#fff7e6" font-family="Georgia,serif">PLUM</text>${piece ? star(-s * 1.05, -s * 0.62, 10, "#f6c453") + star(s * 1.05, -s * 0.62, 10, "#f6c453") : ""}`;
    case "cart": case "stall": return `<rect x="${-s}" y="${-s * 0.15}" width="${s * 2}" height="${s * 1.05}" rx="6" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M ${-s * 1.12} ${-s * 0.15} L 0 ${-s * 0.95} L ${s * 1.12} ${-s * 0.15} Z" fill="#fff7e6" stroke="${INK}" stroke-width="3"/><path d="M ${-s * 0.56} ${-s * 0.55} L 0 ${-s * 0.95} L ${s * 0.56} ${-s * 0.55} L ${s * 0.28} ${-s * 0.15} L ${-s * 0.28} ${-s * 0.15} Z" fill="${c}"/><circle cx="${-s * 0.55}" cy="${s * 1.05}" r="${s * 0.26}" fill="${INK}"/><circle cx="${s * 0.55}" cy="${s * 1.05}" r="${s * 0.26}" fill="${INK}"/>${piece ? `<circle cx="${-s * 0.45}" cy="${s * 0.32}" r="10" fill="#fff7e6" stroke="${INK}" stroke-width="2"/><circle cx="0" cy="${s * 0.32}" r="10" fill="#f6c453" stroke="${INK}" stroke-width="2"/><circle cx="${s * 0.45}" cy="${s * 0.32}" r="10" fill="#fff7e6" stroke="${INK}" stroke-width="2"/>` : ""}`;
    case "booth": return `<rect x="${-s * 0.85}" y="${-s * 0.7}" width="${s * 1.7}" height="${s * 1.75}" rx="6" fill="${c}" stroke="${INK}" stroke-width="3"/><polygon points="${-s * 1.05},${-s * 0.7} 0,${-s * 1.35} ${s * 1.05},${-s * 0.7}" fill="#f6c453" stroke="${INK}" stroke-width="3"/><rect x="${-s * 0.52}" y="${-s * 0.38}" width="${s * 1.04}" height="${s * 0.8}" rx="20" fill="#fff7e6" stroke="${INK}" stroke-width="2.5"/><circle cy="${-s * 0.05}" r="${s * 0.26}" fill="#f2c49b" stroke="${INK}" stroke-width="2"/><rect x="${-s * 0.62}" y="${s * 0.55}" width="${s * 1.24}" height="${s * 0.34}" fill="#fff7e6" stroke="${INK}" stroke-width="2"/><text y="${s * 0.55 + 16}" text-anchor="middle" font-size="15" font-weight="900" fill="${INK}" font-family="Georgia,serif">TICKETS</text>${piece ? star(0, -s * 1.5, 11, "#e4572e") : ""}`;
    case "duck": return `<ellipse cy="${s * 0.25}" rx="${s * 1.05}" ry="${s * 0.32}" fill="#7fb3d5" stroke="${INK}" stroke-width="2.5"/><ellipse cx="${-s * 0.1}" cy="0" rx="${s * 0.82}" ry="${s * 0.55}" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cx="${s * 0.62}" cy="${-s * 0.52}" r="${s * 0.42}" fill="${c}" stroke="${INK}" stroke-width="3"/><polygon points="${s * 0.95},${-s * 0.55} ${s * 1.35},${-s * 0.38} ${s * 0.95},${-s * 0.25}" fill="#e4572e" stroke="${INK}" stroke-width="2"/><circle cx="${s * 0.72}" cy="${-s * 0.62}" r="4.5" fill="${INK}"/><path d="M ${-s * 0.75} ${-s * 0.1} Q ${-s * 0.2} ${-s * 0.55} ${s * 0.3} ${-s * 0.08}" stroke="${INK}" stroke-width="3" fill="none"/>${hat}`;
    case "bell": return `<rect x="${-s * 0.12}" y="${-s * 1.15}" width="${s * 0.24}" height="${s * 2.2}" fill="#8d5a3b" stroke="${INK}" stroke-width="2"/><path d="M ${-s * 0.55} ${-s * 0.55} Q 0 ${-s * 1.25} ${s * 0.55} ${-s * 0.55} L ${s * 0.68} ${-s * 0.1} L ${-s * 0.68} ${-s * 0.1} Z" fill="${c}" stroke="${INK}" stroke-width="3"/><rect x="${-s * 0.8}" y="${s * 0.85}" width="${s * 1.6}" height="${s * 0.34}" rx="6" fill="#34495e" stroke="${INK}" stroke-width="2.5"/>${piece ? star(0, -s * 1.32, 12, "#f6c453") : ""}<circle cy="${s * 0.35}" r="${s * 0.3}" fill="#c0392b" stroke="${INK}" stroke-width="2.5"/>`;
    case "bear": return `<ellipse cy="${s * 0.25}" rx="${s * 0.72}" ry="${s * 0.85}" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cy="${-s * 0.78}" r="${s * 0.52}" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cx="${-s * 0.45}" cy="${-s * 1.18}" r="${s * 0.2}" fill="${c}" stroke="${INK}" stroke-width="2.5"/><circle cx="${s * 0.45}" cy="${-s * 1.18}" r="${s * 0.2}" fill="${c}" stroke="${INK}" stroke-width="2.5"/><ellipse cy="${-s * 0.62}" rx="${s * 0.28}" ry="${s * 0.2}" fill="#f3e5cf"/><circle cx="${-s * 0.2}" cy="${-s * 0.92}" r="4.5" fill="${INK}"/><circle cx="${s * 0.2}" cy="${-s * 0.92}" r="4.5" fill="${INK}"/><ellipse cy="${s * 0.42}" rx="${s * 0.42}" ry="${s * 0.5}" fill="#f3e5cf" opacity="0.85"/>${piece ? `<polygon points="0,${-s * 0.28} ${-s * 0.42},${-s * 0.5} ${-s * 0.42},${-s * 0.05}" fill="#c0392b" stroke="${INK}" stroke-width="2"/><polygon points="0,${-s * 0.28} ${s * 0.42},${-s * 0.5} ${s * 0.42},${-s * 0.05}" fill="#c0392b" stroke="${INK}" stroke-width="2"/>` : ""}`;
    case "person": case "child": return `<path d="M ${-s * 0.52} ${s * 1.05} L ${-s * 0.34} ${-s * 0.1} L ${s * 0.34} ${-s * 0.1} L ${s * 0.52} ${s * 1.05} Z" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cy="${-s * 0.52}" r="${s * 0.42}" fill="#f2c49b" stroke="${INK}" stroke-width="2.5"/><path d="M ${-s * 0.42} ${-s * 0.62} Q 0 ${-s * 1.15} ${s * 0.42} ${-s * 0.62}" fill="#3a2438"/><circle cx="${-s * 0.16}" cy="${-s * 0.52}" r="4" fill="${INK}"/><circle cx="${s * 0.16}" cy="${-s * 0.52}" r="4" fill="${INK}"/><path d="M ${-s * 0.34} ${s * 0.15} L ${-s * 0.85} ${-s * 0.35} M ${s * 0.34} ${s * 0.15} L ${s * 0.85} ${-s * 0.35}" stroke="${c}" stroke-width="11" stroke-linecap="round"/>${piece ? `<rect x="${s * 0.62}" y="${-s * 0.72}" width="${s * 0.55}" height="${s * 0.36}" rx="3" fill="#fff7e6" stroke="${INK}" stroke-width="2" transform="rotate(18 ${s * 0.9} ${-s * 0.55})"/>` : ""}${hat}`;
    case "cat": case "dog": return `<ellipse cy="${s * 0.3}" rx="${s * 0.9}" ry="${s * 0.55}" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cx="${s * 0.72}" cy="${-s * 0.25}" r="${s * 0.48}" fill="${c}" stroke="${INK}" stroke-width="3"/><polygon points="${s * 0.42},${-s * 0.62} ${s * 0.5},${-s * 1.05} ${s * 0.78},${-s * 0.7}" fill="${c}" stroke="${INK}" stroke-width="2.5"/><polygon points="${s * 0.85},${-s * 0.7} ${s * 1.1},${-s * 1.02} ${s * 1.12},${-s * 0.5}" fill="${c}" stroke="${INK}" stroke-width="2.5"/><circle cx="${s * 0.88}" cy="${-s * 0.32}" r="4.5" fill="#fff7e6"/><path d="M ${-s * 0.85} ${s * 0.1} Q ${-s * 1.35} ${-s * 0.5} ${-s * 1.05} ${-s * 0.95}" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M ${-s * 0.45} ${s * 0.75} L ${-s * 0.45} ${s * 1.05} M ${s * 0.45} ${s * 0.75} L ${s * 0.45} ${s * 1.05}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>${piece ? `<circle cx="${s * 0.55}" cy="${s * 0.28}" r="${s * 0.22}" fill="#fff7e6" opacity="0.9"/>` : ""}`;
    case "horse": return `<rect x="-4" y="${-s * 1.25}" width="8" height="${s * 2.5}" fill="#b5651d" stroke="${INK}" stroke-width="2"/><ellipse cy="${s * 0.12}" rx="${s * 1.02}" ry="${s * 0.52}" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M ${s * 0.62} ${-s * 0.15} L ${s * 1.02} ${-s * 0.85} L ${s * 1.38} ${-s * 0.62} L ${s * 1.05} ${-s * 0.05} L ${s * 0.85} ${s * 0.3} Z" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M ${s * 0.68} ${-s * 0.3} Q ${s * 0.95} ${-s * 0.95} ${s * 1.2} ${-s * 0.78}" stroke="#c0392b" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="${s * 1.08}" cy="${-s * 0.62}" r="4.5" fill="${INK}"/><rect x="${-s * 0.42}" y="${-s * 0.42}" width="${s * 0.84}" height="${s * 0.55}" rx="8" fill="#c0392b" stroke="#f6c453" stroke-width="3"/><path d="M ${-s * 0.68} ${s * 0.5} L ${-s * 0.92} ${s * 1.02} M ${-s * 0.3} ${s * 0.58} L ${-s * 0.18} ${s * 1.05} M ${s * 0.42} ${s * 0.58} L ${s * 0.72} ${s * 1.0} M ${s * 0.75} ${s * 0.42} L ${s * 1.05} ${s * 0.82}" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="M ${-s * 1.0} ${-s * 0.1} Q ${-s * 1.4} ${s * 0.4} ${-s * 1.15} ${s * 0.85}" stroke="#c0392b" stroke-width="9" fill="none" stroke-linecap="round"/>${piece ? star(0, -s * 0.14, 11, "#f6c453") : ""}`;
    case "flowers": return `<path d="M ${-s * 1.05} ${s * 0.1} L ${s * 1.05} ${s * 0.1} L ${s * 0.72} ${s * 0.85} L ${-s * 0.72} ${s * 0.85} Z" fill="#8d5a3b" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="${s * 1.02}" r="${s * 0.28}" fill="${INK}"/>${[-0.7, -0.35, 0, 0.35, 0.7].map((dx, i) => `<circle cx="${dx * s}" cy="${-s * (0.25 + (i % 2) * 0.3)}" r="${s * 0.3}" fill="${i % 2 ? "#f6c453" : c}" stroke="${INK}" stroke-width="2.5"/><circle cx="${dx * s}" cy="${-s * (0.25 + (i % 2) * 0.3)}" r="${s * 0.11}" fill="#fff7e6"/>`).join("")}${piece ? star(0, -s * 0.95, 10, "#fff7e6") : ""}`;
    case "boat": return `<ellipse cy="${s * 0.62}" rx="${s * 1.25}" ry="${s * 0.3}" fill="#7fb3d5" stroke="${INK}" stroke-width="2.5"/><path d="M ${-s * 0.95} ${s * 0.25} L ${s * 0.95} ${s * 0.25} L ${s * 0.55} ${s * 0.72} L ${-s * 0.55} ${s * 0.72} Z" fill="${c}" stroke="${INK}" stroke-width="3"/><rect x="-3" y="${-s * 1.05}" width="6" height="${s * 1.3}" fill="#8d5a3b"/><polygon points="4,${-s * 1.05} 4,${s * 0.18} ${s * 0.78},${s * 0.18}" fill="#fff7e6" stroke="${INK}" stroke-width="2.5"/>${piece ? `<polygon points="-4,${-s * 0.85} -4,${s * 0.18} ${-s * 0.62},${s * 0.18}" fill="#f6c453" stroke="${INK}" stroke-width="2.5"/>` : ""}`;
    case "umbrella": return `<path d="M ${-s * 1.15} ${s * 0.15} Q 0 ${-s * 1.35} ${s * 1.15} ${s * 0.15} Q ${s * 0.58} ${-s * 0.22} 0 ${s * 0.15} Q ${-s * 0.58} ${-s * 0.22} ${-s * 1.15} ${s * 0.15} Z" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M0 ${-s * 0.95} L0 ${s * 1.05} Q 0 ${s * 1.35} ${s * 0.34} ${s * 1.22}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>${piece ? star(0, -s * 1.18, 10, "#fff7e6") : ""}`;
    default: return `<circle r="${s * 0.8}" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
  }
}

function backdrop(fair, dusk) {
  const sky = dusk ? ["#241d4e", "#5b2a5e", "#c96f4a"] : ["#2b2350", "#6b2d5b", "#e88ca0"];
  let stars = "";
  for (let i = 0; i < 46; i++) {
    const x = (i * 83 + fair * 29) % 400, y = (i * 37 + fair * 11) % 150;
    stars += `<circle cx="${x}" cy="${y}" r="${i % 5 === 0 ? 2.6 : 1.5}" fill="#fff7e6" opacity="${0.45 + (i % 4) * 0.14}"/>`;
  }
  let bunting = "";
  const cols = ["#e4572e", "#f6c453", "#1d7874", "#c0396b", "#fff7e6"];
  for (let row = 0; row < 3; row++) {
    const y0 = 16 + row * 34, sag = 26 + row * 6;
    bunting += `<path d="M -6 ${y0} Q 200 ${y0 + sag * 2} 406 ${y0}" stroke="#fff7e6" stroke-width="2" fill="none" opacity="0.75"/>`;
    for (let i = 0; i < 13; i++) {
      const t = i / 12, x = -2 + t * 404, y = y0 + sag * 2 * 2 * t * (1 - t) * 0.5 + sag * t * (1 - t);
      bunting += `<polygon points="${x - 9},${y} ${x + 9},${y} ${x},${y + 17}" fill="${cols[(i + row + fair) % 5]}" stroke="${INK}" stroke-width="1.4"/>`;
    }
  }
  let crowd = "", fence = "", cobble = "", flowers = "";
  for (let i = 0; i < 16; i++) {
    const x = 14 + i * 25, y = 292 + (i % 3) * 7;
    crowd += `<circle cx="${x}" cy="${y}" r="8" fill="${cols[(i + fair) % 5]}" stroke="${INK}" stroke-width="1.6"/><path d="M ${x - 9} ${y + 24} Q ${x} ${y + 4} ${x + 9} ${y + 24} Z" fill="${cols[(i + 2) % 5]}" stroke="${INK}" stroke-width="1.6"/>`;
  }
  for (let i = 0; i < 21; i++) fence += `<rect x="${4 + i * 19}" y="438" width="9" height="30" rx="4" fill="#5b3a4a" stroke="${INK}" stroke-width="1.2"/>`;
  for (let i = 0; i < 34; i++) cobble += `<ellipse cx="${(i * 61 + fair * 7) % 400}" cy="${368 + (i * 23) % 96}" rx="15" ry="5" fill="#000" opacity="0.13"/>`;
  for (let i = 0; i < 30; i++) flowers += `<circle cx="${(i * 47 + 12) % 400}" cy="${452 + (i * 13) % 16}" r="4.5" fill="${cols[i % 5]}" stroke="${INK}" stroke-width="1"/>`;
  return `<defs><linearGradient id="sky${fair}${dusk ? "d" : ""}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${sky[0]}"/><stop offset="0.55" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs>
  <rect width="400" height="470" fill="url(#sky${fair}${dusk ? "d" : ""})"/>${stars}${bunting}
  <path d="M0 300 Q 100 272 200 296 T 400 292 L400 470 L0 470 Z" fill="#4a2c4f"/>
  <path d="M0 356 Q 120 336 240 354 T 400 350 L400 470 L0 470 Z" fill="#6b3a56"/>${cobble}${crowd}
  <rect x="0" y="452" width="400" height="18" fill="#3a2438"/>${fence}${flowers}`;
}

// side: "honest" | "forged". wheel = degrees. found = Set of anchor ids
// with their find order. blink flashes every unfound lie gold.
export function twinSVG(plate, side, wheel, found, blink = false, dusk = false) {
  const lieBy = new Map(plate.lies.map(l => [l.anchor.id, l]));
  let body = backdrop(plate.fair + (side === "forged" ? 0 : 0), dusk);
  for (const a of ANCHORS) {
    const lie = side === "forged" ? lieBy.get(a.id) : null;
    const frozen = !!lie;
    const phase = (a.x * 7 + a.y * 3) % 360;
    const bob = frozen ? 0 : Math.sin((wheel + phase) * Math.PI / 180) * 4;
    const sway = frozen ? 0 : Math.sin((wheel * 0.5 + phase) * Math.PI / 180) * 2.2;
    let c = a.c, piece = true, letter = a.letter;
    if (lie?.stamp === "colour") c = a.alt;
    if (lie?.stamp === "patch") piece = false;
    if (lie?.stamp === "letter") letter = a.letter === "Z" ? "A" : String.fromCharCode(a.letter.charCodeAt(0) + 1);
    body += `<g transform="translate(${a.x} ${a.y + bob}) rotate(${sway.toFixed(2)})">${drawKind(a, c, piece)}${badge(a, letter, a.s)}</g>`;
    if (blink && lie && !found.has(a.id))
      body += `<circle cx="${a.x}" cy="${a.y}" r="${a.s + 12}" fill="none" stroke="#ffd93b" stroke-width="5" stroke-dasharray="8 6"/>`;
  }
  let order = 0;
  for (const lie of plate.lies) {
    if (!found.has(lie.anchor.id)) continue;
    order++;
    const a = lie.anchor;
    body += `<g><circle cx="${a.x}" cy="${a.y}" r="${a.s + 3}" fill="none" stroke="#ff2e4d" stroke-width="5"/>
    <circle cx="${Math.min(382, a.x + a.s)}" cy="${Math.max(18, a.y - a.s)}" r="14" fill="#ff2e4d" stroke="#fff7e6" stroke-width="3"/>
    <text x="${Math.min(382, a.x + a.s)}" y="${Math.max(18, a.y - a.s) + 6}" text-anchor="middle" font-size="19" font-weight="900" fill="#fff" font-family="Georgia,serif">${order}</text></g>`;
  }
  return `<svg viewBox="0 0 400 470" preserveAspectRatio="none" aria-label="${esc(side)} fairground">${body}</svg>`;
}
export { INK };
