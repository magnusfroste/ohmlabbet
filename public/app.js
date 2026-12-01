/* Ohm-labbet – app.js */
(function () {
  'use strict';

  var P = { papper: '#FBF7EF', papper2: '#F2EBDC', black: '#2E2A26', accent: '#1F6FB2',
    guld: '#F2B01E', gron: '#3E8E5A', rod: '#C4453C', kotte: '#A9693C', kotteMörk: '#7E4B27',
    trad: '#4A4744', kort: '#9AA3AB' };

  var O = globalThis.OHM;
  var PER_NIVA = 5;

  var S = {
    niva: 1, i: 0, lage: 'start', ljud: true,
    stjarnor: [0, 0, 0], u: 6, r: 10, ratt: null, korig: false, fel: 0,
    uTillg: true, rTillg: false,
    typ: 'U', q: { typ: 'U', R: 10, mal: 0.4, start: 6, R1: 4, R2: 6 }
  };

  var duk = document.getElementById('duk');
  var ctx = duk.getContext('2d');
  var fragText = document.getElementById('fragText');
  var svarText = document.getElementById('svarText');
  var uMinus = document.getElementById('uMinus'), uPlus = document.getElementById('uPlus'), uVal = document.getElementById('uVal');
  var rMinus = document.getElementById('rMinus'), rPlus = document.getElementById('rPlus'), rVal = document.getElementById('rVal');
  var kollaKnapp = document.getElementById('kolla');
  var nastaKnapp = document.getElementById('nasta');
  var hud = document.getElementById('hud');
  var spel = document.getElementById('spel');
  var startskarm = document.getElementById('startskarm');
  var ruta = document.getElementById('ruta'), rutaText = document.getElementById('rutaText');
  var rutaSiffra = document.getElementById('rutaSiffra'), rutaKnapp = document.getElementById('rutaKnapp');
  var prickar = document.getElementById('prickar'), stjarnText = document.getElementById('stjarnText');
  var nivaKnapp = document.getElementById('nivaKnapp'), ljudKnapp = document.getElementById('ljud');

  var reducerad = false;
  try { reducerad = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function spår(ev, data) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, data); } catch (e) {}
  }

  /* ---------------- ljud ---------------- */
  var ac = null;
  function blip(frekvens, längd, typ) {
    if (!S.ljud) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = typ || 'sine';
      o.frequency.value = frekvens;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.16, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + (längd || 0.18));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (längd || 0.18) + 0.02);
    } catch (e) {}
  }
  function tala(text) {
    if (!S.ljud || !text) return;
    try { window.__rost && window.__rost(text); } catch (e) {}
  }

  /* ---------------- Kotten (SVG) ---------------- */
  function kottenSVG(mood) {
    var ögaV, ögaH, mun, armar;
    if (mood === 'glad') {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53.5" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="68.5" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M54 63 q8 9 16 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M32 88 q-12 -8 -14 -18" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M88 88 q12 -8 14 -18" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'orolig') {
      ögaV = '<circle cx="52" cy="53" r="7" fill="#fff"/><circle cx="54" cy="54" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="53" r="7" fill="#fff"/><circle cx="68" cy="54" r="3.4" fill="#2E2A26"/>';
      mun = '<ellipse cx="61" cy="66" rx="4.5" ry="5" fill="#2E2A26" opacity=".8"/>';
      armar = '<path d="M34 92 q-10 4 -12 12" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 4 12 12" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'firar') {
      ögaV = '<path d="M45 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      ögaH = '<path d="M63 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      mun = '<path d="M52 62 q9 12 18 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M30 82 q-14 -14 -10 -26" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M90 82 q14 -14 10 -26" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'tanker') {
      ögaV = '<circle cx="52" cy="52" r="7" fill="#fff"/><circle cx="55" cy="50" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7" fill="#fff"/><circle cx="73" cy="50" r="3.4" fill="#2E2A26"/>';
      mun = '<path d="M55 65 h11" stroke="#2E2A26" stroke-width="3" stroke-linecap="round"/>';
      armar = '<path d="M34 92 q-8 6 -6 14" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 -2 12 -10" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="69" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M55 64 q6 6 12 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M33 92 q-9 4 -10 11" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M87 92 q9 4 10 11" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="104" rx="31" ry="33" fill="' + P.kotte + '"/>' +
      '<path d="M33 96 q27 12 54 0 M31 108 q29 13 58 0 M35 120 q25 11 50 0" stroke="' + P.kotteMörk + '" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>' +
      armar +
      '<circle cx="60" cy="52" r="26" fill="' + P.kotte + '"/>' +
      '<path d="M40 34 q20 -12 40 0" stroke="' + P.kotteMörk + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>' +
      ögaV + ögaH + mun +
      '<path d="M52 78 q8 6 16 0" stroke="' + P.kotteMörk + '" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '</svg>';
  }
  document.getElementById('startkotte').innerHTML = kottenSVG('glad');
  document.getElementById('rutaKotte').innerHTML = kottenSVG('firar');

  /* ---------------- ritteknik ---------------- */
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x + w, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  var mått = { w: 0, h: 0, L: 0, R: 0, T: 0, B: 0, cx: 0 };
  var fas = 0, sista = 0;

  function storlek() {
    var box = document.getElementById('scen').getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(240, Math.round(box.width));
    var h = Math.max(120, Math.round(box.height));
    duk.width = Math.round(w * dpr);
    duk.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mått.w = w; mått.h = h;
    var mx = Math.max(34, w * 0.12), my = Math.max(30, h * 0.16);
    mått.L = mx; mått.R = w - mx; mått.T = my; mått.B = h - my;
    if (mått.B - mått.T < 70) { mått.T = h * 0.12; mått.B = h * 0.88; }
    mått.cx = (mått.L + mått.R) / 2;
    rita();
  }

  function ström() {
    if (S.typ === 'S') return S.u / (S.q.R1 + S.q.R2);
    if (S.typ === 'R') return S.u / S.r;
    return S.u / S.q.R;
  }
  function totalR() {
    if (S.typ === 'S') return S.q.R1 + S.q.R2;
    if (S.typ === 'R') return S.r;
    return S.q.R;
  }

  function text(c, s, x, y, färg, storlekText, align, fet) {
    c.fillStyle = färg; c.textAlign = align || 'center';
    c.font = (fet ? 'bold ' : '') + storlekText + 'px "Segoe UI", system-ui, sans-serif';
    c.fillText(s, x, y);
  }

  function rita() {
    if (!mått.w) return;
    var c = ctx, w = mått.w, h = mått.h, L = mått.L, R = mått.R, T = mått.T, B = mått.B;
    c.clearRect(0, 0, w, h);
    c.fillStyle = P.papper2; c.fillRect(0, 0, w, h);

    /* ledningen runt hela kretsen */
    c.strokeStyle = P.trad; c.lineWidth = 3; c.lineJoin = 'round';
    c.beginPath();
    c.rect(L, T, R - L, B - T);
    c.stroke();

    var cxA = L + 0.30 * (R - L);   /* amperemätare, nederkant vänster */
    var cxB = L + 0.72 * (R - L);   /* batteri, nederkant höger */
    var cxL = L + 0.30 * (R - L);   /* lampa, överkant vänster */
    var cxR = L + 0.70 * (R - L);   /* motstånd, överkant höger */

    /* --- batteri (nederkant) --- */
    c.fillStyle = P.papper2; rr(c, cxB - 26, B - 17, 52, 34, 8); c.fill();
    c.strokeStyle = P.black; c.lineWidth = 3;
    c.beginPath(); c.moveTo(cxB - 9, B - 15); c.lineTo(cxB - 9, B + 15); c.stroke();  /* lång = plus */
    c.beginPath(); c.moveTo(cxB + 9, B - 8); c.lineTo(cxB + 9, B + 8); c.stroke();    /* kort = minus */
    text(c, O.f1(S.u) + ' V', cxB, B + 34, P.black, 16, 'center', true);
    text(c, 'spänning', cxB, B + 50, '#6E675C', 11);

    /* --- lampa (överkant) --- */
    var I = ström(), Pw = S.u * I;
    var gl = Math.max(0, Math.min(1, Pw / 3.5));
    var rl = Math.max(13, Math.min(24, (R - L) * 0.05));
    if (gl > 0.02) {
      var grd = c.createRadialGradient(cxL, T, rl * 0.4, cxL, T, rl * 3.1);
      grd.addColorStop(0, 'rgba(242,176,30,' + (0.55 * gl).toFixed(3) + ')');
      grd.addColorStop(1, 'rgba(242,176,30,0)');
      c.fillStyle = grd; c.beginPath(); c.arc(cxL, T, rl * 3.1, 0, 7); c.fill();
    }
    c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.arc(cxL, T, rl, 0, 7); c.fill();
    c.fillStyle = 'rgba(242,176,30,' + (0.15 + 0.85 * gl).toFixed(3) + ')';
    c.beginPath(); c.arc(cxL, T, rl * 0.62, 0, 7); c.fill();
    c.strokeStyle = P.black; c.lineWidth = 3; c.beginPath(); c.arc(cxL, T, rl, 0, 7); c.stroke();
    /* glödtråd */
    c.strokeStyle = gl > 0.2 ? '#E08A00' : '#B9B3A6'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(cxL - rl * 0.45, T + rl * 0.35);
    c.lineTo(cxL, T - rl * 0.35); c.lineTo(cxL + rl * 0.45, T + rl * 0.35); c.stroke();
    text(c, 'lampa', cxL, T - rl - 8, '#6E675C', 11);

    /* --- motstånd (överkant) --- */
    var rw = Math.max(34, Math.min(60, (R - L) * 0.11)), rh = 22;
    if (S.typ === 'S') {
      var cx1 = L + 0.60 * (R - L), cx2 = L + 0.84 * (R - L);
      [cx1, cx2].forEach(function (x, k) {
        c.fillStyle = '#fff'; rr(c, x - rw / 2, T - rh / 2, rw, rh, 5); c.fill();
        c.strokeStyle = P.black; c.lineWidth = 3; rr(c, x - rw / 2, T - rh / 2, rw, rh, 5); c.stroke();
        text(c, (k ? S.q.R2 : S.q.R1) + ' Ω', x, T - rh - 8, P.black, 15, 'center', true);
      });
      text(c, 'två motstånd i serie', (cx1 + cx2) / 2, T - rh - 26, '#6E675C', 11);
    } else {
      c.fillStyle = '#fff'; rr(c, cxR - rw / 2, T - rh / 2, rw, rh, 5); c.fill();
      c.strokeStyle = P.black; c.lineWidth = 3; rr(c, cxR - rw / 2, T - rh / 2, rw, rh, 5); c.stroke();
      text(c, (S.typ === 'R' ? S.r : S.q.R) + ' Ω', cxR, T - rh - 10, P.black, 16, 'center', true);
      text(c, 'motstånd', cxR, T - rh - 28, '#6E675C', 11);
    }

    /* --- amperemätare (nederkant) --- */
    var ra = Math.max(16, Math.min(28, (R - L) * 0.06));
    c.fillStyle = '#fff'; c.beginPath(); c.arc(cxA, B, ra, 0, 7); c.fill();
    c.strokeStyle = P.black; c.lineWidth = 3; c.beginPath(); c.arc(cxA, B, ra, 0, 7); c.stroke();
    /* nål */
    var mi = Math.max(0, Math.min(1, I / O.MAX_I));
    var vinkel = (mi * 1.5 - 0.75) * Math.PI;   /* -135° .. +135° */
    var pvx = cxA, pvy = B + ra * 0.45;
    var nal = ra * 1.25;
    c.strokeStyle = mi > 0.96 ? P.rod : P.accent; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(pvx, pvy);
    c.lineTo(pvx + Math.sin(vinkel) * nal, pvy - Math.cos(vinkel) * nal); c.stroke();
    c.fillStyle = P.black; c.beginPath(); c.arc(pvx, pvy, 3.4, 0, 7); c.fill();
    /* målmarkering (guld) */
    var mv = (Math.min(1, S.q.mal / O.MAX_I) * 1.5 - 0.75) * Math.PI;
    c.strokeStyle = P.guld; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(pvx + Math.sin(mv) * nal, pvy - Math.cos(mv) * nal);
    c.lineTo(pvx + Math.sin(mv) * (nal + 8), pvy - Math.cos(mv) * (nal + 8)); c.stroke();
    text(c, O.f2(I) + ' A', cxA, B + ra + 20, P.black, 17, 'center', true);
    text(c, 'ström', cxA, B + ra + 36, '#6E675C', 11);

    /* --- elektroner längs ledningen --- */
    if (!reducerad) {
      var per = 2 * ((R - L) + (B - T));
      var n = 14, avst = per / n;
      c.fillStyle = P.accent;
      for (var k = 0; k < n; k++) {
        var d = (fas + k * avst) % per;
        var pt = punkt(d, L, R, T, B);
        c.beginPath(); c.arc(pt.x, pt.y, 3.4, 0, 7); c.fill();
      }
    }
  }

  function punkt(d, L, R, T, B) {
    var w = R - L, h = B - T;
    if (d < w) return { x: L + d, y: T };
    d -= w;
    if (d < h) return { x: R, y: T + d };
    d -= h;
    if (d < w) return { x: R - d, y: B };
    d -= w;
    return { x: L, y: B - d };
  }

  function slinga(t) {
    var dt = sista ? (t - sista) / 1000 : 0;
    sista = t;
    if (dt > 0.5) dt = 0.5;
    fas = (fas + dt * (60 + ström() * 420)) % 1e6;
    rita();
    requestAnimationFrame(slinga);
  }
  function väktare() {           /* om fliken somnat: rita ändå, men stilla */
    if (document.hidden) return;
    var nu = performance.now();
    if (nu - sista > 320) { sista = nu; fas = (fas + 12) % 1e6; rita(); }
  }

  /* ---------------- kontroller ---------------- */
  function uppdateraKontroller() {
    S.typ = S.q ? S.q.typ : 'U';
    uVal.textContent = O.f1(S.u) + ' V';
    if (S.q && S.q.typ === 'S') rVal.textContent = S.q.R1 + ' + ' + S.q.R2 + ' Ω';
    else if (S.typ === 'R') rVal.textContent = S.r + ' Ω';
    else rVal.textContent = (S.q ? S.q.R : S.r) + ' Ω';
    uMinus.disabled = !S.uTillg || S.korig;
    uPlus.disabled = !S.uTillg || S.korig;
    rMinus.disabled = !S.rTillg || S.korig;
    rPlus.disabled = !S.rTillg || S.korig;
  }

  function stegU(riktning) {
    if (!S.uTillg || S.korig) return;
    var ny = Math.round((S.u + riktning * O.U_STEG) / O.U_STEG) * O.U_STEG;
    ny = Math.max(O.U_MIN, Math.min(O.U_MAX, ny));
    if (ny === S.u) return;
    S.u = ny; blip(riktning > 0 ? 620 : 500, 0.07, 'triangle');
    uppdateraKontroller(); rita();
  }
  function stegR(riktning) {
    if (!S.rTillg || S.korig) return;
    var idx = O.RESISTANSER.indexOf(S.r);
    if (idx < 0) idx = 0;
    var ny = idx + riktning;
    if (ny < 0 || ny >= O.RESISTANSER.length) return;
    S.r = O.RESISTANSER[ny]; blip(riktning > 0 ? 440 : 560, 0.07, 'triangle');
    uppdateraKontroller(); rita();
  }

  function kolla() {
    if (S.korig) return;
    var I = ström();
    if (Math.abs(I - S.q.mal) < 0.005) {
      S.korig = true; S.stjarnor[S.niva - 1]++;
      stjarnText.textContent = S.stjarnor[S.niva - 1];
      ritarPrickar();
      svarText.textContent = S.q.svar;
      tala(S.q.svar); blip(880, 0.13); setTimeout(function () { blip(1180, 0.16); }, 110);
      nastaKnapp.hidden = false;
      uppdateraKontroller();
    } else {
      S.fel++;
      blip(190, 0.18, 'sawtooth');
      if (S.fel >= 2) {
        svarText.textContent = S.q.hint;
        tala(S.q.hint); spår('hint');
        if (S.uTillg) { uMinus.classList.add('puls'); uPlus.classList.add('puls'); }
        else { rMinus.classList.add('puls'); rPlus.classList.add('puls'); }
      } else {
        svarText.textContent = S.q.fel;
        tala(S.q.fel);
      }
    }
  }

  function ritarPrickar() {
    prickar.innerHTML = '';
    for (var k = 0; k < PER_NIVA; k++) {
      var i = document.createElement('i');
      if (k < S.stjarnor[S.niva - 1]) i.className = 'klar';
      prickar.appendChild(i);
    }
  }

  function rensaPuls() {
    [uMinus, uPlus, rMinus, rPlus].forEach(function (b) { b.classList.remove('puls'); });
  }

  function visaUppgift() {
    S.q = uppgifter[S.i];
    S.fel = 0; S.korig = false;
    rensaPuls();
    nastaKnapp.hidden = true;
    S.typ = S.q.typ;
    if (S.typ === 'R') { S.u = S.q.U; S.uTillg = false; S.rTillg = true; S.r = S.q.start; }
    else { S.u = S.q.start; S.uTillg = true; S.rTillg = false; if (S.typ === 'U') S.r = S.q.R; }
    fragText.textContent = S.q.fraga;
    svarText.textContent = '';
    nivaKnapp.textContent = 'Nivå ' + S.niva;
    uppdateraKontroller();
    ritarPrickar();
    rita();
    tala(S.q.fraga);
  }

  var uppgifter = [];

  function startaNivå(n) {
    S.niva = n; S.i = 0;
    uppgifter = O.UPPGIFTER.filter(function (q) { return q.niva === n; });
    S.stjarnor[n - 1] = 0;
    S.lage = 'spel';
    startskarm.hidden = true; hud.hidden = false; spel.hidden = false; ruta.hidden = true;
    stjarnText.textContent = '0';
    storlek();
    visaUppgift();
    spår('level', n); spår('round_start');
    blip(700, 0.12);
  }

  function nästa() {
    S.i++;
    if (S.i >= uppgifter.length) {
      nivåKlar();
    } else {
      visaUppgift();
    }
  }

  function nivåKlar() {
    S.lage = 'ruta';
    ruta.hidden = false;
    var st = S.stjarnor[S.niva - 1];
    var procent = Math.round(100 * st / uppgifter.length);
    spår('round_done', procent);
    if (S.niva < 3) {
      rutaText.textContent = 'Nivå ' + S.niva + ' klar.';
      rutaSiffra.textContent = st + ' av ' + uppgifter.length + ' stjärnor';
      rutaKnapp.setAttribute('aria-label', 'Nästa nivå');
      tala('Nivå ' + S.niva + ' klar.');
    } else {
      var summa = S.stjarnor[0] + S.stjarnor[1] + S.stjarnor[2];
      rutaText.textContent = 'Alla tre nivåerna är klara.';
      rutaSiffra.textContent = summa + ' av 15 stjärnor';
      rutaKnapp.setAttribute('aria-label', 'Spela igen');
      tala('Alla tre nivåerna är klara.');
    }
    blip(760, 0.13); setTimeout(function () { blip(1020, 0.16); }, 120);
  }

  function rutaKnappKlick() {
    if (S.niva < 3) { startaNivå(S.niva + 1); }
    else { S.stjarnor = [0, 0, 0]; startaNivå(1); }
  }

  /* ---------------- händelser ---------------- */
  uMinus.addEventListener('click', function () { stegU(-1); });
  uPlus.addEventListener('click', function () { stegU(1); });
  rMinus.addEventListener('click', function () { stegR(-1); });
  rPlus.addEventListener('click', function () { stegR(1); });
  kollaKnapp.addEventListener('click', kolla);
  nastaKnapp.addEventListener('click', nästa);
  rutaKnapp.addEventListener('click', rutaKnappKlick);
  nivaKnapp.addEventListener('click', function () {
    var n = S.niva % 3 + 1; startaNivå(n);
  });
  ljudKnapp.addEventListener('click', function () {
    S.ljud = !S.ljud;
    ljudKnapp.textContent = S.ljud ? '🔊' : '🔇';
    ljudKnapp.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    ljudKnapp.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { try { window.__rostStopp && window.__rostStopp(); } catch (e) {} spår('sound_off'); }
  });
  document.getElementById('spela').addEventListener('click', function () {
    blip(700, 0.12);
    startaNivå(1);
  });
  window.addEventListener('resize', function () { storlek(); });
  document.addEventListener('visibilitychange', function () { sista = 0; });

  /* första ritningen innan spelet startar (bakom startskärmen) */
  storlek();
  requestAnimationFrame(slinga);
  setInterval(väktare, 100);

  /* testkrok */
  window.__ohm = { S: S, startaNivå: startaNivå, stegU: stegU, stegR: stegR, kolla: kolla, ström: ström };
})();
