/* GENERATED from core/js/store.js by tools/build_edition.mjs — edit the core file, then rebuild. */
/* 3L Kids — State, persistence, rewards and badges (shared).
 * Stars are never stored as a number: they are derived from unique award keys,
 * so refreshing or replaying can never award the same stars twice.
 *   10 stars per activity slot ("day:index") · 30 bonus stars per completed day.
 */
(function (K) {
  'use strict';
  var E = function () { return window.K3L_EDITION || {}; };
  var SCHEMA = 1;
  K.STAR_ACTIVITY = 10; K.STAR_SESSION = 30;

  K.storageKey = function () { return E().storageKey || '3l-kids-v1'; };
  K.storageOk = true;

  K.defaultRewards = function () {
    return [
      { id: 'r1', title: 'Choose the family movie', stars: 150, enjoyed: false },
      { id: 'r2', title: 'Extra story time', stars: 300, enjoyed: false },
      { id: 'r3', title: 'Family game night', stars: 500, enjoyed: false },
      { id: 'r4', title: 'Family picnic', stars: 800, enjoyed: false },
      { id: 'r5', title: 'Choose a weekend activity', stars: 1200, enjoyed: false }
    ];
  };

  K.freshState = function () {
    var start = K.isoDate(new Date());
    return {
      app: '3l-kids', edition: E().id || 'boys', schema: SCHEMA,
      createdAt: new Date().toISOString(), updatedAt: null,
      profile: { nickname: '', age: 8, avatar: (E().avatars || ['fox'])[0], startDate: start, days: K.programByKey.superkid.days.slice(), program: 'superkid', sound: true, onboarded: false },
      schedule: [], awards: {}, sessions: {}, inProgress: null, favorites: [],
      rewards: K.defaultRewards(), badges: {}, celebrated: {}, lastBackup: null
    };
  };

  function valid(s) {
    return s && s.app === '3l-kids' && s.profile && Array.isArray(s.schedule) && typeof s.awards === 'object' && typeof s.sessions === 'object';
  }
  function upgrade(s) {
    var f = K.freshState();
    Object.keys(f).forEach(function (k) { if (s[k] === undefined) s[k] = f[k]; });
    Object.keys(f.profile).forEach(function (k) { if (s.profile[k] === undefined) s.profile[k] = f.profile[k]; });
    s.schema = SCHEMA;
    return s;
  }

  K.load = function () {
    var raw = null;
    try { raw = localStorage.getItem(K.storageKey()); localStorage.setItem('__3l_test', '1'); localStorage.removeItem('__3l_test'); }
    catch (e) { K.storageOk = false; }
    var s = null;
    try { s = raw ? JSON.parse(raw) : null; } catch (e) { s = null; }
    if (!valid(s)) { // try the safety copy
      try { var b = JSON.parse(localStorage.getItem(K.storageKey() + '-safety') || 'null'); if (valid(b)) s = b; } catch (e) { /* ignore */ }
    }
    K.state = valid(s) ? upgrade(s) : K.freshState();
    return K.state;
  };

  var timer = null, pending = null;
  K.save = function (now) {
    K.state.updatedAt = new Date().toISOString();
    var write = function () {
      try {
        var json = JSON.stringify(K.state);
        localStorage.setItem(K.storageKey(), json);
        localStorage.setItem(K.storageKey() + '-safety', json);
        K.storageOk = true;
      } catch (e) { K.storageOk = false; }
    };
    clearTimeout(timer); pending = null;
    if (now) write(); else { pending = write; timer = setTimeout(function () { pending = null; write(); }, 150); }
  };
  // On leaving, write only changes that are still waiting: an idle (possibly older) tab must never
  // overwrite progress saved meanwhile by another tab or window of the app.
  window.addEventListener('pagehide', function () { if (pending) { clearTimeout(timer); var w = pending; pending = null; w(); } });
  // Another tab or window of the app saved: adopt its newer state so both stay in step.
  window.addEventListener('storage', function (e) {
    if (e.key !== K.storageKey() || !e.newValue) return;
    var s; try { s = JSON.parse(e.newValue); } catch (x) { return; }
    if (!valid(s) || (K.state && K.state.updatedAt && s.updatedAt && s.updatedAt <= K.state.updatedAt)) return;
    clearTimeout(timer); pending = null;
    K.state = upgrade(s);
    if (K.onExternalChange) K.onExternalChange();
  });

  /* ---------- backup ---------- */
  K.exportBackup = function () {
    var s = K.state; s.lastBackup = new Date().toISOString(); K.save(true);
    var blob = new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' });
    var name = '3L-Kids-' + (E().id || 'kids') + '-backup-' + (s.profile.nickname || 'adventure').replace(/[^a-z0-9]+/gi, '-') + '-' + K.isoDate(new Date()) + '.json';
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    return name;
  };
  K.parseBackup = function (text) {
    var s; try { s = JSON.parse(text); } catch (e) { throw new Error('This file is not a 3L Kids backup (it could not be read).'); }
    if (!valid(s)) throw new Error('This file is not a 3L Kids backup.');
    if (s.schedule.length !== 30) throw new Error('This backup looks damaged (the 30-day plan is incomplete).');
    // Every planned activity must exist in this app (a backup from the full version cannot open in the demo).
    var unknown = s.schedule.some(function (e) { return (e.items || []).some(function (it) { return !K.activityById[it.id]; }); });
    if (unknown) throw new Error(K.demo() ? 'This backup comes from the full version of the app. Please restore it there.' : 'This backup was made with a different version of the app and cannot be opened here.');
    s = upgrade(s);
    // A backup from the demo: open the days that were locked, using the weekly rhythm of the profile.
    var firstLocked = 0;
    s.schedule.forEach(function (e) { if (e.locked && !K.isLocked(e.day) && !firstLocked) firstLocked = e.day; });
    if (firstLocked) K.applyWeekdays(s, firstLocked);
    if (K.demo()) s.schedule.forEach(function (e) { if (K.isLocked(e.day) && !s.sessions[e.day]) { e.rest = true; e.locked = true; e.items = []; } });
    return s;
  };
  K.restore = function (s) { K.state = s; K.save(true); };
  K.reset = function () { var keep = K.state.profile.sound; K.state = K.freshState(); K.state.profile.sound = keep; K.save(true); };

  /* ---------- dates & status ---------- */
  K.today = function () { return K.isoDate(new Date()); };
  K.dayDate = function (day) { return K.dateAdd(K.state.profile.startDate, day - 1); };
  K.todayDayNumber = function () { // can be < 1 (not started) or > 30 (finished period)
    var p = K.state.profile.startDate.split('-'); var s = new Date(+p[0], +p[1] - 1, +p[2]);
    var t = new Date(); t = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    return Math.round((t - s) / 86400000) + 1;
  };
  K.entry = function (day) { return K.state.schedule[day - 1]; };
  K.status = function (day) {
    if (K.isLocked(day)) return 'locked';
    if (K.state.sessions[day]) return 'done';
    var e = K.entry(day); if (!e || e.rest) return 'rest';
    var t = K.todayDayNumber();
    if (day === t) return 'today';
    return day < t ? 'open' : 'upcoming';
  };
  K.activeDays = function () { return K.state.schedule.filter(function (e) { return !e.rest; }).map(function (e) { return e.day; }); };

  /* The next adventure to offer: a paused one, today, the earliest one waiting, or the next upcoming one. */
  K.mission = function () {
    var ip = K.state.inProgress; if (ip && K.entry(ip.day) && !K.entry(ip.day).rest && !K.state.sessions[ip.day]) return { day: ip.day, kind: 'resume' };
    var t = K.todayDayNumber();
    if (t >= 1 && t <= 30 && K.status(t) === 'today') return { day: t, kind: 'today' };
    var days = K.activeDays().filter(function (d) { return !K.state.sessions[d]; });
    var open = days.filter(function (d) { return d < t; });
    if (open.length) return { day: open[0], kind: 'open' };
    if (days.length) return { day: days[0], kind: t < 1 ? 'early' : 'next' };
    return null;
  };

  /* ---------- awards ---------- */
  K.awardActivity = function (day, index) {
    var key = day + ':' + index;
    if (K.state.awards[key]) return 0;
    var it = K.entry(day).items[index];
    K.state.awards[key] = { id: it.id, sec: it.d, at: new Date().toISOString() };
    K.save(); return K.STAR_ACTIVITY;
  };
  K.completeSession = function (day) {
    if (K.state.sessions[day]) return 0;
    var e = K.entry(day);
    var done = e.items.filter(function (it, i) { return K.state.awards[day + ':' + i]; }).length;
    K.state.sessions[day] = { at: new Date().toISOString(), activities: done, planned: e.items.length };
    K.save(); return K.STAR_SESSION;
  };
  K.totalStars = function () {
    return Object.keys(K.state.awards).length * K.STAR_ACTIVITY + Object.keys(K.state.sessions).length * K.STAR_SESSION;
  };
  K.dayStars = function (day) {
    var n = Object.keys(K.state.awards).filter(function (k) { return k.split(':')[0] === String(day); }).length * K.STAR_ACTIVITY;
    return n + (K.state.sessions[day] ? K.STAR_SESSION : 0);
  };

  /* ---------- stats ---------- */
  K.stats = function () {
    var s = K.state, byCat = {}, byAct = {}, dance = 0, sec = 0;
    K.CATEGORIES.forEach(function (c) { byCat[c.key] = 0; });
    Object.keys(s.awards).forEach(function (k) {
      var a = K.activityById[s.awards[k].id]; if (!a) return;
      byCat[a.category]++; byAct[a.id] = (byAct[a.id] || 0) + 1; sec += s.awards[k].sec || a.duration;
      if (a.tags.indexOf('dance') >= 0) dance++;
    });
    var weeks = [];
    for (var w = 0; w < 5; w++) {
      var from = w * 7 + 1, to = Math.min(30, from + 6), planned = 0, done = 0;
      for (var d = from; d <= to; d++) { if (!K.entry(d).rest) planned++; if (s.sessions[d]) done++; }
      weeks.push({ label: w < 4 ? 'Week ' + (w + 1) : 'Days 29–30', planned: planned, done: done });
    }
    var top = Object.keys(byAct).sort(function (a, b) { return byAct[b] - byAct[a]; }).slice(0, 5);
    return {
      sessions: Object.keys(s.sessions).length, planned: K.activeDays().length,
      activities: Object.keys(s.awards).length, minutes: Math.round(sec / 60), stars: K.totalStars(),
      byCat: byCat, byAct: byAct, top: top, dance: dance, weeks: weeks,
      badges: Object.keys(s.badges).length
    };
  };

  /* ---------- badges ---------- */
  K.BADGES = [
    { key: 'first',    name: 'First Adventure',          desc: 'Complete your very first adventure day.', shape: 'star',   color: '#FFD34E', test: function (t) { return t.sessions >= 1; }, goal: function (t) { return [t.sessions, 1]; } },
    { key: 'explorer', name: 'Little Explorer',          desc: 'Complete 10 activities.',                 shape: 'compass',color: '#55D6A4', test: function (t) { return t.activities >= 10; }, goal: function (t) { return [t.activities, 10]; } },
    { key: 'animal',   name: 'Animal Master',            desc: 'Complete 10 Animal Adventures.',          shape: 'paw',    color: '#1FA971', test: function (t) { return t.byCat.animal >= 10; }, goal: function (t) { return [t.byCat.animal, 10]; } },
    { key: 'balance',  name: 'Balance Hero',             desc: 'Complete 8 Balance & Coordination games.',shape: 'balance',color: '#FFB703', test: function (t) { return t.byCat.balance >= 8; }, goal: function (t) { return [t.byCat.balance, 8]; } },
    { key: 'dance',    name: 'Dance Superstar',          desc: 'Dance 3 times (Dance Party, Freeze Dance or Family Dance).', shape: 'music', color: '#FF7BA9', test: function (t) { return t.dance >= 3; }, goal: function (t) { return [t.dance, 3]; } },
    { key: 'family',   name: 'Family Champion',          desc: 'Play 5 Family Challenges together.',      shape: 'family', color: '#FF914D', test: function (t) { return t.byCat.family >= 5; }, goal: function (t) { return [t.byCat.family, 5]; } },
    { key: 'five',     name: 'Five Adventures',          desc: 'Complete 5 adventure days.',              shape: 'five',   color: '#60BFFF', test: function (t) { return t.sessions >= 5; }, goal: function (t) { return [t.sessions, 5]; } },
    { key: 'ten',      name: 'Ten Adventures',           desc: 'Complete 10 adventure days.',             shape: 'ten',    color: '#5B5BD6', test: function (t) { return t.sessions >= 10; }, goal: function (t) { return [t.sessions, 10]; } },
    { key: 'halfway',  name: 'Halfway Hero',             desc: 'Complete half of your adventure days.',   shape: 'flag',   color: '#08665D', test: function (t) { return !K.demo() && t.planned > 0 && t.sessions >= Math.ceil(t.planned / 2); }, goal: function (t) { return [t.sessions, Math.ceil(t.planned / 2)]; } },
    { key: 'champion', name: '30-Day Champion',          desc: 'Complete every adventure day of the challenge.', shape: 'trophy', color: '#E0A800', test: function (t) { return !K.demo() && t.planned > 0 && t.sessions >= t.planned; }, goal: function (t) { return [t.sessions, t.planned]; } }
  ];
  K.WORLDS.forEach(function (w) {
    K.BADGES.push({ key: 'world_' + w.key, world: w.key, name: w.badge, desc: 'Complete every adventure day in ' + w.name + '.', shape: 'world_' + w.key, color: w.color,
      test: function () { var d = worldDays(w); return d.length > 0 && d.every(function (x) { return K.state.sessions[x]; }); },
      goal: function () { var d = worldDays(w); return [d.filter(function (x) { return K.state.sessions[x]; }).length, d.length]; } });
  });
  function worldDays(w) { var r = []; for (var d = w.from; d <= w.to; d++) if (!K.entry(d).rest) r.push(d); return r; }
  K.worldDays = worldDays;

  /* Checks all badges; returns the ones newly earned (each is earned once, forever). */
  K.evaluateBadges = function () {
    var t = K.stats(), fresh = [];
    K.BADGES.forEach(function (b) {
      if (!K.state.badges[b.key] && b.test(t)) { K.state.badges[b.key] = K.today(); fresh.push(b); }
    });
    if (fresh.length) K.save();
    return fresh;
  };

  K.certificateUnlocked = function () { return !!K.state.badges.champion; };
})(window.K3L = window.K3L || {});
