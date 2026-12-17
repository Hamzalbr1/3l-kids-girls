/* GENERATED from core/js/sound.js by tools/build_edition.mjs — edit the core file, then rebuild. */
/* 3L Kids — Sound effects, synthesized with Web Audio (no files needed, works offline).
 * Optional: put tick.mp3 / success.mp3 / fanfare.mp3 in assets/sounds/ and set
 * K3L_EDITION.sounds = { success: 'assets/sounds/success.mp3', … } to use your own. */
(function (K) {
  'use strict';
  var ctx = null;
  function ac() {
    if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, start, len, type, vol) {
    var c = ac(); if (!c) return;
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    var t = c.currentTime + start;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.18, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + len + 0.05);
  }
  var files = {};
  function custom(name) {
    var map = (window.K3L_EDITION && window.K3L_EDITION.sounds) || {};
    if (!map[name]) return false;
    if (files[name] === false) return false;
    try { var a = new Audio(map[name]); a.onerror = function () { files[name] = false; }; a.play().catch(function () {}); return true; } catch (e) { return false; }
  }
  var FX = {
    tap: function () { tone(660, 0, 0.08, 'sine', 0.08); },
    tick: function () { tone(880, 0, 0.09, 'triangle', 0.12); },
    go: function () { tone(523, 0, 0.12, 'triangle'); tone(784, 0.12, 0.2, 'triangle'); },
    success: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.09, 0.25, 'triangle', 0.16); }); },
    star: function () { tone(1319, 0, 0.12, 'sine', 0.12); tone(1760, 0.08, 0.2, 'sine', 0.1); },
    fanfare: function () { [392, 523, 659, 784, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.13, 0.32, 'triangle', 0.15); }); }
  };
  K.sound = function (name) {
    if (!K.state || !K.state.profile || K.state.profile.sound === false) return;
    try { if (!custom(name) && FX[name]) FX[name](); } catch (e) { /* sound is optional */ }
  };
})(window.K3L = window.K3L || {});
