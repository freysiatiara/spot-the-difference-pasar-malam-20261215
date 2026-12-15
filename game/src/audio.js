// Tiny WebAudio chimes, created on first user gesture; no audio files, no network.
let ctx = null;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', gain = 0.12) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur);
}
export const sfx = {
  found() { tone(880, 0, 0.16); tone(1318, 0.09, 0.22); },
  wrong() { tone(196, 0, 0.18, 'triangle', 0.14); },
  hint() { tone(1175, 0, 0.14); tone(1568, 0.1, 0.18); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.3)); },
  click() { tone(660, 0, 0.07, 'triangle', 0.06); },
};
