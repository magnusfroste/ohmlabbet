/* verify.cjs – räknar om Ohm-labbets uppgifter oberoende av app.js och
 * kontrollerar texter, svarsalternativ och att varje replik har en ljudfil.
 *   node verify.cjs   */
'use strict';

require('./public/data.js');
const O = globalThis.OHM;

let fel = 0;
function kolla(v, t) { if (!v) { fel++; console.log('FEL:', t); } }

const f1 = x => x.toFixed(1).replace('.', ',');
const f2 = x => x.toFixed(2).replace('.', ',');

kolla(O.UPPGIFTER.length === 15, 'antal uppgifter ' + O.UPPGIFTER.length + ' != 15');
const perNiva = { 1: [], 2: [], 3: [] };
O.UPPGIFTER.forEach(q => perNiva[q.niva].push(q));
[1, 2, 3].forEach(n => kolla(perNiva[n].length === 5, 'nivå ' + n + ' har ' + perNiva[n].length));

function ärSteg(x) {
  const steg = x / O.U_STEG;
  return Math.abs(steg - Math.round(steg)) < 1e-9;
}

O.UPPGIFTER.forEach((q, idx) => {
  const m = 'uppgift ' + (idx + 1) + ' (nivå ' + q.niva + ')';
  kolla(q.mal > 0 && q.mal < O.MAX_I, m + ': målström utanför skalan');
  kolla(typeof q.fraga === 'string' && q.fraga.length > 10, m + ': frågetext saknas');
  kolla(q.svar.includes(f2(q.mal)), m + ': svaret nämner inte målströmmen');
  kolla(q.fraga.includes(f2(q.mal)), m + ': frågan nämner inte målströmmen');

  if (q.typ === 'U') {
    const I = q.rattU / q.R;
    kolla(Math.abs(I - q.mal) < 1e-9, m + ': I = rattU/R stämmer inte');
    kolla(ärSteg(q.rattU), m + ': rätt spänning ' + q.rattU + ' är inte ett halvt steg');
    kolla(q.rattU >= O.U_MIN && q.rattU <= O.U_MAX, m + ': rätt spänning utanför 1–12 V');
    kolla(q.fraga.includes(q.R + ' ohm'), m + ': frågan nämner inte motståndet');
    const rättHint = q.rattU > q.start ? 'Öka spänningen.' : 'Minska spänningen.';
    kolla(q.hint === rättHint, m + ': ledtråden pekar fel (' + q.hint + ')');
  } else if (q.typ === 'R') {
    const R = q.U / q.mal;
    kolla(O.RESISTANSER.indexOf(R) >= 0, m + ': rätt motstånd ' + R + ' finns inte bland valen');
    kolla(Math.abs(q.U / R - q.mal) < 1e-9, m + ': U/R stämmer inte');
    kolla(q.fraga.includes(f1(q.U) + ' V'), m + ': frågan nämner inte spänningen');
    const rättHint = q.U / q.mal > q.start ? 'Välj ett större motstånd.' : 'Välj ett mindre motstånd.';
    kolla(q.hint === rättHint, m + ': ledtråden pekar fel (' + q.hint + ')');
  } else {
    const I = q.rattU / (q.R1 + q.R2);
    kolla(Math.abs(I - q.mal) < 1e-9, m + ': I = rattU/(R1+R2) stämmer inte');
    kolla(ärSteg(q.rattU), m + ': rätt spänning ' + q.rattU + ' är inte ett halvt steg');
    kolla(q.rattU >= O.U_MIN && q.rattU <= O.U_MAX, m + ': rätt spänning utanför 1–12 V');
    kolla(q.fraga.includes(q.R1 + ' ohm') && q.fraga.includes(q.R2 + ' ohm'), m + ': frågan nämner inte båda motstånden');
    const rättHint = q.rattU > q.start ? 'Öka spänningen.' : 'Minska spänningen.';
    kolla(q.hint === rättHint, m + ': ledtråden pekar fel (' + q.hint + ')');
  }
});

/* Startvärdet får inte vara det rätta direkt (då blir uppgiften gratis). */
O.UPPGIFTER.forEach((q, idx) => {
  const m = 'uppgift ' + (idx + 1);
  if (q.typ === 'R') kolla(Math.abs(q.start - q.rattR) > 1e-9, m + ': startmotståndet ÄR rätt svar');
  else kolla(Math.abs(q.start - q.rattU) > 1e-9, m + ': startspänningen ÄR rätt svar');
});

/* Seriemotstånden ska vara olika nog att eleven måste addera. */
perNiva[3].forEach((q, i) => kolla(q.R1 !== q.R2, 'nivå 3 uppgift ' + (i + 1) + ': motstånden är lika'));

/* Alla repliker ska ha en ljudfil. */
const linesPath = './public/ljud/lines.js';
let rost = {};
try { global.window = {}; require(linesPath); rost = global.window.__ROST || {}; }
catch (e) { }
const meningar = [];
O.UPPGIFTER.forEach(q => { meningar.push(q.fraga, q.svar, q.fel, q.hint); });
meningar.push.apply(meningar, O.FRASER);
const unika = Array.from(new Set(meningar));
let saknas = 0;
unika.forEach(s => { if (!rost[s]) { saknas++; console.log('SAKNAR LJUD:', s); } });
kolla(saknas === 0, saknas + ' meningar saknar ljudfil');
kolla(unika.length >= 20, 'för få unika meningar: ' + unika.length);

console.log('---');
console.log('meningar:', unika.length, '| ljudfiler i lines.js:', Object.keys(rost).length);
console.log(fel === 0 ? 'OK: 0 fel' : fel + ' fel');
process.exit(fel === 0 ? 0 : 1);
