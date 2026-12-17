/* GENERATED from core/js/media.js by tools/build_edition.mjs — edit the core file, then rebuild. */
/* 3L Kids — Media system.
 * Priority: 1) video (MP4) → 2) photo (PNG, then WebP) → 3) designed placeholder.
 * Works with file:// (no fetch): each candidate is tried with an element and falls back on error.
 * Sources per activity (first match wins):
 *   window.K3L_MEDIA[activityId] = { video: '…mp4' | 'https://…', image: '…png|webp' | 'https://…' }
 *   else  <mediaBase>/videos/<file>.mp4  and  <mediaBase>/images/<file>.png / .webp
 * Set `K3L_EDITION.media.autoDetect = false` to use only the explicit list (no 404 noise).
 */
(function (K) {
  'use strict';

  function cfg() { return (window.K3L_EDITION && window.K3L_EDITION.media) || {}; }
  function overrides(id) { return (window.K3L_MEDIA && window.K3L_MEDIA[id]) || {}; }

  K.mediaCandidates = function (a) {
    var c = cfg(); var base = (c.base || 'assets').replace(/\/$/, '');
    var o = overrides(a.id); var auto = c.autoDetect !== false;
    var list = [];
    if (o.video) list.push({ type: 'video', src: o.video });
    else if (auto && c.videos !== false) list.push({ type: 'video', src: base + '/videos/' + a.file + '.mp4' });
    if (o.image) list.push({ type: 'image', src: o.image });
    else if (auto) (c.imageExtensions || ['png', 'webp']).forEach(function (ext) { list.push({ type: 'image', src: base + '/images/' + a.file + '.' + ext }); });
    return list;
  };

  // Remembers sources that failed during this visit, so they are not retried on every screen.
  var failed = {};

  K.placeholderHTML = function (a, big) {
    var cat = K.categoryByKey[a.category];
    return '<div class="ph" style="--c:' + cat.color + ';--cd:' + cat.deep + '">' +
      '<div class="ph-dots" aria-hidden="true"></div>' +
      '<div class="ph-badge">' + K.icon(cat.icon, 'ph-ico') + '</div>' +
      (big ? '<div class="ph-name">' + K.esc(a.name) + '</div><div class="ph-cat">' + K.esc(cat.name) + '</div>' : '') +
      '<div class="ph-num" aria-hidden="true">' + String(a.num).padStart(2, '0') + '</div></div>';
  };

  /* Mounts media into `host`. opts.big → activity screen (video controls). Returns a controller. */
  K.mountMedia = function (host, a, opts) {
    opts = opts || {};
    host.innerHTML = K.placeholderHTML(a, opts.big !== false);
    host.classList.add('media-host');
    var candidates = K.mediaCandidates(a).filter(function (m) { return !failed[m.src]; });
    if (opts.thumb) candidates = candidates.filter(function (m) { return m.type === 'image'; });
    var current = null; var dead = false;

    function tryNext(i) {
      if (dead || i >= candidates.length) return;
      var m = candidates[i];
      var el;
      if (m.type === 'video') {
        el = document.createElement('video');
        el.muted = true; el.loop = true; el.playsInline = true; el.setAttribute('playsinline', '');
        el.setAttribute('muted', ''); el.preload = 'metadata'; el.className = 'media-el';
        el.setAttribute('aria-label', a.name + ' demonstration video');
        el.addEventListener('loadeddata', function () { show(el, 'video'); if (opts.autoplay !== false) el.play().catch(function () {}); }, { once: true });
        el.addEventListener('error', function () { failed[m.src] = 1; el.remove(); tryNext(i + 1); }, { once: true });
        el.src = m.src;
      } else {
        el = new Image(); el.className = 'media-el'; el.alt = a.name; el.decoding = 'async'; // loaded only when mounted (lazy by design)
        el.onload = function () {
          var r = el.naturalWidth / (el.naturalHeight || 1);
          var go = function () { if (cfg().pairs !== false && r > 1.8 && r < 2.2) showPair(el); else show(el, 'image'); };
          // keep the placeholder until the photo is decoded (no blank frame)
          if (el.decode) el.decode().then(go, go); else go();
        };
        el.onerror = function () { failed[m.src] = 1; tryNext(i + 1); };
        el.src = m.src;
      }
    }
    function show(el, kind) {
      if (dead) return;
      host.innerHTML = ''; host.appendChild(el); current = { el: el, kind: kind };
      host.classList.add('has-' + kind);
      if (kind === 'video' && opts.big !== false) addVideoControls(host, el);
    }
    /* Two-step image (2:1, start pose | end pose, each half square): shown as a flipbook in the square frame. */
    function showPair(img) {
      if (dead) return;
      host.innerHTML = ''; host.classList.add('has-image', 'has-pair');
      var frame = document.createElement('div'); frame.className = 'pair-frame';
      img.className = 'pair-img s1'; img.alt = a.name + ': step 1';
      var img2 = img.cloneNode(); img2.className = 'pair-img s2'; img2.alt = a.name + ': step 2';
      frame.appendChild(img); frame.appendChild(img2); host.appendChild(frame);
      current = { el: img, kind: 'pair' };
      if (opts.thumb || opts.big === false) { frame.classList.add('step2'); img.alt = a.name; img2.alt = ''; return; }
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var steps = document.createElement('div'); steps.className = 'pair-steps';
      steps.innerHTML = '<button type="button" data-s="1" aria-label="Show step 1">1</button><button type="button" data-s="2" aria-label="Show step 2">2</button>';
      host.appendChild(steps);
      var step = 1, auto = !reduce, timer = null;
      var set = function (n) { step = n; frame.classList.toggle('step2', n === 2); Array.prototype.forEach.call(steps.children, function (b) { b.classList.toggle('on', +b.getAttribute('data-s') === n); b.setAttribute('aria-pressed', +b.getAttribute('data-s') === n); }); };
      var stop = function () { clearInterval(timer); timer = null; };
      var run = function () { stop(); if (auto && !dead) timer = setInterval(function () { set(step === 1 ? 2 : 1); }, 1400); };
      steps.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; auto = false; stop(); set(+b.getAttribute('data-s')); });
      set(1); run();
      current.pause = stop; current.play = run;
    }
    tryNext(0);
    return {
      pause: function () { if (!current) return; if (current.kind === 'video') current.el.pause(); else if (current.pause) current.pause(); },
      play: function () { if (!current) return; if (current.kind === 'video') current.el.play().catch(function () {}); else if (current.play) current.play(); },
      destroy: function () { dead = true; if (!current) return; if (current.kind === 'video') { current.el.pause(); current.el.removeAttribute('src'); current.el.load(); } else if (current.pause) current.pause(); }
    };
  };

  function addVideoControls(host, v) {
    var bar = document.createElement('div'); bar.className = 'vid-ctrl';
    bar.innerHTML = '<button type="button" class="vc" data-v="toggle" aria-label="Pause video">' + K.icon('pause') + '</button>' +
      '<button type="button" class="vc" data-v="replay" aria-label="Replay video">' + K.icon('replay') + '</button>' +
      '<button type="button" class="vc" data-v="full" aria-label="Full screen video">' + K.icon('expand') + '</button>';
    host.appendChild(bar);
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var act = b.getAttribute('data-v');
      if (act === 'toggle') { if (v.paused) v.play().catch(function () {}); else v.pause(); }
      if (act === 'replay') { v.currentTime = 0; v.play().catch(function () {}); }
      if (act === 'full') {
        var fs = v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen;
        if (fs) fs.call(v);
      }
    });
    var sync = function () {
      var t = bar.querySelector('[data-v=toggle]');
      t.innerHTML = K.icon(v.paused ? 'play' : 'pause'); t.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video');
    };
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
  }
})(window.K3L = window.K3L || {});
