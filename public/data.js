/* data.js – Ohm-labbets uppgifter och röstmeningar.
 * Alla meningar som appen SÄGER byggs här, så att generate.py kan samla
 * exakt samma text till ljudfilerna (ljud/lines.js).
 * verify.cjs räknar om varje uppgift oberoende av app.js. */
(function () {
  'use strict';

  function f1(x) { return x.toFixed(1).replace('.', ','); }
  function f2(x) { return x.toFixed(2).replace('.', ','); }

  /* Motstånd eleven kan välja bland i nivå 2 (ohm). */
  var RESISTANSER = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60];

  /* Spänningen stegas 0,5 V i taget. */
  var U_MIN = 1.0, U_MAX = 12.0, U_STEG = 0.5;

  /* Rådata: nivå, typ, motstånd/spänning, målström.
   *  typ 'U'  – motståndet är givet, eleven ställer in spänningen.
   *  typ 'R'  – spänningen är given, eleven ställer in motståndet.
   *  typ 'S'  – två motstånd i serie, eleven ställer in spänningen. */
  var RÅ = [
    { niva: 1, typ: 'U', R: 10, start: 6.0, mal: 0.40 },
    { niva: 1, typ: 'U', R: 5, start: 6.0, mal: 0.60 },
    { niva: 1, typ: 'U', R: 20, start: 3.0, mal: 0.30 },
    { niva: 1, typ: 'U', R: 8, start: 8.0, mal: 0.50 },
    { niva: 1, typ: 'U', R: 25, start: 8.0, mal: 0.20 },

    { niva: 2, typ: 'R', U: 6.0, start: 10, mal: 0.50 },
    { niva: 2, typ: 'R', U: 4.5, start: 10, mal: 0.30 },
    { niva: 2, typ: 'R', U: 8.0, start: 20, mal: 0.80 },
    { niva: 2, typ: 'R', U: 3.0, start: 6, mal: 0.25 },
    { niva: 2, typ: 'R', U: 5.0, start: 10, mal: 0.20 },

    { niva: 3, typ: 'S', R1: 4, R2: 6, start: 3.0, mal: 0.60 },
    { niva: 3, typ: 'S', R1: 10, R2: 6, start: 3.0, mal: 0.25 },
    { niva: 3, typ: 'S', R1: 2, R2: 3, start: 2.0, mal: 1.00 },
    { niva: 3, typ: 'S', R1: 6, R2: 14, start: 4.0, mal: 0.40 },
    { niva: 3, typ: 'S', R1: 12, R2: 8, start: 4.0, mal: 0.45 }
  ];

  function bygg(q) {
    var o = { niva: q.niva, typ: q.typ, mal: q.mal, start: q.start };
    if (q.typ === 'U') {
      o.R = q.R;
      o.start = q.start;
      o.rattU = q.mal * q.R;
      o.fraga = 'Ställ in spänningen så att strömmen blir ' + f2(q.mal) + ' A. Motståndet är ' + q.R + ' ohm.';
      o.hint = o.rattU > q.start ? 'Öka spänningen.' : 'Minska spänningen.';
    } else if (q.typ === 'R') {
      o.U = q.U;
      o.rattR = q.U / q.mal;
      o.start = q.start;
      o.fraga = 'Ställ in motståndet så att strömmen blir ' + f2(q.mal) + ' A. Spänningen är ' + f1(q.U) + ' V.';
      o.hint = o.rattR > o.start ? 'Välj ett större motstånd.' : 'Välj ett mindre motstånd.';
    } else {
      o.R1 = q.R1; o.R2 = q.R2;
      o.start = q.start;
      o.rattU = q.mal * (q.R1 + q.R2);
      o.fraga = 'Två motstånd i serie: ' + q.R1 + ' ohm och ' + q.R2 + ' ohm. Ställ in spänningen så att strömmen blir ' + f2(q.mal) + ' A.';
      o.hint = o.rattU > q.start ? 'Öka spänningen.' : 'Minska spänningen.';
    }
    o.svar = 'Rätt! Strömmen blir ' + f2(q.mal) + ' A.';
    o.fel = 'Inte riktigt. Ändra ' + (q.typ === 'R' ? 'motståndet' : 'spänningen') + ' och titta på amperemätaren.';
    return o;
  }

  var UPPGIFTER = RÅ.map(bygg);

  globalThis.OHM = {
    UPPGIFTER: UPPGIFTER,
    RESISTANSER: RESISTANSER,
    U_MIN: U_MIN, U_MAX: U_MAX, U_STEG: U_STEG,
    MAX_I: 2.0,
    FRASER: [
      'Rätt!',
      'Inte riktigt. Ändra och titta på amperemätaren.',
      'Nivå 1 klar.',
      'Nivå 2 klar.',
      'Alla tre nivåerna är klara.'
    ],
    f1: f1, f2: f2
  };
})();
