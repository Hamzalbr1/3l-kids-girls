/* GENERATED from core/js/programs.js by tools/build_edition.mjs — edit the core file, then rebuild. */
/* 3L Kids — Worlds, programs and 30-day schedule generator (shared). */
(function (K) {
  'use strict';

  K.WORLDS = [
    { key: 'jungle',  name: 'Jungle Adventure', from: 1,  to: 6,  color: '#1FA971', light: '#DDF7EA', deep: '#0B6B47', badge: 'Jungle Explorer',
      weights: { animal: 4, cardio: 1, balance: 1, strength: 1, family: 1 },
      missions: ['Wake up the jungle', 'Swing through the trees', 'Cross the river stones', 'Follow the monkey trail', 'Find the hidden waterfall', 'Jungle party'] },
    { key: 'ocean',   name: 'Ocean Adventure',  from: 7,  to: 12, color: '#2E9BE6', light: '#DDF0FF', deep: '#155F96', badge: 'Ocean Diver',
      weights: { cardio: 3, balance: 2, animal: 1, strength: 1, family: 1 },
      missions: ['Dive into the waves', 'Race the dolphins', 'Surf the big blue', 'Explore the coral reef', 'Treasure island hunt', 'Ocean celebration'] },
    { key: 'dino',    name: 'Dinosaur Island',  from: 13, to: 18, color: '#F07A2C', light: '#FFE9D9', deep: '#A2470F', badge: 'Dino Tracker',
      weights: { strength: 3, animal: 2, cardio: 1, balance: 1, family: 1 },
      missions: ['Land on Dino Island', 'Stomp like a T-Rex', 'Climb the volcano', 'Find the dino eggs', 'Stretch like a long neck', 'Dino dance-off'] },
    { key: 'space',   name: 'Space Adventure',  from: 19, to: 24, color: '#5B5BD6', light: '#E6E6FF', deep: '#34349A', badge: 'Space Ranger',
      weights: { balance: 3, cardio: 2, strength: 1, animal: 1, family: 1 },
      missions: ['Blast off!', 'Float in zero gravity', 'Walk on the moon', 'Visit the ringed planet', 'Fix the space station', 'Comet chase'] },
    { key: 'kingdom', name: 'Champions Kingdom',from: 25, to: 30, color: '#E0A800', light: '#FFF4CC', deep: '#8A6500', badge: 'Kingdom Champion',
      weights: { animal: 1, cardio: 1, strength: 1, balance: 1, family: 2 },
      missions: ['Enter the castle gates', 'Knight training', 'Cross the drawbridge', 'Royal obstacle course', 'The champions parade', 'Grand finale'] }
  ];

  /* Demo editions (edition.js → demo: { lastDay: 6 }) only open the first days; the others stay locked. */
  K.demo = function () { return (window.K3L_EDITION && window.K3L_EDITION.demo) || null; };
  K.isLocked = function (day) { var d = K.demo(); return !!d && day > d.lastDay; };
  // A locked day is stored as a rest day with no activities, so stats, missions and the player skip it.
  function lockEntry(e) { e.rest = true; e.locked = true; e.items = []; return e; }

  K.worldForDay = function (day) {
    for (var i = 0; i < K.WORLDS.length; i++) if (day >= K.WORLDS[i].from && day <= K.WORLDS[i].to) return K.WORLDS[i];
    return K.WORLDS[K.WORLDS.length - 1];
  };

  // Weekdays: 0 = Sunday … 6 = Saturday (JS convention)
  K.PROGRAMS = [
    { key: 'explorer', name: 'Little Explorer', perWeek: 3, minutes: 10, days: [1, 3, 6], warm: 2, cool: 2, extra: 15, rest: 30, family: 0.15,
      blurb: '3 days a week · about 10 minutes. Simple, playful moves for first-time adventurers.' },
    { key: 'superkid', name: 'Super Kid', perWeek: 4, minutes: 15, days: [1, 3, 5, 6], warm: 2, cool: 2, extra: 25, rest: 30, family: 0.25,
      blurb: '4 days a week · about 15 minutes. A mix of movement, coordination and balance games.' },
    { key: 'champion', name: 'Young Champion', perWeek: 5, minutes: 20, days: [1, 2, 4, 5, 6], warm: 3, cool: 2, extra: 30, rest: 30, family: 0.35,
      blurb: '5 days a week · about 20 minutes. More variety and fun family challenges.' },
    { key: 'custom', name: 'Build Your Own Adventure', perWeek: 4, minutes: 15, days: [1, 3, 5, 6], warm: 2, cool: 2, extra: 25, rest: 30, family: 0.25,
      blurb: 'You choose the days, the activities, their order and their timing.' }
  ];
  K.programByKey = {};
  K.PROGRAMS.forEach(function (p) { K.programByKey[p.key] = p; });

  /* ---------- helpers ---------- */
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function round5(n) { return Math.max(10, Math.round(n / 5) * 5); }

  K.dateAdd = function (iso, days) {
    var p = iso.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2] + days);
    return K.isoDate(d);
  };
  K.isoDate = function (d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  K.weekday = function (iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).getDay(); };

  /* Total seconds of a session: activity time + rest between activities (no rest after the last one). */
  K.sessionSeconds = function (items) {
    if (!items || !items.length) return 0;
    var t = 0;
    items.forEach(function (it, i) { t += it.d; if (i < items.length - 1) t += it.r; });
    return t;
  };

  function pick(rand, pool, avoid) {
    // avoid = ids already in this session first, then recent sessions.
    var fresh = pool.filter(function (a) { return avoid.all.indexOf(a.id) < 0; });
    if (!fresh.length) fresh = pool.filter(function (a) { return avoid.session.indexOf(a.id) < 0; });
    var list = fresh.length ? fresh : pool;
    return list[Math.floor(rand() * list.length)];
  }

  function weightedCategory(rand, weights, familyBias) {
    var w = {}; var total = 0;
    Object.keys(weights).forEach(function (k) { w[k] = weights[k] * (k === 'family' ? familyBias * 4 : 1); total += w[k]; });
    var r = rand() * total;
    var keys = Object.keys(w);
    for (var i = 0; i < keys.length; i++) { r -= w[keys[i]]; if (r <= 0) return keys[i]; }
    return keys[0];
  }

  /* Builds one session for a day. `recent` = ids used in the previous sessions (avoids repetition). */
  K.buildSession = function (program, day, recent, seedSalt) {
    var rand = rng(hash(program.key + ':' + day + ':' + (seedSalt || '')));
    var world = K.worldForDay(day);
    var used = [];
    var avoid = function (extra) { return { session: used.concat(extra || []), all: used.concat(recent, extra || []) }; };
    var items = [];
    var add = function (a, d) { used.push(a.id); items.push({ id: a.id, d: d, r: program.rest }); };

    var warmPool = K.ACTIVITIES.filter(function (a) { return a.tags.indexOf('warmup') >= 0; });
    var coolPool = K.ACTIVITIES.filter(function (a) { return a.tags.indexOf('cooldown') >= 0; });
    var mainPool = function (cat) { return K.ACTIVITIES.filter(function (a) { return a.category === cat && a.tags.indexOf('calm') < 0; }); };

    // Warm-up: gentle, starts with a stretch then a light mover.
    var stretchWarm = warmPool.filter(function (a) { return a.category === 'stretch'; });
    var moveWarm = warmPool.filter(function (a) { return a.category !== 'stretch'; });
    for (var w = 0; w < program.warm; w++) {
      var a = pick(rand, w === 0 ? stretchWarm : moveWarm, avoid());
      add(a, round5(Math.min(a.duration, 30)));
    }
    // Cool-down chosen now (so its time is counted), appended later.
    var cool = [];
    for (var c = 0; c < program.cool; c++) {
      var ca = pick(rand, coolPool, avoid(cool.map(function (x) { return x.id; })));
      used.push(ca.id); cool.push({ id: ca.id, d: round5(Math.min(ca.duration + 10, 40)), r: program.rest });
    }
    // Main block: fill until the target length is reached.
    var target = program.minutes * 60;
    var guard = 0;
    while (guard++ < 30) {
      var est = K.sessionSeconds(items.concat(cool));
      if (est >= target - 40) break;
      var cat = weightedCategory(rand, world.weights, program.family);
      var m = pick(rand, mainPool(cat), avoid());
      var dur = m.category === 'family' ? m.duration : m.duration + (m.duration <= 20 ? Math.min(10, program.extra) : program.extra); // short holds stay short
      if (m.tags.indexOf('jump') >= 0) dur = Math.min(dur, 40); // jumping stays short
      add(m, round5(dur));
    }
    // Grand finale on the last day of each world: always a family challenge before the cool-down.
    if (day === world.to && !items.some(function (it) { return K.activityById[it.id].category === 'family'; })) {
      var f = pick(rand, mainPool('family'), avoid());
      add(f, f.duration);
    }
    return items.concat(cool);
  };

  K.isActiveWeekday = function (profile, iso) { return (profile.days || []).indexOf(K.weekday(iso)) >= 0; };

  /* Builds the 30-day schedule. Day 1 (kick-off) and Day 30 (grand finale) are always adventure days. */
  K.generateSchedule = function (programKey, profile, salt) {
    var program = K.programByKey[programKey] || K.PROGRAMS[0];
    var schedule = []; var recent = [];
    for (var day = 1; day <= 30; day++) {
      var iso = K.dateAdd(profile.startDate, day - 1);
      var demo = K.demo();
      var active = day === 1 || day === 30 || (demo && day === demo.lastDay) || K.isActiveWeekday(profile, iso);
      var world = K.worldForDay(day);
      var entry = { day: day, rest: !active, title: world.missions[day - world.from], items: [], edited: false };
      if (K.isLocked(day)) lockEntry(entry);
      else if (active) {
        entry.items = K.buildSession(program, day, recent, salt);
        recent = entry.items.map(function (i) { return i.id; }).concat(recent).slice(0, 14);
      }
      schedule.push(entry);
    }
    return schedule;
  };

  /* Re-applies the weekly rhythm to days from `fromDay` on, keeping sessions already planned or edited. */
  K.applyWeekdays = function (state, fromDay) {
    var program = K.programByKey[state.profile.program] || K.PROGRAMS[0];
    var recent = [];
    state.schedule.forEach(function (e) {
      if (e.day < fromDay) { if (!e.rest) recent = e.items.map(function (i) { return i.id; }); return; }
      if (state.sessions && state.sessions[e.day]) return; // completed days never change
      if (K.isLocked(e.day)) { lockEntry(e); return; }
      delete e.locked; // a day locked in the demo opens in the full version
      var iso = K.dateAdd(state.profile.startDate, e.day - 1);
      var demo = K.demo();
      var active = e.day === 1 || e.day === 30 || (demo && e.day === demo.lastDay) || K.isActiveWeekday(state.profile, iso);
      e.rest = !active;
      if (active && !e.items.length) e.items = K.buildSession(program, e.day, recent, 'w');
      if (active) recent = e.items.map(function (i) { return i.id; });
    });
  };
})(window.K3L = window.K3L || {});
