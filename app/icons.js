/* GENERATED from core/js/icons.js by tools/build_edition.mjs — edit the core file, then rebuild. */
/* 3L Kids — Original SVG icons, avatars, world art and medals (shared). */
(function (K) {
  'use strict';

  K.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- line icons (24×24, currentColor) ---------- */
  var P = {
    paw: '<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 3.5-6 6 0 1.7 1.5 2.5 3 2 1.3-.4 2-.8 3-.8s1.7.4 3 .8c1.5.5 3-.3 3-2 0-2.5-3-6-6-6z"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    power: '<path d="M4 15c0-4 3-7 6-7h1V5a2 2 0 0 1 4 0v4c2 .5 4 2.5 4 5.5 0 3.5-3 5.5-7 5.5H8c-2.5 0-4-2-4-5z"/><path d="M10 13c1 1 3 1 4 0"/>',
    balance: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-7 10-9"/>',
    family: '<circle cx="8" cy="6" r="2.5"/><circle cx="16.5" cy="9" r="2"/><path d="M4 21v-5a4 4 0 0 1 8 0v5M13 21v-4a3.5 3.5 0 0 1 7 0v4"/>',
    play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1.5" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1.5" fill="currentColor"/>',
    replay: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 3v4h4"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    star: '<path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="currentColor"/>',
    starline: '<path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/>',
    heart: '<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/>',
    heartfill: '<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z" fill="currentColor"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    skip: '<path d="M5 5v14l9-7z" fill="currentColor"/><path d="M18 5v14"/>',
    back: '<path d="M19 5v14l-9-7z" fill="currentColor"/><path d="M6 5v14"/>',
    swap: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/><path d="M9 8h6"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M9 18h6"/>',
    parent: '<path d="M12 3 3 9v12h18V9z"/><path d="M9 21v-6h6v6"/>',
    medal: '<circle cx="12" cy="15" r="6"/><path d="M8 3l2.5 6.5M16 3l-2.5 6.5M8 3h8"/><path d="m12 12.5.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3z" fill="currentColor"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    up: '<path d="m6 14 6-6 6 6"/>',
    down: '<path d="m6 10 6 6 6-6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    trash: '<path d="M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    sound: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
    mute: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="m16 9 5 6M21 9l-5 6"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-4.5"/>',
    print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    gift: '<rect x="3.5" y="8" width="17" height="5" rx="1.5"/><path d="M5 13v8h14v-8M12 8v13M12 8C10 4 6.5 4.5 7 7c.3 1 2 1 5 1zm0 0c2-4 5.5-3.5 5-1-.3 1-2 1-5 1z"/>',
    sparkle: '<path d="M12 3c.6 4.5 2.5 6.4 7 7-4.5.6-6.4 2.5-7 7-.6-4.5-2.5-6.4-7-7 4.5-.6 6.4-2.5 7-7z" fill="currentColor"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z" fill="currentColor"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
    rocket: '<path d="M12 2c4 3 5 8 3 13H9C7 10 8 5 12 2z"/><circle cx="12" cy="9" r="1.8"/><path d="M9 15l-3 3 1-5M15 15l3 3-1-5M10.5 18.5 12 22l1.5-3.5"/>',
    crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
    wave: '<path d="M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1M2 18c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1"/><path d="M2 6c2.5-3 5-3 7.5 0s5 3 7.5 0"/>',
    dino: '<path d="M4 20v-5c0-4 3-6 7-6h2V6a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3v1h-3v4c0 4-2 6-5 6v3M9 20v-3"/><circle cx="17" cy="5.5" r=".6" fill="currentColor"/>',
    palm: '<path d="M12 22c0-6 .5-10 1-13"/><path d="M13 9C11 5 6 5 4 8c3-1 6 0 9 1zM13 9c2-4 7-4 9-1-3-1-6 0-9 1zM13 9c-1-3-4-6-7-6 2 1 4 3 7 6z"/>'
  };
  K.icon = function (name, cls) {
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || P.star) + '</svg>';
  };

  /* ---------- avatars (100×100) ---------- */
  function eyes(x1, x2, y, r) {
    r = r || 6;
    return [x1, x2].map(function (x) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff"/><circle cx="' + (x + 1) + '" cy="' + (y + 1) + '" r="' + (r * 0.55) + '" fill="#19344A"/><circle cx="' + (x + 2.2) + '" cy="' + (y - 1.5) + '" r="' + (r * 0.2) + '" fill="#fff"/>'; }).join('');
  }
  var smile = function (y, w) { w = w || 8; return '<path d="M' + (50 - w) + ' ' + y + 'q' + w + ' ' + (w * 0.8) + ' ' + (w * 2) + ' 0" stroke="#19344A" stroke-width="3" fill="none" stroke-linecap="round"/>'; };
  var cheeks = function (y) { return '<circle cx="30" cy="' + y + '" r="4.5" fill="#FF8FA3" opacity=".55"/><circle cx="70" cy="' + y + '" r="4.5" fill="#FF8FA3" opacity=".55"/>'; };
  K.AVATARS = {
    fox: { name: 'Finn the Fox', bg: '#FFE2C7', svg: '<path d="M22 22 34 44H18zM78 22 66 44h16z" fill="#FF914D"/><path d="M24 28l7 13h-9zM76 28l-7 13h9z" fill="#FFF9ED"/><path d="M50 30c18 0 30 12 30 28 0 14-14 24-30 24S20 72 20 58c0-16 12-28 30-28z" fill="#FF914D"/><path d="M50 60c-10 0-22 4-26 10 6 8 16 12 26 12s20-4 26-12c-4-6-16-10-26-10z" fill="#FFF9ED"/>' + eyes(39, 61, 52, 5.5) + '<ellipse cx="50" cy="64" rx="4.5" ry="3.2" fill="#19344A"/>' + smile(69, 5) },
    lion: { name: 'Leo the Lion', bg: '#FFF1BF', svg: '<circle cx="50" cy="54" r="34" fill="#E07B1F"/><g fill="#C9650F"><circle cx="20" cy="40" r="8"/><circle cx="80" cy="40" r="8"/><circle cx="18" cy="62" r="8"/><circle cx="82" cy="62" r="8"/><circle cx="32" cy="82" r="8"/><circle cx="68" cy="82" r="8"/><circle cx="50" cy="22" r="8"/><circle cx="30" cy="26" r="8"/><circle cx="70" cy="26" r="8"/></g><circle cx="50" cy="56" r="24" fill="#FFD34E"/><circle cx="32" cy="36" r="6" fill="#FFD34E"/><circle cx="68" cy="36" r="6" fill="#FFD34E"/>' + eyes(41, 59, 52, 5) + '<path d="M45 62h10l-5 5z" fill="#7A3E12"/>' + smile(69, 5) + cheeks(63) },
    panda: { name: 'Pip the Panda', bg: '#DDF7EA', svg: '<circle cx="26" cy="30" r="11" fill="#19344A"/><circle cx="74" cy="30" r="11" fill="#19344A"/><circle cx="50" cy="55" r="32" fill="#fff"/><ellipse cx="38" cy="52" rx="9" ry="11" fill="#19344A" transform="rotate(-20 38 52)"/><ellipse cx="62" cy="52" rx="9" ry="11" fill="#19344A" transform="rotate(20 62 52)"/><circle cx="39" cy="51" r="4" fill="#fff"/><circle cx="61" cy="51" r="4" fill="#fff"/><circle cx="40" cy="52" r="2" fill="#19344A"/><circle cx="60" cy="52" r="2" fill="#19344A"/><ellipse cx="50" cy="65" rx="5" ry="3.5" fill="#19344A"/>' + smile(71, 5) + cheeks(66) },
    robot: { name: 'Bolt the Robot', bg: '#DDF0FF', svg: '<path d="M50 10v10" stroke="#19344A" stroke-width="3"/><circle cx="50" cy="10" r="5" fill="#FF914D"/><rect x="20" y="22" width="60" height="56" rx="16" fill="#A9C4D6"/><rect x="26" y="30" width="48" height="36" rx="11" fill="#19344A"/><circle cx="39" cy="46" r="6" fill="#60BFFF"/><circle cx="61" cy="46" r="6" fill="#60BFFF"/><circle cx="41" cy="44" r="2" fill="#fff"/><circle cx="63" cy="44" r="2" fill="#fff"/><path d="M40 57q10 7 20 0" stroke="#55D6A4" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="12" y="42" width="8" height="16" rx="3" fill="#7F9DB2"/><rect x="80" y="42" width="8" height="16" rx="3" fill="#7F9DB2"/><circle cx="34" cy="72" r="2.5" fill="#FFD34E"/><circle cx="50" cy="72" r="2.5" fill="#FF914D"/><circle cx="66" cy="72" r="2.5" fill="#55D6A4"/>' },
    astronaut: { name: 'Max the Astronaut', bg: '#E6E6FF', svg: '<circle cx="50" cy="52" r="34" fill="#fff" stroke="#C9D3E0" stroke-width="3"/><rect x="24" y="34" width="52" height="38" rx="19" fill="#19344A"/><path d="M32 42q6-6 14-4" stroke="#60BFFF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="41" cy="54" r="4" fill="#fff"/><circle cx="59" cy="54" r="4" fill="#fff"/><path d="M44 62q6 5 12 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="16" cy="52" r="5" fill="#FF914D"/><circle cx="84" cy="52" r="5" fill="#FF914D"/><path d="M76 18l2 5 5 1-5 2-2 5-2-5-5-2 5-1z" fill="#FFD34E"/>' },
    dino: { name: 'Rex the Dino', bg: '#E3F9D2', svg: '<path d="M30 26l6-10 6 10 8-12 8 12 6-10 6 10" fill="#2FA866"/><path d="M50 22c20 0 32 14 32 32 0 16-14 28-32 28S18 70 18 54c0-18 12-32 32-32z" fill="#55D6A4"/><ellipse cx="50" cy="68" rx="22" ry="12" fill="#B9F0D6"/>' + eyes(37, 63, 48, 7) + '<circle cx="44" cy="62" r="1.8" fill="#0E8A63"/><circle cx="56" cy="62" r="1.8" fill="#0E8A63"/>' + smile(70, 7) + '<circle cx="30" cy="36" r="3" fill="#2FA866"/><circle cx="72" cy="34" r="2.5" fill="#2FA866"/>' },
    owl: { name: 'Ollie the Owl', bg: '#F1E6FF', svg: '<path d="M24 24l10 10M76 24 66 34" stroke="#7A4E2D" stroke-width="7" stroke-linecap="round"/><ellipse cx="50" cy="56" rx="32" ry="30" fill="#A0663A"/><ellipse cx="50" cy="66" rx="20" ry="18" fill="#F3D9B8"/><circle cx="36" cy="48" r="13" fill="#FFF9ED"/><circle cx="64" cy="48" r="13" fill="#FFF9ED"/><circle cx="37" cy="49" r="6" fill="#19344A"/><circle cx="63" cy="49" r="6" fill="#19344A"/><circle cx="39" cy="46.5" r="2" fill="#fff"/><circle cx="65" cy="46.5" r="2" fill="#fff"/><path d="M45 58h10l-5 8z" fill="#FFB703"/><path d="M40 74q5 3 10 0q5 3 10 0" stroke="#C4945F" stroke-width="2" fill="none"/>' },
    tiger: { name: 'Taz the Tiger', bg: '#FFE9D9', svg: '<circle cx="26" cy="28" r="10" fill="#FF914D"/><circle cx="74" cy="28" r="10" fill="#FF914D"/><circle cx="26" cy="28" r="5" fill="#FFF9ED"/><circle cx="74" cy="28" r="5" fill="#FFF9ED"/><circle cx="50" cy="54" r="32" fill="#FF914D"/><path d="M50 22v12M42 24l3 8M58 24l-3 8M18 50h10M18 60h9M82 50H72M82 60h-9" stroke="#19344A" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="50" cy="68" rx="18" ry="13" fill="#FFF9ED"/>' + eyes(39, 61, 50, 5.5) + '<path d="M45 60h10l-5 5z" fill="#19344A"/>' + smile(68, 5) },
    /* Girls Edition avatars (the Boys Edition does not list them). */
    unicorn: { name: 'Luna the Unicorn', bg: '#F6E3FF', svg: '<path d="M50 6l6 22H44z" fill="#FFD34E"/><path d="M46.5 14l7 2M45 20l9 2.5" stroke="#F2B705" stroke-width="2" stroke-linecap="round"/><path d="M28 30l4-14 10 12zM72 30l-4-14-10 12z" fill="#fff" stroke="#E6D3F5" stroke-width="2"/><circle cx="50" cy="56" r="30" fill="#fff"/><path d="M26 34c-8 10-10 26-4 40 4-12 6-24 12-32zM74 34c8 10 10 26 4 40-4-12-6-24-12-32z" fill="#B49CFF"/><path d="M34 30c4-6 12-8 18-6-6 2-10 6-12 12z" fill="#FF7BA9"/><path d="M52 24c6-2 14 0 18 6l-6 6c-2-6-6-10-12-12z" fill="#60BFFF"/>' + eyes(39, 61, 54, 5.5) + smile(68, 6) + cheeks(64) },
    bunny: { name: 'Bella the Bunny', bg: '#FFE3EC', svg: '<ellipse cx="36" cy="24" rx="8" ry="20" fill="#fff" stroke="#F3D6E0" stroke-width="2"/><ellipse cx="64" cy="24" rx="8" ry="20" fill="#fff" stroke="#F3D6E0" stroke-width="2"/><ellipse cx="36" cy="26" rx="4" ry="13" fill="#FFB3C8"/><ellipse cx="64" cy="26" rx="4" ry="13" fill="#FFB3C8"/><circle cx="50" cy="58" r="28" fill="#fff"/><path d="M60 34l8-6 2 10zM60 34l10 4-2 6z" fill="#FF7BA9"/><circle cx="62" cy="36" r="3" fill="#FFD34E"/>' + eyes(40, 60, 56, 5) + '<path d="M46 65h8l-4 4z" fill="#FF7BA9"/>' + smile(71, 4) + cheeks(66) },
    kitty: { name: 'Mia the Kitty', bg: '#FFF1BF', svg: '<path d="M22 22l20 12-18 12zM78 22 58 34l18 12z" fill="#B0B9C6"/><path d="M27 29l10 6-9 6zM73 29l-10 6 9 6z" fill="#FFB3C8"/><circle cx="50" cy="56" r="30" fill="#B0B9C6"/><path d="M42 28q8 10 16 0" stroke="#8D98A8" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="68" rx="16" ry="12" fill="#EEF1F5"/>' + eyes(39, 61, 54, 6) + '<path d="M46.5 62h7l-3.5 4z" fill="#FF7BA9"/><path d="M14 60l18 2M14 68l18-2M86 60l-18 2M86 68l-18-2" stroke="#7F8A9A" stroke-width="2" stroke-linecap="round"/>' + smile(70, 4) },
    butterfly: { name: 'Flora the Butterfly', bg: '#DDF7EA', svg: '<path d="M48 50C40 30 18 20 14 32s10 22 34 22zM52 50c8-20 30-30 34-18S76 54 52 54z" fill="#B49CFF"/><path d="M48 56C30 56 18 66 22 76s22 4 26-16zM52 56c18 0 30 10 26 20s-22 4-26-16z" fill="#FF7BA9"/><circle cx="28" cy="34" r="5" fill="#FFD34E"/><circle cx="72" cy="34" r="5" fill="#FFD34E"/><circle cx="32" cy="70" r="4" fill="#fff" opacity=".8"/><circle cx="68" cy="70" r="4" fill="#fff" opacity=".8"/><rect x="44" y="40" width="12" height="44" rx="6" fill="#19344A"/><path d="M47 34q-6-14-12-16M53 34q6-14 12-16" stroke="#19344A" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="35" cy="18" r="3" fill="#19344A"/><circle cx="65" cy="18" r="3" fill="#19344A"/><circle cx="50" cy="36" r="10" fill="#19344A"/><circle cx="46.5" cy="35" r="2.2" fill="#fff"/><circle cx="53.5" cy="35" r="2.2" fill="#fff"/><path d="M46 40q4 3 8 0" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>' },
    dolphin: { name: 'Coral the Dolphin', bg: '#DDF0FF', svg: '<path d="M50 20l10-10 2 14z" fill="#3E9BE0"/><ellipse cx="50" cy="56" rx="30" ry="30" fill="#60BFFF"/><ellipse cx="50" cy="70" rx="20" ry="13" fill="#DDF0FF"/><ellipse cx="50" cy="74" rx="11" ry="6" fill="#9ED6FF"/><circle cx="50" cy="16" r="4" fill="#fff" opacity=".7"/><circle cx="58" cy="8" r="2.5" fill="#fff" opacity=".7"/>' + eyes(38, 62, 52, 5.5) + '<path d="M44 66q6 4 12 0" stroke="#19344A" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + cheeks(62) },
    ladybug: { name: 'Lily the Ladybug', bg: '#E3F9D2', svg: '<path d="M38 22q-6-10-12-10M62 22q6-10 12-10" stroke="#19344A" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="26" cy="12" r="4" fill="#19344A"/><circle cx="74" cy="12" r="4" fill="#19344A"/><circle cx="50" cy="60" r="30" fill="#FF5A5F"/><path d="M50 32v58" stroke="#19344A" stroke-width="3"/><circle cx="34" cy="62" r="6" fill="#19344A"/><circle cx="66" cy="62" r="6" fill="#19344A"/><circle cx="38" cy="80" r="4.5" fill="#19344A"/><circle cx="62" cy="80" r="4.5" fill="#19344A"/><circle cx="50" cy="34" r="16" fill="#19344A"/>' + eyes(43, 57, 32, 4.5) + '<path d="M45 40q5 4 10 0" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>' }
  };
  K.avatarSVG = function (key, cls) {
    var a = K.AVATARS[key] || K.AVATARS.fox;
    return '<svg class="avatar ' + (cls || '') + '" viewBox="0 0 100 100" role="img" aria-label="' + K.esc(a.name) + '"><circle cx="50" cy="50" r="50" fill="' + a.bg + '"/>' + a.svg + '</svg>';
  };

  /* ---------- logo ---------- */
  K.logo = function (cls) {
    return '<span class="logo ' + (cls || '') + '" aria-label="3L Kids"><svg viewBox="0 0 120 48" aria-hidden="true"><path d="M8 40c20-10 70-12 104-2" stroke="#FFD34E" stroke-width="5" fill="none" stroke-linecap="round"/><text x="6" y="33" font-family="var(--font-display)" font-weight="900" font-style="italic" font-size="34" fill="currentColor">3L</text><circle cx="57" cy="30" r="4.5" fill="currentColor"/></svg><b>KIDS</b></span>';
  };

  /* ---------- medals ---------- */
  var MEDAL_GLYPH = { five: '<text x="50" y="62" text-anchor="middle" font-size="30" font-weight="900" font-family="var(--font-display)" fill="currentColor">5</text>',
    ten: '<text x="50" y="61" text-anchor="middle" font-size="26" font-weight="900" font-family="var(--font-display)" fill="currentColor">10</text>' };
  var WORLD_ICON = { world_jungle: 'palm', world_ocean: 'wave', world_dino: 'dino', world_space: 'rocket', world_kingdom: 'crown' };
  K.medalSVG = function (b, cls) {
    var glyph = MEDAL_GLYPH[b.shape] || ('<g transform="translate(32 34) scale(1.5)" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (P[WORLD_ICON[b.shape] || b.shape] || P.star) + '</g>');
    return '<svg class="medal ' + (cls || '') + '" viewBox="0 0 100 110" role="img" aria-label="' + K.esc(b.name) + ' badge" style="color:' + b.color + '">' +
      '<path d="M30 4h16l8 30H38zM54 4h16l-8 30H46z" fill="' + b.color + '" opacity=".75"/>' +
      '<circle cx="50" cy="60" r="38" fill="' + b.color + '"/><circle cx="50" cy="60" r="38" fill="url(#medalShine)"/>' +
      '<circle cx="50" cy="60" r="29" fill="#fff"/><circle cx="50" cy="60" r="29" fill="none" stroke="' + b.color + '" stroke-width="2" stroke-dasharray="3 4" opacity=".6"/>' +
      '<g transform="translate(0 10)">' + glyph + '</g></svg>';
  };

  /* ---------- world decorations (for a 360-wide band) ---------- */
  K.worldArt = function (key, h) {
    var art = {
      jungle: '<g opacity=".9"><path d="M0 0c40 30 20 70 60 80" stroke="#0B6B47" stroke-width="4" fill="none"/><ellipse cx="62" cy="80" rx="14" ry="7" fill="#1FA971" transform="rotate(30 62 80)"/><ellipse cx="30" cy="40" rx="12" ry="6" fill="#55D6A4" transform="rotate(-30 30 40)"/>' +
        '<g transform="translate(300 ' + (h - 140) + ')"><path d="M20 140c0-40 4-70 10-90" stroke="#8A5A2B" stroke-width="7" fill="none"/><path d="M30 50C20 25-5 25-15 40c15-6 30-2 45 10zM30 50c10-25 35-25 45-10-15-6-30-2-45 10zM30 50c-4-20-16-34-30-36 10 8 20 20 30 36zM30 50c4-20 18-32 32-32-12 8-24 18-32 32z" fill="#1FA971"/></g>' +
        '<g transform="translate(20 ' + (h - 70) + ')" fill="#0E8A63"><ellipse cx="10" cy="40" rx="18" ry="30" opacity=".5"/><ellipse cx="38" cy="50" rx="14" ry="22" opacity=".7"/></g>' +
        '<circle cx="320" cy="60" r="5" fill="#FFD34E"/><circle cx="334" cy="72" r="3" fill="#FF914D"/></g>',
      ocean: '<g><path d="M0 40q30-16 60 0t60 0 60 0 60 0 60 0 60 0" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>' +
        '<g transform="translate(296 120)"><path d="M0 12C10 0 30 0 40 12 30 24 10 24 0 12zM40 12l12-9v18z" fill="#FF914D"/><circle cx="12" cy="10" r="2.5" fill="#19344A"/></g>' +
        '<g transform="translate(26 ' + (h * 0.55) + ') scale(.8)"><path d="M0 12C10 0 30 0 40 12 30 24 10 24 0 12zM40 12l12-9v18z" fill="#FFD34E"/><circle cx="12" cy="10" r="2.5" fill="#19344A"/></g>' +
        '<g fill="#fff" opacity=".55"><circle cx="330" cy="' + (h * 0.5) + '" r="6"/><circle cx="342" cy="' + (h * 0.45) + '" r="4"/><circle cx="336" cy="' + (h * 0.4) + '" r="3"/><circle cx="40" cy="120" r="5"/><circle cx="50" cy="104" r="3"/></g>' +
        '<g transform="translate(0 ' + (h - 50) + ')"><path d="M20 50c0-20 6-35 4-50M34 50c0-15-8-25-4-38" stroke="#FF7BA9" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M320 50c0-18 10-28 6-46M336 50c2-14-4-22 0-34" stroke="#55D6A4" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>',
      dino: '<g><g transform="translate(280 30)"><path d="M0 90 30 20h20l30 70z" fill="#A2470F" opacity=".8"/><path d="M30 20q10 8 20 0l-4-6q-6 4-12 0z" fill="#FF914D"/><circle cx="40" cy="6" r="6" fill="#C9D3E0" opacity=".8"/><circle cx="48" cy="-4" r="4" fill="#C9D3E0" opacity=".6"/></g>' +
        '<g transform="translate(16 ' + (h * 0.5) + ')" fill="#2FA866"><path d="M0 60c0-20 15-30 30-30h10c0-14 8-20 18-20s14 8 12 14H58v16c0 12-8 20-18 20H30l-4 10h-8l2-10H10z"/><circle cx="62" cy="15" r="2" fill="#19344A"/></g>' +
        '<g transform="translate(300 ' + (h - 60) + ')"><ellipse cx="14" cy="30" rx="12" ry="15" fill="#FFF9ED"/><ellipse cx="38" cy="34" rx="10" ry="12" fill="#FFF9ED"/><circle cx="12" cy="26" r="2.5" fill="#FFD34E"/><circle cx="38" cy="32" r="2.5" fill="#60BFFF"/></g></g>',
      space: '<g><g fill="#fff"><circle cx="30" cy="30" r="2"/><circle cx="90" cy="60" r="1.5"/><circle cx="330" cy="40" r="2"/><circle cx="250" cy="20" r="1.5"/><circle cx="340" cy="' + (h * 0.6) + '" r="2"/><circle cx="20" cy="' + (h * 0.7) + '" r="1.5"/><circle cx="180" cy="' + (h - 20) + '" r="1.5"/></g>' +
        '<g transform="translate(300 100)"><circle r="22" fill="#FF914D"/><ellipse rx="36" ry="8" fill="none" stroke="#FFD34E" stroke-width="4" transform="rotate(-20)"/></g>' +
        '<circle cx="40" cy="' + (h * 0.45) + '" r="14" fill="#60BFFF"/><circle cx="36" cy="' + (h * 0.45 - 4) + '" r="3" fill="#fff" opacity=".5"/>' +
        '<g transform="translate(290 ' + (h - 110) + ') rotate(25)"><path d="M12 0c10 8 12 24 6 40H6C0 24 2 8 12 0z" fill="#fff"/><circle cx="12" cy="18" r="4" fill="#60BFFF"/><path d="M6 32 0 42l6-2M18 32l6 10-6-2" fill="#FF914D"/><path d="M8 42q4 12 8 0" fill="#FFD34E"/></g></g>',
      kingdom: '<g><g transform="translate(270 ' + (h - 150) + ')" fill="#C9A227"><rect x="10" y="40" width="70" height="110"/><rect x="0" y="20" width="22" height="130"/><rect x="68" y="20" width="22" height="130"/><path d="M0 20h6v-8h5v8h5v-8h6v8M68 20h6v-8h5v8h5v-8h6v8" /><path d="M35 150v-30a10 10 0 0 1 20 0v30z" fill="#8A6500"/><path d="M11 20V0l14 6-14 6" fill="#FF914D"/><path d="M79 20V0l14 6-14 6" fill="#60BFFF"/></g>' +
        '<g transform="translate(24 60)" fill="#FFD34E"><path d="M0 30 8 8l10 12L26 0l8 20 10-12 8 22z"/><circle cx="26" cy="0" r="3" fill="#FF914D"/></g>' +
        '<g fill="#FFD34E" opacity=".8"><path d="M40 ' + (h * 0.6) + 'l3 7 7 1-5 4 1 7-6-4-6 4 1-7-5-4 7-1z"/></g></g>'
    };
    return art[key] || '';
  };

  /* Gradients shared by all medals (inserted once). */
  K.svgDefs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="medalShine" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient></defs></svg>';
})(window.K3L = window.K3L || {});
