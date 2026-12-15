// Procedural picture painting: every scene is drawn twice from the same code,
// with `side` (0 = left, 1 = right) flipping exactly the listed differences.
// Deterministic: texture comes from a seeded generator, never Math.random.
import { PANEL_W as W, PANEL_H as H } from './scenes.js';

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); }
function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fillStyle = fill; c.fill(); }
function line(c, x1, y1, x2, y2, col, w = 2) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
function text(c, s, x, y, size, col, align = 'center', weight = 800) {
  c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y);
}
function grad(c, y0, y1, stops) { const g = c.createLinearGradient(0, y0, 0, y1); for (const [o, col] of stops) g.addColorStop(o, col); return g; }
function glow(c, x, y, r, col) { const g = c.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }

function person(c, x, y, s, shirt, skin, hat) {
  ell(c, x, y + 34 * s, 17 * s, 5 * s, 'rgba(0,0,0,.35)');
  rr(c, x - 11 * s, y - 6 * s, 22 * s, 34 * s, 8 * s); c.fillStyle = shirt; c.fill();
  circ(c, x, y - 18 * s, 10 * s, skin);
  if (hat) { ell(c, x, y - 25 * s, 16 * s, 5 * s, hat); rr(c, x - 9 * s, y - 34 * s, 18 * s, 10 * s, 4 * s); c.fillStyle = hat; c.fill(); }
  line(c, x - 11 * s, y + 2 * s, x - 19 * s, y + 20 * s, shirt, 6 * s);
  line(c, x + 11 * s, y + 2 * s, x + 19 * s, y + 20 * s, shirt, 6 * s);
  line(c, x - 5 * s, y + 28 * s, x - 7 * s, y + 44 * s, '#2b2340', 7 * s);
  line(c, x + 5 * s, y + 28 * s, x + 8 * s, y + 44 * s, '#2b2340', 7 * s);
}
function lantern(c, x, y, col, s = 1) {
  glow(c, x, y, 34 * s, 'rgba(255,190,90,.35)');
  line(c, x, y - 26 * s, x, y - 13 * s, '#3a2b18', 2);
  ell(c, x, y, 15 * s, 18 * s, col);
  c.strokeStyle = 'rgba(90,40,10,.55)'; c.lineWidth = 1.4;
  for (const dx of [-9, -4.5, 0, 4.5, 9]) { c.beginPath(); c.ellipse(x, y, Math.abs(dx) * s + 2, 18 * s, 0, 0, 7); c.stroke(); }
  rr(c, x - 7 * s, y - 21 * s, 14 * s, 5 * s, 2); c.fillStyle = '#8a5a20'; c.fill();
  line(c, x, y + 18 * s, x, y + 28 * s, '#e8b64c', 3);
}
function cat(c, x, y, col = '#f2a541') {
  ell(c, x, y, 24, 13, col); circ(c, x + 20, y - 9, 11, col);
  for (const dx of [13, 27]) { c.beginPath(); c.moveTo(x + dx - 5, y - 16); c.lineTo(x + dx, y - 26); c.lineTo(x + dx + 5, y - 15); c.closePath(); c.fillStyle = col; c.fill(); }
  c.beginPath(); c.arc(x - 24, y - 4, 13, 2.6, 5.6); c.strokeStyle = col; c.lineWidth = 6; c.stroke();
  circ(c, x + 24, y - 10, 2, '#26202e'); line(c, x + 28, y - 5, x + 36, y - 7, '#fff', 1.2); line(c, x + 28, y - 3, x + 36, y - 1, '#fff', 1.2);
  for (const dx of [-12, -2, 8]) line(c, x + dx, y - 11, x + dx + 3, y - 2, 'rgba(140,70,10,.7)', 3);
}
function crate(c, x, y, fruit) {
  rr(c, x - 34, y - 12, 68, 34, 4); c.fillStyle = '#9a6836'; c.fill();
  for (const dy of [-2, 9]) line(c, x - 34, y + dy, x + 34, y + dy, '#71481f', 3);
  const R = rng(x * 7 + y);
  for (let i = 0; i < 9; i++) circ(c, x - 24 + (i % 5) * 12 + R() * 4, y - 14 - Math.floor(i / 5) * 10, 7.5, fruit[i % fruit.length]);
}
function awning(c, x, y, w, colA, colB) {
  for (let i = 0; i < 8; i++) { c.beginPath(); const sx = x + (w / 8) * i; c.moveTo(sx, y); c.lineTo(sx + w / 8, y); c.lineTo(sx + w / 8 + 7, y + 30); c.lineTo(sx - 7, y + 30); c.closePath(); c.fillStyle = i % 2 ? colA : colB; c.fill(); }
  for (let i = 0; i < 8; i++) circ(c, x + (w / 8) * i + w / 16, y + 31, w / 16, i % 2 ? colA : colB);
}
function bunting(c, x0, y0, x1, y1, sag, cols) {
  const R = rng(41); c.beginPath(); c.moveTo(x0, y0);
  c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); c.strokeStyle = 'rgba(20,14,30,.8)'; c.lineWidth = 2; c.stroke();
  for (let i = 1; i < 14; i++) {
    const t = i / 14, mx = (x0 + x1) / 2, my = Math.max(y0, y1) + sag;
    const px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1;
    const py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1;
    c.beginPath(); c.moveTo(px - 9, py); c.lineTo(px + 9, py); c.lineTo(px, py + 18); c.closePath();
    c.fillStyle = cols[Math.floor(R() * cols.length)]; c.fill();
  }
}
function stringLights(c, y, sag, seed) {
  const R = rng(seed);
  for (const [x0, x1] of [[-10, 300], [296, 606]]) {
    c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + sag, x1, y);
    c.strokeStyle = 'rgba(15,10,25,.85)'; c.lineWidth = 2; c.stroke();
    for (let i = 1; i < 12; i++) {
      const t = i / 12, px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
      const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag) + t * t * y;
      const col = ['#ffd166', '#ff8fa3', '#7bf1a8', '#6ecbff'][Math.floor(R() * 4)];
      glow(c, px, py + 7, 17, 'rgba(255,210,110,.4)'); circ(c, px, py + 7, 4.5, col);
    }
  }
}

// ---- Scene 1: Pasar Malam (night market) ----
function pasar(c, side) {
  c.fillStyle = grad(c, 0, H, [[0, '#1b1440'], [0.45, '#3b2160'], [0.72, '#6d2b5e'], [1, '#2a1836']]); c.fillRect(0, 0, W, H);
  const R = rng(7);
  for (let i = 0; i < 90; i++) circ(c, R() * W, R() * 170, R() * 1.7 + 0.5, `rgba(255,244,200,${0.35 + R() * 0.6})`);
  // Ferris wheel silhouette, far left
  c.strokeStyle = 'rgba(24,16,48,.9)'; c.lineWidth = 5;
  c.beginPath(); c.arc(64, 128, 74, 0, 7); c.stroke();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(c, 64, 128, 64 + 74 * Math.cos(a), 128 + 74 * Math.sin(a), 'rgba(24,16,48,.9)', 3); circ(c, 64 + 74 * Math.cos(a), 128 + 74 * Math.sin(a), 8, ['#ff8fa3', '#ffd166', '#6ecbff', '#7bf1a8'][i % 4]); }
  line(c, 64, 128, 30, 250, 'rgba(24,16,48,.9)', 6); line(c, 64, 128, 100, 250, 'rgba(24,16,48,.9)', 6);
  // Moon: full on the left, crescent on the right (difference 1)
  glow(c, 532, 54, 58, 'rgba(255,240,190,.45)'); circ(c, 532, 54, 27, '#f7e8b0');
  circ(c, 522, 46, 5, '#e3d091'); circ(c, 542, 64, 4, '#e3d091');
  if (side === 1) circ(c, 546, 44, 23, '#241a4e');
  // Distant rooftops + mosque dome
  c.fillStyle = '#241640';
  c.fillRect(120, 196, 90, 70); c.fillRect(430, 188, 110, 78); c.fillRect(210, 208, 70, 58);
  c.beginPath(); c.arc(475, 190, 34, Math.PI, 0); c.fill();
  c.fillRect(472, 132, 6, 30); circ(c, 475, 128, 6, '#ffd166');
  for (let i = 0; i < 26; i++) c.fillStyle = R() > 0.4 ? 'rgba(255,205,110,.9)' : 'rgba(120,90,160,.7)', c.fillRect(126 + R() * 400, 200 + R() * 52, 7, 9);
  stringLights(c, 66, 44, 11); stringLights(c, 132, 38, 23);
  bunting(c, 0, 176, 596, 168, 30, ['#ff5964', '#ffd166', '#35d0ba', '#ff8fa3', '#6ecbff']);
  // Lantern row (difference 2: second lantern red -> teal)
  const lcols = ['#ff5964', side ? '#17bebb' : '#ff5964', '#ffb703', '#ff8fa3', '#fb8500'];
  [96, 196, 298, 398, 492].forEach((x, i) => lantern(c, x, 112, lcols[i], 1.05));
  // Banner
  rr(c, 178, 182, 240, 40, 8); c.fillStyle = '#7c1d3f'; c.fill(); c.strokeStyle = '#ffd166'; c.lineWidth = 3; c.stroke();
  text(c, '★ PASAR MALAM ★', 298, 203, 27, '#ffe9a8');
  // Ground
  c.fillStyle = grad(c, 330, H, [[0, '#4a2b4d'], [1, '#241430']]); c.fillRect(0, 330, W, H - 330);
  for (let i = 0; i < 60; i++) ell(c, R() * W, 340 + R() * 80, 14 + R() * 22, 3.5, 'rgba(255,190,120,.10)');
  // Three stalls
  const stalls = [
    { x: 18, w: 172, sign: 'SATE MADURA', a: side ? '#2a9d8f' : '#d90429', b: '#fff3e2' }, // diff 3 awning
    { x: 212, w: 176, sign: 'KOPI & GORENGAN', a: '#fb8500', b: '#fff3e2' },
    { x: 410, w: 168, sign: 'ES CAMPUR', a: '#4361ee', b: '#fff3e2' },
  ];
  for (const st of stalls) {
    rr(c, st.x, 282, st.w, 96, 6); c.fillStyle = '#5d3a22'; c.fill();
    rr(c, st.x + 6, 288, st.w - 12, 52, 4); c.fillStyle = '#ffe3b3'; c.fill();
    glow(c, st.x + st.w / 2, 314, 78, 'rgba(255,190,90,.28)');
    awning(c, st.x - 4, 238, st.w + 8, st.a, st.b);
    rr(c, st.x + 12, 344, st.w - 24, 26, 5); c.fillStyle = '#3d2415'; c.fill();
    text(c, st.sign, st.x + st.w / 2, 357, st.sign.length > 11 ? 16 : 19, '#ffd166');
    for (const px of [st.x + 8, st.x + st.w - 8]) line(c, px, 262, px, 382, '#3a2413', 6);
  }
  // Stall goods: skewers, jars, cups, fruit piles
  for (let i = 0; i < 7; i++) { line(c, 44 + i * 18, 336, 52 + i * 18, 300, '#c98d4b', 3); for (let j = 0; j < 3; j++) circ(c, 50 + i * 18 - j * 2, 306 + j * 10, 6, ['#b5521f', '#8f3d14', '#d97742'][j]); }
  for (let i = 0; i < 6; i++) { rr(c, 232 + i * 24, 306, 17, 30, 4); c.fillStyle = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#ff8fa3', '#ffb703'][i]; c.fill(); }
  for (let i = 0; i < 5; i++) { ell(c, 440 + i * 26, 330, 11, 7, '#e8f6ff'); ell(c, 440 + i * 26, 326, 10, 6, ['#ff8fa3', '#7bf1a8', '#ffd166', '#6ecbff', '#ff5964'][i]); }
  // Grill smoke over the sate stall
  c.strokeStyle = 'rgba(240,235,255,.5)'; c.lineWidth = 4;
  for (const dx of [60, 92, 124]) { c.beginPath(); c.moveTo(dx, 292); c.bezierCurveTo(dx - 10, 272, dx + 12, 258, dx, 238); c.stroke(); }
  // Cat on the middle counter: present left, gone right (difference 4)
  if (side === 0) cat(c, 342, 332);
  else { ell(c, 342, 340, 26, 6, 'rgba(0,0,0,.18)'); rr(c, 318, 322, 48, 16, 4); c.fillStyle = '#8a5a34'; c.fill(); }
  // Balloons at the right stall (difference 5: top balloon)
  const balloons = [[516, 232, side ? '#35d0ba' : '#ff5964'], [488, 252, '#ffd166'], [542, 254, '#6ecbff'], [514, 268, '#ff8fa3']];
  for (const [x, y, col] of balloons) { ell(c, x, y, 19, 24, col); ell(c, x - 6, y - 8, 6, 9, 'rgba(255,255,255,.55)'); line(c, x, y + 24, 512, 340, 'rgba(255,255,255,.65)', 1.4); }
  // Crowd (difference 6: hat colour of the front figure)
  person(c, 70, 388, 0.95, '#35d0ba', '#c68642', '#ffd166');
  person(c, 150, 398, 0.85, '#ff8fa3', '#8d5524', null);
  person(c, 216, 382, 1.05, '#4361ee', '#e0ac69', side ? '#ff5964' : '#ffd166');
  person(c, 300, 402, 0.8, '#ffb703', '#c68642', '#7c1d3f');
  person(c, 404, 390, 0.95, '#06d6a0', '#8d5524', null);
  person(c, 556, 396, 0.9, '#9b5de5', '#e0ac69', '#fff3e2');
  // Fruit crate (difference 7: oranges -> green apples) + plain crates
  crate(c, 452, 398, side ? ['#8ac926', '#a7c957', '#6a994e'] : ['#fb8500', '#ffb703', '#f77f00']);
  crate(c, 118, 410, ['#ef476f', '#ff8fa3', '#d90429']);
  crate(c, 540, 414, ['#ffd166', '#ffe29a', '#ffb703']);
}

// ---- Scene 2: Warung Kopi Pagi (morning coffee stall) ----
function warung(c, side) {
  c.fillStyle = grad(c, 0, H, [[0, '#f7d9a8'], [0.6, '#f2b879'], [1, '#c97b4a']]); c.fillRect(0, 0, W, H);
  const R = rng(19);
  for (let i = 0; i < 40; i++) ell(c, R() * W, R() * H, 30 + R() * 40, 8, 'rgba(255,240,210,.12)');
  // Plank wall
  c.strokeStyle = 'rgba(140,85,40,.35)'; c.lineWidth = 2;
  for (let y = 36; y < 330; y += 36) line(c, 0, y, W, y, 'rgba(140,85,40,.30)', 2);
  // Window with morning hills (difference 4: bird)
  rr(c, 36, 168, 118, 128, 8); c.fillStyle = '#8a5a34'; c.fill();
  rr(c, 44, 176, 102, 112, 5); c.fillStyle = grad(c, 176, 288, [[0, '#bfe8ff'], [0.6, '#ffe9b8'], [1, '#9ed08a']]); c.fill();
  circ(c, 76, 204, 16, '#ffd166'); glow(c, 76, 204, 40, 'rgba(255,210,110,.5)');
  c.beginPath(); c.moveTo(44, 288); c.quadraticCurveTo(84, 238, 118, 266); c.quadraticCurveTo(136, 250, 146, 262); c.lineTo(146, 288); c.closePath(); c.fillStyle = '#6fae5e'; c.fill();
  line(c, 95, 176, 95, 288, '#8a5a34', 6); line(c, 44, 232, 146, 232, '#8a5a34', 6);
  if (side === 0) { ell(c, 92, 238, 13, 9, '#4361ee'); circ(c, 104, 231, 7, '#4361ee'); c.beginPath(); c.moveTo(110, 231); c.lineTo(119, 234); c.lineTo(110, 237); c.closePath(); c.fillStyle = '#ffb703'; c.fill(); ell(c, 90, 236, 8, 5, '#6ecbff'); }
  // Menu board (difference 2: last line / price)
  rr(c, 74, 34, 152, 140, 8); c.fillStyle = '#2f3e33'; c.fill(); c.strokeStyle = '#8a5a34'; c.lineWidth = 6; c.stroke();
  text(c, 'MENU PAGI', 150, 58, 23, '#ffe9a8');
  const menu = ['Kopi Tubruk  8', 'Teh Manis    5', 'Nasi Uduk   12', side ? 'Soto Ayam   15' : 'Bubur Ayam  10'];
  menu.forEach((m, i) => text(c, m, 150, 92 + i * 22, 16, i === 3 && side ? '#ffdf8e' : '#eaf6ec', 'center', 600));
  // Hanging lamps (difference 3: middle lamp lit -> dark)
  for (const [x, lit] of [[318, !side], [420, true]]) {
    line(c, x, 0, x, 118, '#5d3a22', 3);
    if (lit) glow(c, x, 150, 62, 'rgba(255,200,100,.55)');
    c.beginPath(); c.moveTo(x - 30, 152); c.lineTo(x + 30, 152); c.lineTo(x + 13, 116); c.lineTo(x - 13, 116); c.closePath();
    c.fillStyle = lit ? '#d90429' : '#6b6f7a'; c.fill();
    circ(c, x, 156, 10, lit ? '#ffe9a8' : '#9aa0ad');
  }
  // Wall clock (difference 1: hands move)
  circ(c, 512, 78, 34, '#fff8ea'); c.beginPath(); c.arc(512, 78, 34, 0, 7); c.strokeStyle = '#8a5a34'; c.lineWidth = 6; c.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, 512 + 26 * Math.cos(a), 78 + 26 * Math.sin(a), 512 + 30 * Math.cos(a), 78 + 30 * Math.sin(a), '#5d3a22', 2.5); }
  const ha = side ? 2.6 : -1.2, ma = side ? 0.4 : -2.4;
  line(c, 512, 78, 512 + 17 * Math.cos(ha), 78 + 17 * Math.sin(ha), '#26202e', 5);
  line(c, 512, 78, 512 + 25 * Math.cos(ma), 78 + 25 * Math.sin(ma), '#26202e', 3.5);
  circ(c, 512, 78, 4, '#d90429');
  // Poster (difference 5: sun -> moon)
  rr(c, 386, 196, 92, 112, 6); c.fillStyle = '#fff3e2'; c.fill(); c.strokeStyle = '#c97b4a'; c.lineWidth = 4; c.stroke();
  rr(c, 394, 204, 76, 62, 4); c.fillStyle = side ? '#2b2d5c' : '#aee3ff'; c.fill();
  if (side) { circ(c, 432, 230, 17, '#f7e8b0'); circ(c, 441, 223, 14, '#2b2d5c'); }
  else { circ(c, 432, 230, 17, '#ffb703'); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(c, 432 + 21 * Math.cos(a), 230 + 21 * Math.sin(a), 432 + 28 * Math.cos(a), 230 + 28 * Math.sin(a), '#fb8500', 3.5); } }
  text(c, 'KOPI PAGI', 432, 284, 17, '#7c3f16'); text(c, 'sejak 1987', 432, 300, 12, '#a9713f', 'center', 600);
  // Shelf with jars + radio
  rr(c, 246, 196, 120, 10, 3); c.fillStyle = '#8a5a34'; c.fill();
  for (let i = 0; i < 4; i++) { rr(c, 254 + i * 28, 164, 21, 32, 5); c.fillStyle = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2'][i]; c.fill(); rr(c, 254 + i * 28, 158, 21, 8, 3); c.fillStyle = '#5d3a22'; c.fill(); }
  // Counter + stools
  c.fillStyle = grad(c, 330, H, [[0, '#a9713f'], [1, '#6e4525']]); c.fillRect(0, 348, W, H - 348);
  for (let x = 0; x < W; x += 74) line(c, x, 348, x - 26, H, 'rgba(80,48,20,.45)', 3);
  rr(c, 170, 306, 300, 48, 8); c.fillStyle = '#7c4a26'; c.fill();
  rr(c, 162, 296, 316, 16, 6); c.fillStyle = '#a9713f'; c.fill();
  for (const x of [196, 262, 328, 394]) { ell(c, x, 392, 26, 9, '#5d3a22'); line(c, x - 16, 396, x - 20, 424, '#4a2c16', 6); line(c, x + 16, 396, x + 20, 424, '#4a2c16', 6); }
  // Kettle, cups (difference 6: cup colour), plates of snacks
  ell(c, 352, 282, 26, 19, '#9aa0ad'); c.beginPath(); c.moveTo(372, 276); c.lineTo(392, 264); c.lineTo(376, 288); c.closePath(); c.fillStyle = '#7d838f'; c.fill();
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3.5;
  for (const dx of [344, 360]) { c.beginPath(); c.moveTo(dx, 258); c.bezierCurveTo(dx - 7, 244, dx + 8, 236, dx, 222); c.stroke(); }
  const cupCols = ['#fff8ea', side ? '#d90429' : '#118ab2', '#fff8ea'];
  [212, 250, 288].forEach((x, i) => { rr(c, x - 15, 318, 30, 22, 5); c.fillStyle = cupCols[i]; c.fill(); ell(c, x, 319, 14, 4.5, '#4a2c16'); c.beginPath(); c.arc(x + 18, 329, 7, -1.2, 1.2); c.strokeStyle = cupCols[i]; c.lineWidth = 4; c.stroke(); });
  for (const x of [196, 428]) { ell(c, x, 292, 30, 9, '#fff8ea'); for (let i = 0; i < 5; i++) circ(c, x - 16 + i * 8, 286 - (i % 2) * 5, 7, ['#e8a34c', '#c97b2e', '#f2c078'][i % 3]); }
  // Owner + customer
  person(c, 300, 262, 0.9, '#2a9d8f', '#c68642', '#7c1d3f');
  person(c, 120, 356, 1.0, '#4361ee', '#8d5524', null);
  // Plant (difference 7: flower colour) + sleeping cat (difference 8)
  rr(c, 496, 368, 48, 40, 6); c.fillStyle = '#b5521f'; c.fill();
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.34; ell(c, 520 + 34 * Math.cos(a), 356 + 30 * Math.sin(a), 9, 17, i % 2 ? '#2a9d4f' : '#3cb75e'); }
  circ(c, 520, 330, 11, side ? '#9b5de5' : '#ef476f'); circ(c, 520, 330, 4.5, '#ffe9a8');
  if (side === 0) cat(c, 392, 398, '#8d8fa3');
  else { rr(c, 362, 384, 60, 24, 6); c.fillStyle = '#c97b4a'; c.fill(); text(c, 'KORAN', 392, 397, 14, '#fff3e2'); }
  bunting(c, 230, 24, 596, 16, 24, ['#d90429', '#ffb703', '#2a9d8f', '#4361ee']);
}

// ---- Scene 3: Pelabuhan Senja (harbour at dusk) ----
function pelabuhan(c, side) {
  c.fillStyle = grad(c, 0, 300, [[0, '#3a2a6e'], [0.45, '#b84a6e'], [0.8, '#f28c5a'], [1, '#ffc46b']]); c.fillRect(0, 0, W, 300);
  const R = rng(31);
  for (let i = 0; i < 50; i++) circ(c, R() * W, R() * 110, R() * 1.6 + 0.5, `rgba(255,244,200,${0.3 + R() * 0.6})`);
  // Sun low over the water
  glow(c, 300, 286, 110, 'rgba(255,180,90,.55)'); circ(c, 300, 286, 44, '#ffd98e'); circ(c, 300, 286, 36, '#ffe9b0');
  // Clouds
  for (const [x, y, s, col] of [[150, 70, 1, 'rgba(90,50,110,.75)'], [430, 52, 1.2, 'rgba(120,60,110,.7)'], [300, 130, 0.9, 'rgba(200,110,110,.55)'], [70, 150, 0.8, 'rgba(90,50,110,.6)']]) {
    ell(c, x, y, 58 * s, 15 * s, col); ell(c, x - 34 * s, y + 7 * s, 38 * s, 11 * s, col); ell(c, x + 38 * s, y + 6 * s, 42 * s, 12 * s, col);
  }
  // Gulls (difference 2: middle gull gone on the right)
  const gull = (x, y, s) => { c.strokeStyle = '#fff3e2'; c.lineWidth = 3.5; c.beginPath(); c.arc(x - 11 * s, y, 11 * s, 3.4, 5.9); c.stroke(); c.beginPath(); c.arc(x + 11 * s, y, 11 * s, 3.5, 6.0); c.stroke(); };
  gull(210, 74, 1); if (side === 0) gull(300, 92, 1.15); gull(386, 66, 0.9); gull(520, 104, 0.8);
  // Harbour sign (difference 9: text)
  rr(c, 392, 40, 120, 44, 7); c.fillStyle = '#3d2415'; c.fill(); c.strokeStyle = '#ffd166'; c.lineWidth = 3; c.stroke();
  text(c, side ? 'PELABUHAN' : 'DERMAGA', 452, 57, 19, '#ffe9a8');
  text(c, side ? 'tutup 18.00' : 'buka 05.00', 452, 76, 13, '#ffcf9e', 'center', 600);
  line(c, 420, 84, 420, 150, '#3d2415', 6); line(c, 484, 84, 484, 150, '#3d2415', 6);
  // Lighthouse on rocks (difference 1: stripe colour)
  c.fillStyle = '#3a2b4d'; c.beginPath(); c.moveTo(6, 300); c.lineTo(44, 252); c.lineTo(112, 252); c.lineTo(150, 300); c.closePath(); c.fill();
  for (let i = 0; i < 4; i++) { const y = 252 - i * 34, wdt = 30 - i * 3; rr(c, 82 - wdt / 2, y - 34, wdt, 34, 3); c.fillStyle = i % 2 ? (side ? '#118ab2' : '#d90429') : '#fff3e2'; c.fill(); }
  rr(c, 62, 96, 40, 24, 4); c.fillStyle = '#26202e'; c.fill(); circ(c, 82, 108, 9, '#ffe9a8'); glow(c, 82, 108, 52, 'rgba(255,225,150,.55)');
  c.beginPath(); c.moveTo(56, 98); c.lineTo(82, 76); c.lineTo(108, 98); c.closePath(); c.fillStyle = '#7c1d3f'; c.fill();
  c.beginPath(); c.moveTo(90, 104); c.lineTo(300, 70); c.lineTo(300, 130); c.closePath(); c.fillStyle = 'rgba(255,233,168,.16)'; c.fill();
  // Sea
  c.fillStyle = grad(c, 292, H, [[0, '#7a4a72'], [0.3, '#4a3a72'], [1, '#241c48']]); c.fillRect(0, 292, W, H - 292);
  for (let i = 0; i < 70; i++) { const y = 300 + R() * 118; line(c, R() * W, y, R() * W, y, `rgba(255,200,150,${0.12 + R() * 0.3})`, 2.4); }
  // Sun reflection column (difference 6: shifted / broken on the right)
  for (let i = 0; i < 12; i++) {
    const y = 300 + i * 10, wdt = 26 + i * 7, off = side ? (i % 2 ? 46 : -46) : Math.sin(i * 1.7) * 9;
    rr(c, 300 + off - wdt / 2, y, wdt, 5, 3); c.fillStyle = `rgba(255,205,120,${0.75 - i * 0.045})`; c.fill();
  }
  // Big boat, centre-left (difference 4: sail colour)
  const boat = (x, y, s, sail, hull) => {
    line(c, x, y - 108 * s, x, y, '#3d2415', 5 * s);
    c.beginPath(); c.moveTo(x + 4 * s, y - 104 * s); c.quadraticCurveTo(x + 58 * s, y - 58 * s, x + 4 * s, y - 8 * s); c.closePath(); c.fillStyle = sail; c.fill();
    c.beginPath(); c.moveTo(x - 4 * s, y - 96 * s); c.quadraticCurveTo(x - 44 * s, y - 56 * s, x - 4 * s, y - 8 * s); c.closePath(); c.fillStyle = '#fff3e2'; c.fill();
    c.beginPath(); c.moveTo(x - 62 * s, y); c.lineTo(x + 66 * s, y); c.lineTo(x + 44 * s, y + 26 * s); c.lineTo(x - 40 * s, y + 26 * s); c.closePath(); c.fillStyle = hull; c.fill();
    rr(c, x - 62 * s, y - 7 * s, 128 * s, 9 * s, 3); c.fillStyle = '#ffd166'; c.fill();
  };
  boat(196, 318, 1.0, side ? '#2a9d8f' : '#ef476f', '#7c3f16');
  boat(470, 330, 0.78, '#ffb703', '#4a2c5e');
  // Flag on the right boat (difference 3) + its lantern (difference 5)
  line(c, 470, 330 - 84, 470, 330 - 118, '#3d2415', 4);
  c.beginPath(); c.moveTo(470, 330 - 118); c.lineTo(470 + 34, 330 - 108); c.lineTo(470, 330 - 98); c.closePath();
  c.fillStyle = side ? '#4361ee' : '#d90429'; c.fill();
  lantern(c, 408, 262, side ? '#6b6f7a' : '#ffb703', 0.85);
  line(c, 408, 232, 446, 268, 'rgba(30,20,40,.8)', 2.5);
  // Dock foreground
  c.fillStyle = '#3d2b1e'; c.fillRect(0, 386, W, H - 386);
  for (let x = 0; x < W; x += 56) line(c, x, 386, x, H, 'rgba(20,12,6,.6)', 3);
  line(c, 0, 386, W, 386, '#5d3a22', 5);
  for (const x of [36, 250, 470, 566]) { rr(c, x, 352, 14, 52, 4); c.fillStyle = '#4a2c16'; c.fill(); }
  // Fish crate (difference 7: fish -> crabs) + buoy (difference 8)
  crate(c, 118, 388, side ? ['#e4572e', '#f28c5a', '#c73e1d'] : ['#a8dadc', '#6ecbff', '#457b9d']);
  circ(c, 520, 368, 17, side ? '#ffd166' : '#d90429'); rr(c, 503, 362, 34, 9, 4); c.fillStyle = '#fff3e2'; c.fill();
  circ(c, 520, 346, 6, '#ffe9a8'); glow(c, 520, 346, 26, 'rgba(255,225,150,.5)');
  person(c, 330, 372, 0.95, '#ffb703', '#8d5524', '#26202e');
  person(c, 392, 380, 0.85, '#35d0ba', '#c68642', null);
  // Nets + barrels
  c.strokeStyle = 'rgba(240,230,200,.55)'; c.lineWidth = 1.6;
  for (let i = 0; i < 6; i++) { line(c, 548 + i * 8, 386, 548 + i * 8, 424, 'rgba(240,230,200,.4)', 1.4); line(c, 548, 390 + i * 6, 592, 390 + i * 6, 'rgba(240,230,200,.4)', 1.4); }
  for (const x of [210, 238]) { rr(c, x, 388, 26, 36, 7); c.fillStyle = '#8a5a34'; c.fill(); line(c, x, 400, x + 26, 400, '#5d3a22', 4); line(c, x, 414, x + 26, 414, '#5d3a22', 4); }
}

export const PAINTERS = { pasar, warung, pelabuhan };
export function paintScene(c, sceneId, side) {
  c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip();
  PAINTERS[sceneId](c, side); c.restore();
}
