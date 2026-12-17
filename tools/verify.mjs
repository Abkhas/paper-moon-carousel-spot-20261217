// Full audit of every plate the cover claims: 48 fairgrounds x 36
// wheel stops x 16 evenings = 27,648 plates, 14 lies each =
// 387,072 differences, 84 kinds (28 anchors x 3 stamps).
import { ANCHORS, PAINTERS, PLATES, DIFFERENCES, KINDS, auditPlates } from "../game/src/catalogue.js";

const a = auditPlates(1);
console.log(`plates ${a.plates} unique ${a.unique}`);
console.log(`culprit plurality ${a.plurality}/${a.checked} sampled plates`);
console.log(`nearest two lies on any plate: ${a.minGap}px apart`);
console.log(`differences ${DIFFERENCES} = ${PLATES} x 14; kinds ${KINDS} = ${ANCHORS.length} anchors x ${PAINTERS.length} stamps`);
const ok = a.unique === PLATES && a.plurality === a.checked && a.minGap >= 40
  && DIFFERENCES === 387072 && KINDS === 84;
console.log(ok ? "VERIFY PASS" : "VERIFY FAIL");
process.exit(ok ? 0 : 1);
