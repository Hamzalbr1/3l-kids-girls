/* GENERATED from core/js/app.js by tools/build_edition.mjs — edit the core file, then rebuild. */
/* 3L Kids — Application UI (shared by every edition). */
(function (K) {
  'use strict';
  const E = window.K3L_EDITION || {};
  const esc = K.esc, icon = K.icon;
  const A = (id) => K.activityById[id];
  const catOf = (a) => K.categoryByKey[a.category];
  const $ = (s, r) => (r || document).querySelector(s);
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const rnd = (n) => Math.floor(Math.random() * n);
  const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ui = { parentOK: false, libCat: 'all', libQ: '', ptab: 'overview', forceCert: false, ob: null };
  let app;

  const NAV = [
    { k: 'profile', n: '01', label: 'My Profile', short: 'Profile', icon: 'user' },
    { k: 'map', n: '02', label: 'My Adventure', short: 'Map', icon: 'map', bottom: true },
    { k: 'today', n: '03', label: "Today's Activities", short: 'Today', icon: 'sun', bottom: true },
    { k: 'library', n: '04', label: 'Activity Library', short: 'Library', icon: 'book', bottom: true },
    { k: 'awards', n: '05', label: 'My Achievements', short: 'Awards', icon: 'trophy', bottom: true },
    { k: 'parent', n: '06', label: 'Parent Zone', short: 'Parents', icon: 'parent', bottom: true },
    { k: 'certificate', n: '07', label: 'My Certificate', short: 'Certificate', icon: 'medal' }
  ];
  const CHEERS = ['Amazing job!', "You're doing great!", 'Keep exploring!', 'What a champion!', 'Look at you go!', 'Every little move counts!'];
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const WD_ORDER = [1, 2, 3, 4, 5, 6, 0];

  /* ---------- formatting ---------- */
  function d8(iso) { const p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmtDate(iso, long) { return d8(iso).toLocaleDateString('en-US', long ? { weekday: 'long', month: 'long', day: 'numeric' } : { weekday: 'short', month: 'short', day: 'numeric' }); }
  function fmtMin(sec) { const m = Math.round(sec / 60); return m < 1 ? 'under 1 min' : m + ' min'; }
  function fmtSec(sec) { const m = Math.floor(sec / 60), s = sec % 60; return m ? m + ' min' + (s ? ' ' + s + ' s' : '') : s + ' s'; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function go(view) { location.hash = '#/' + view; }
  function hasAwards(day) { return Object.keys(K.state.awards).some((k) => k.split(':')[0] === String(day)); }
  function locked(day) { return !!K.state.sessions[day] || hasAwards(day); }

  /* ---------- small UI helpers ---------- */
  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.classList.add('out'), 2400); setTimeout(() => t.remove(), 2900);
  }
  function confetti(n) {
    if (reduced()) return;
    const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    const colors = ['#55D6A4', '#60BFFF', '#FFD34E', '#FF914D', '#FF7BA9', '#B49CFF'];
    for (let i = 0; i < (n || 70); i++) {
      const s = document.createElement('i');
      s.style.cssText = `--x:${Math.random() * 100}vw;--dx:${Math.random() * 30 - 15}vw;--r:${Math.random() * 900}deg;--d:${1.8 + Math.random() * 1.6}s;--delay:${Math.random() * 0.4}s;background:${colors[i % colors.length]};${i % 3 ? '' : 'border-radius:50%;'}`;
      box.appendChild(s);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 4200);
  }
  function progressBar(pct, label, cls) {
    pct = Math.max(0, Math.min(100, Math.round(pct)));
    return `<div class="progress ${cls || ''}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(label || 'Progress')}"><i style="--p:${pct}%"></i></div>`;
  }
  function catChip(c) { return `<span class="chip cat" style="--c:${c.color};--cd:${c.deep}">${icon(c.icon)} ${esc(c.name)}</span>`; }
  function catDot(a) { const c = catOf(a); return `<span class="cat-dot" style="--c:${c.color};--cd:${c.deep}" title="${esc(c.name)}">${icon(c.icon)}</span>`; }

  /* ---------- modals ---------- */
  const modals = [];
  function modal(o) {
    const wrap = document.createElement('div'); wrap.className = 'modal-wrap';
    const id = 'mt' + Math.random().toString(36).slice(2);
    wrap.innerHTML = `<div class="modal ${o.cls || ''}" role="dialog" aria-modal="true" aria-labelledby="${id}"><div class="modal-head" ${o.color ? `style="--wc:${o.color}"` : ''}><h2 id="${id}">${o.title}</h2><button type="button" class="icon-btn" data-m="close" aria-label="Close">${icon('x')}</button></div><div class="modal-body">${o.html}</div></div>`;
    const prev = document.activeElement;
    const h = o.handlers || {};
    const m = {
      el: wrap, body: wrap.querySelector('.modal-body'), closed: false,
      close() { if (m.closed) return; m.closed = true; wrap.classList.remove('in'); setTimeout(() => wrap.remove(), 180); modals.splice(modals.indexOf(m), 1); if (o.onClose) o.onClose(); if (prev && prev.focus && document.contains(prev)) prev.focus({ preventScroll: true }); },
      set(html) { m.body.innerHTML = html; }
    };
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) return m.close();
      const b = e.target.closest('[data-m]'); if (!b || !wrap.contains(b) || b.disabled) return;
      if (b.dataset.m === 'close') return m.close();
      if (h[b.dataset.m]) h[b.dataset.m](b, e, m);
    });
    wrap.addEventListener('change', (e) => h.$change && h.$change(e.target, e, m));
    wrap.addEventListener('input', (e) => h.$input && h.$input(e.target, e, m));
    document.body.appendChild(wrap); modals.push(m);
    requestAnimationFrame(() => {
      wrap.classList.add('in');
      const f = wrap.querySelector('[autofocus]') || wrap.querySelector('[data-m="close"]');
      if (f) f.focus({ preventScroll: true });
    });
    if (o.onMount) o.onMount(m);
    return m;
  }
  function closeAllModals() { modals.slice().forEach((m) => m.close()); }
  function confirmBox(o) {
    return new Promise((res) => {
      let answered = false;
      const m = modal({
        title: o.title, cls: 'small',
        html: `<p class="lead">${o.text}</p><div class="btn-row end"><button type="button" class="btn ghost" data-m="no">${o.cancel || 'Cancel'}</button><button type="button" class="btn ${o.danger ? 'danger' : 'primary'}" data-m="yes" autofocus>${o.ok || 'Yes'}</button></div>`,
        handlers: { yes: () => { answered = true; m.close(); res(true); }, no: () => m.close() },
        onClose: () => { if (!answered) res(false); }
      });
    });
  }
  function parentGate(cb) {
    if (ui.parentOK) return cb();
    const a = 5 + rnd(5), b = 3 + rnd(7);
    const check = (m) => {
      if (+m.el.querySelector('input').value === a + b) { ui.parentOK = true; m.close(); cb(); }
      else { const err = m.el.querySelector('.gate-err'); err.hidden = false; m.el.querySelector('input').select(); }
    };
    const m = modal({
      title: 'Grown-ups only', cls: 'small',
      html: `<p class="lead">This area is for parents. Please ask a grown-up to answer:</p><label class="gate-q" for="gateIn">What is ${a} + ${b}?</label><input id="gateIn" class="input big" inputmode="numeric" pattern="[0-9]*" autocomplete="off" autofocus><p class="gate-err" role="alert" hidden>Not quite. Try again!</p><div class="btn-row end"><button type="button" class="btn primary" data-m="ok">Continue</button></div>`,
      handlers: { ok: (b2, e, mm) => check(mm) }
    });
    m.el.querySelector('input').addEventListener('keydown', (e) => { if (e.key === 'Enter') check(m); });
  }

  /* ---------- init & routing ---------- */
  function init() {
    K.load();
    app = document.getElementById('app');
    const theme = E.theme || {};
    Object.keys(theme).forEach((k) => document.documentElement.style.setProperty('--' + k, theme[k]));
    document.title = E.productName || '3L Kids';
    document.body.insertAdjacentHTML('afterbegin', K.svgDefs);
    if (K.state.profile.onboarded && K.state.schedule.length !== 30) K.state.schedule = K.generateSchedule(K.state.profile.program, K.state.profile);
    window.addEventListener('hashchange', route);
    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', () => { if (document.hidden && P.on) { if (P.phase === 'running') pauseTimer(); if (P.media) P.media.pause(); } });
    // progress saved in another tab: refresh this one (not in the middle of an activity or an open dialog)
    K.onExternalChange = () => { if (!P.on && !document.querySelector('.modal')) route(); };
    route();
  }

  function route() {
    closeAllModals();
    if (!K.state.profile.onboarded) { stopPlayer(); return renderOnboarding(); }
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const v = parts[0] || 'map';
    if (v === 'play') return openPlayer(+parts[1]);
    if (v === 'try') return openPlayer(0, parts[1]);
    stopPlayer();
    const fn = VIEWS[v] ? v : 'map';
    renderShell(fn);
    const main = $('#view');
    main.innerHTML = VIEWS[fn]();
    if (AFTER[fn]) AFTER[fn](main);
    main.scrollTop = 0; window.scrollTo(0, 0);
    if (fn === 'parent' && !ui.parentOK) parentGate(() => route());
  }

  function renderShell(active) {
    const p = K.state.profile;
    const navItem = (n, bottom) => `<a href="#/${n.k}" class="${bottom ? 'bn' : 'sn'} ${n.k === active ? 'on' : ''}" ${n.k === active ? 'aria-current="page"' : ''}>${bottom ? '' : `<span class="sn-num">${n.n}</span>`}${icon(n.icon)}<span>${bottom ? n.short : n.label}</span></a>`;
    app.innerHTML = `
      <div class="shell">
        <aside class="side" aria-label="Main navigation">
          <a href="#/map" class="side-logo">${K.logo()}</a>
          <nav class="side-nav">${NAV.map((n) => navItem(n)).join('')}</nav>
          <p class="side-motto">Less Screen Time.<br>More Play.<br>Healthy Habits.</p>
        </aside>
        <div class="main-col">
          <header class="topbar">
            <a href="#/map" class="top-logo">${K.logo('sm')}</a>
            <a href="#/profile" class="top-me" aria-label="My profile">${K.avatarSVG(p.avatar, 'top-av')}<span>${esc(p.nickname)}</span></a>
            <a href="#/awards" class="star-pill" aria-label="${K.totalStars()} stars">${icon('star')}<b>${K.totalStars()}</b></a>
          </header>
          ${K.storageOk ? '' : `<div class="banner warn" role="alert">${icon('info')} This browser is not saving progress automatically. Grown-ups: use <a href="#/parent">Parent Zone → Backup</a> to keep a copy.</div>`}
          ${K.demo() ? `<div class="banner demo">${icon('sparkle')} <span><b>Demo version:</b> Jungle Adventure, Days 1–${K.demo().lastDay}. The full adventure has 30 days, 5 worlds and 60 activities.</span> <button type="button" class="btn small ghost" data-act="demo-info">Learn more</button></div>` : ''}
          <main id="view" class="view view-${active}" tabindex="-1"></main>
        </div>
        <nav class="bottom-nav" aria-label="Main navigation">${NAV.filter((n) => n.bottom).map((n) => navItem(n, true)).join('')}</nav>
      </div>`;
  }

  /* ---------- delegated events ---------- */
  const ACT = {};
  function onClick(e) {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled || b.closest('.modal-wrap [data-m]')) return;
    const fn = ACT[b.dataset.act]; if (!fn) return;
    e.preventDefault(); fn(b, e);
  }
  const CHG = {}, INP = {};
  function onChange(e) { const t = e.target.closest('[data-chg]'); if (t && CHG[t.dataset.chg] && !t.closest('.modal-wrap')) CHG[t.dataset.chg](t, e); }
  function onInput(e) { const t = e.target.closest('[data-inp]'); if (t && INP[t.dataset.inp] && !t.closest('.modal-wrap')) INP[t.dataset.inp](t, e); }
  function onKey(e) {
    if (e.key === 'Escape' && modals.length) { modals[modals.length - 1].close(); return; }
    if (!P.on || modals.length || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); ACT['pl-toggle'](); }
    if (e.key === 'ArrowRight' && !P.layer) ACT['pl-next']();
    if (e.key === 'ArrowLeft' && !P.layer) ACT['pl-prev']();
  }
  ACT.nav = (b) => go(b.dataset.to);

  /* =========================================================
   * 01 — ONBOARDING
   * ======================================================= */
  function renderOnboarding() {
    if (!ui.ob) ui.ob = { step: 0, d: clone(K.state.profile), err: '' };
    const { step, d } = ui.ob;
    const avatars = E.avatars || Object.keys(K.AVATARS);
    const dots = [0, 1, 2, 3, 4].map((i) => `<i class="${i === step ? 'on' : i < step ? 'done' : ''}"></i>`).join('');
    const prog = K.programByKey[d.program];
    let body = '';
    if (step === 0) {
      body = `
        <div class="ob-hero">
          <div class="ob-avatars" aria-hidden="true">${avatars.slice(0, 5).map((k, i) => `<span style="--i:${i}">${K.avatarSVG(k)}</span>`).join('')}</div>
          <h1>Welcome to 3L Kids!<br><span>Ready for your 30-day adventure?</span></h1>
          <p class="motto">Less Screen Time. More Play. Healthy Habits.</p>
          ${K.demo() ? `<p class="demo-note">${icon('sparkle')} <b>Free demo:</b> play the Jungle Adventure (Days 1–${K.demo().lastDay}). The full adventure has 30 days, 5 worlds and 60 activities.</p>` : ''}
          <button type="button" class="btn sun xl" data-act="ob-next">${icon('sparkle')} Let's set it up</button>
        </div>
        <details class="parent-intro" open>
          <summary>${icon('info')} For grown-ups: how it works</summary>
          <ul>
            <li><b>Short, playful sessions</b> with a gentle warm-up, fun activities, rest breaks and a calm cool-down.</li>
            <li><b>A 30-day adventure map</b> across five worlds. Your child earns stars and badges, with no pressure and no penalty for missed days.</li>
            <li><b>Parent Zone</b> (behind a simple grown-ups check): edit the plan, set rewards, follow progress and save a backup.</li>
            <li><b>Private by design:</b> no account, no email, nothing sent online. Progress is saved in this browser on this device.</li>
            <li>Please stay nearby while your child moves, and stop if anything hurts.</li>
          </ul>
          <p class="muted small">© 2026 3L – Live Life Limitless. Personal family use only: please don't share or resell. Full privacy and terms: Parent Zone → Privacy &amp; terms.</p>
        </details>`;
    } else if (step === 1) {
      body = `
        <h2 class="ob-title">What should we call you?</h2>
        <p class="ob-sub">A nickname is perfect. No real name needed!</p>
        <input class="input xl" id="obNick" maxlength="16" placeholder="e.g. ${esc(E.nicknameExample || 'Captain Leo')}" value="${esc(d.nickname)}" data-inp="ob-nick" aria-label="Nickname" autocomplete="off">
        ${ui.ob.err ? `<p class="form-err" role="alert">${ui.ob.err}</p>` : ''}
        <h3 class="ob-q">How old are you?</h3>
        <div class="chips big" role="radiogroup" aria-label="Age">${[6, 7, 8, 9, 10, 11, 12].map((a) => `<button type="button" role="radio" aria-checked="${d.age === a}" class="chip ${d.age === a ? 'on' : ''}" data-act="ob-age" data-v="${a}">${a}</button>`).join('')}</div>`;
    } else if (step === 2) {
      body = `
        <h2 class="ob-title">Pick your adventure buddy!</h2>
        <p class="ob-sub">This is you on the adventure map.</p>
        <div class="avatar-grid" role="radiogroup" aria-label="Avatar">${avatars.map((k) => `<button type="button" role="radio" aria-checked="${d.avatar === k}" class="av-opt ${d.avatar === k ? 'on' : ''}" data-act="ob-avatar" data-v="${k}">${K.avatarSVG(k)}<span>${esc(K.AVATARS[k].name)}</span></button>`).join('')}</div>`;
    } else if (step === 3) {
      body = `
        <h2 class="ob-title">Choose your program</h2>
        <p class="ob-sub">Grown-ups can change it any time in the Parent Zone.</p>
        <div class="program-grid" role="radiogroup" aria-label="Program">${K.PROGRAMS.map((pr, i) => `
          <button type="button" role="radio" aria-checked="${d.program === pr.key}" class="program-card ${d.program === pr.key ? 'on' : ''}" data-act="ob-program" data-v="${pr.key}" style="--pc:${['#55D6A4', '#60BFFF', '#FF914D', '#FFD34E'][i]}">
            <span class="pc-level">${pr.key === 'custom' ? icon('edit') : '<b>' + (i + 1) + '</b>'}</span>
            <span class="pc-name">${esc(pr.name)}</span><span class="pc-blurb">${esc(pr.blurb)}</span>
          </button>`).join('')}</div>`;
    } else {
      const cnt = d.days.length;
      body = `
        <h2 class="ob-title">When does the adventure start?</h2>
        <div class="form-grid">
          <label class="field"><span>Start date</span><input type="date" class="input" value="${d.startDate}" data-chg="ob-start"></label>
          <div class="field"><span>Sound effects</span><button type="button" class="toggle ${d.sound ? 'on' : ''}" data-act="ob-sound" aria-pressed="${d.sound}">${icon(d.sound ? 'sound' : 'mute')} ${d.sound ? 'On' : 'Off'}</button></div>
        </div>
        <h3 class="ob-q">Adventure days</h3>
        <div class="chips big week" role="group" aria-label="Adventure days">${WD_ORDER.map((w) => `<button type="button" aria-pressed="${d.days.indexOf(w) >= 0}" class="chip ${d.days.indexOf(w) >= 0 ? 'on' : ''}" data-act="ob-day" data-v="${w}">${WD[w]}</button>`).join('')}</div>
        <p class="hint">${prog.key === 'custom' ? 'Pick any days you like.' : `${esc(prog.name)} suggests ${prog.perWeek} days a week.`} You picked ${plural(cnt, 'day')}. Other days are rest days. Day 1 and Day 30 are always adventure days.</p>
        ${ui.ob.err ? `<p class="form-err" role="alert">${ui.ob.err}</p>` : ''}
        <div class="ob-summary">${K.avatarSVG(d.avatar)}<div><b>${esc(d.nickname)}</b>, age ${d.age}<br>${esc(prog.name)} · starts ${fmtDate(d.startDate)}</div></div>
        <button type="button" class="btn sun xl wide" data-act="ob-finish">${icon('rocket')} Let's Start My Adventure!</button>`;
    }
    app.innerHTML = `
      <div class="onboard">
        <div class="ob-card ${step === 0 ? 'hero' : ''}">
          <div class="ob-top">${step > 0 ? `<button type="button" class="icon-btn" data-act="ob-back" aria-label="Back">${icon('left')}</button>` : '<span></span>'}${K.logo()}<div class="ob-dots" aria-label="Step ${step + 1} of 5">${dots}</div></div>
          <div class="ob-body">${body}</div>
          ${step > 0 && step < 4 ? `<div class="ob-foot"><button type="button" class="btn primary big" data-act="ob-next">Next ${icon('right')}</button></div>` : ''}
        </div>
      </div>`;
    const nick = $('#obNick'); if (nick) nick.focus();
  }
  ACT['ob-next'] = () => {
    const ob = ui.ob; ob.err = '';
    if (ob.step === 1) {
      ob.d.nickname = ob.d.nickname.trim();
      if (!ob.d.nickname) { ob.err = 'Please type a nickname to continue.'; return renderOnboarding(); }
    }
    ob.step = Math.min(4, ob.step + 1); renderOnboarding(); K.sound('tap');
  };
  ACT['ob-back'] = () => { ui.ob.err = ''; ui.ob.step = Math.max(0, ui.ob.step - 1); renderOnboarding(); };
  INP['ob-nick'] = (t) => { ui.ob.d.nickname = t.value.slice(0, 16); };
  ACT['ob-age'] = (b) => { ui.ob.d.age = +b.dataset.v; renderOnboarding(); };
  ACT['ob-avatar'] = (b) => { ui.ob.d.avatar = b.dataset.v; renderOnboarding(); K.sound('tap'); };
  ACT['ob-program'] = (b) => { ui.ob.d.program = b.dataset.v; if (b.dataset.v !== 'custom') ui.ob.d.days = K.programByKey[b.dataset.v].days.slice(); renderOnboarding(); };
  ACT['ob-day'] = (b) => { const d = ui.ob.d.days, v = +b.dataset.v, i = d.indexOf(v); if (i >= 0) d.splice(i, 1); else d.push(v); d.sort(); renderOnboarding(); };
  ACT['ob-sound'] = () => { ui.ob.d.sound = !ui.ob.d.sound; renderOnboarding(); };
  CHG['ob-start'] = (t) => { if (t.value) ui.ob.d.startDate = t.value; renderOnboarding(); };
  ACT['ob-finish'] = () => {
    const d = ui.ob.d;
    if (!d.days.length) { ui.ob.err = 'Please pick at least one adventure day.'; return renderOnboarding(); }
    d.onboarded = true;
    K.state.profile = d;
    K.state.schedule = K.generateSchedule(d.program, d);
    K.save(true); ui.ob = null;
    location.hash = '#/map'; route();
    confetti(110); K.sound('fanfare');
    toast(`Welcome, ${d.nickname}! Your adventure map is ready.`);
  };

  /* =========================================================
   * VIEWS
   * ======================================================= */
  const VIEWS = {}, AFTER = {};

  /* ---------- 01 Profile ---------- */
  VIEWS.profile = () => {
    const p = K.state.profile, avatars = E.avatars || Object.keys(K.AVATARS), prog = K.programByKey[p.program];
    return `
      <header class="page-head"><p class="eyebrow">01 · Welcome & My Profile</p><h1>My Profile</h1></header>
      <section class="card profile-card">
        <div class="profile-id">${K.avatarSVG(p.avatar, 'xl')}<div><h2>${esc(p.nickname)}</h2><p class="muted">Age ${p.age} · ${esc(prog.name)}</p><p class="muted">Adventure started ${fmtDate(p.startDate, true)}</p></div></div>
        <div class="form-grid">
          <label class="field"><span>Nickname</span><input class="input" maxlength="16" value="${esc(p.nickname)}" data-chg="pf-nick"></label>
          <label class="field"><span>Age</span><select class="input" data-chg="pf-age">${[6, 7, 8, 9, 10, 11, 12].map((a) => `<option ${a === p.age ? 'selected' : ''}>${a}</option>`).join('')}</select></label>
          <div class="field"><span>Sound effects</span><button type="button" class="toggle ${p.sound ? 'on' : ''}" data-act="pf-sound" aria-pressed="${p.sound}">${icon(p.sound ? 'sound' : 'mute')} ${p.sound ? 'On' : 'Off'}</button></div>
        </div>
        <h3>My adventure buddy</h3>
        <div class="avatar-grid sm" role="radiogroup" aria-label="Avatar">${avatars.map((k) => `<button type="button" role="radio" aria-checked="${p.avatar === k}" class="av-opt ${p.avatar === k ? 'on' : ''}" data-act="pf-avatar" data-v="${k}">${K.avatarSVG(k)}<span>${esc(K.AVATARS[k].name)}</span></button>`).join('')}</div>
      </section>
      <section class="card soft">
        <h3>${icon('info')} For grown-ups</h3>
        <p>Program, adventure days, schedule, rewards and backups are in the <a href="#/parent">Parent Zone</a>. No personal data is collected: everything stays in this browser.</p>
      </section>`;
  };
  CHG['pf-nick'] = (t) => { const v = t.value.trim().slice(0, 16); if (!v) { t.value = K.state.profile.nickname; return toast('A nickname is needed.'); } K.state.profile.nickname = v; K.save(); route(); toast('Saved!'); };
  CHG['pf-age'] = (t) => { K.state.profile.age = +t.value; K.save(); toast('Saved!'); };
  ACT['pf-avatar'] = (b) => { K.state.profile.avatar = b.dataset.v; K.save(); route(); K.sound('tap'); };
  ACT['pf-sound'] = () => { K.state.profile.sound = !K.state.profile.sound; K.save(); route(); K.sound('tap'); };

  /* ---------- 02 Adventure map ---------- */
  const MAP_H = 620;
  const MAP_POS = [[180, 84], [274, 172], [212, 276], [94, 356], [124, 464], [196, 552]];
  function catmull(p) {
    let d = `M${p[0][0]},${p[0][1]}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1.map(Math.round)} ${c2.map(Math.round)} ${p2}`;
    }
    return d;
  }
  const STATUS_LABEL = { done: 'Completed', today: "Today's adventure", open: 'Ready to play', upcoming: 'Upcoming', rest: 'Rest day', locked: 'Full version' };

  function worldBand(w, wi, mission) {
    const pts = MAP_POS.map(([x, y]) => [wi % 2 ? 360 - x : x, y]);
    const path = catmull([[wi % 2 ? 164 : 196, -30], ...pts, [wi % 2 ? 196 : 164, MAP_H + 30]]);
    const days = K.worldDays(w), done = days.filter((d) => K.state.sessions[d]).length;
    const badge = K.BADGES.find((b) => b.key === 'world_' + w.key), got = !!K.state.badges[badge.key];
    const nodes = pts.map(([x, y], i) => {
      const day = w.from + i, st = K.status(day), cur = mission && mission.day === day;
      return `<button type="button" class="node ${st} ${cur ? 'current' : ''}" style="left:${(x / 3.6).toFixed(2)}%;top:${(y / MAP_H * 100).toFixed(2)}%" data-act="day-open" data-day="${day}" aria-label="Day ${day}: ${STATUS_LABEL[st]}${cur ? ', your next adventure' : ''}">
        ${cur ? `<span class="node-av" aria-hidden="true">${K.avatarSVG(K.state.profile.avatar)}</span>` : ''}
        <span class="node-num">${st === 'rest' ? icon('moon') : st === 'locked' ? icon('lock') : day}</span>
        ${st === 'locked' ? `<span class="node-sub">${day}</span>` : ''}
        ${st === 'rest' ? `<span class="node-sub">${day}</span>` : ''}
        ${st === 'done' ? `<span class="node-star">${icon('star')}</span>` : ''}
        ${st === 'today' ? '<span class="node-tag">Today</span>' : ''}
      </button>`;
    }).join('');
    return `
      <div class="world world-${w.key}" id="world-${w.key}" style="--wc:${w.color};--wl:${w.light};--wd:${w.deep}">
        <div class="world-head">
          <div><p class="eyebrow">World ${wi + 1} · Days ${w.from}–${w.to}</p><h2>${esc(w.name)}</h2><p class="world-prog">${K.isLocked(w.from) ? `${icon('lock')} Full version` : `${done} of ${plural(days.length, 'adventure')} done`}</p></div>
          <button type="button" class="world-medal ${got ? 'got' : 'locked'}" data-act="badge-open" data-k="${badge.key}" aria-label="${esc(badge.name)} badge: ${got ? 'earned' : 'not earned yet'}">${K.medalSVG(badge)}</button>
        </div>
        <div class="world-map" style="aspect-ratio:360/${MAP_H}">
          <svg class="world-svg" viewBox="0 0 360 ${MAP_H}" aria-hidden="true" focusable="false">${K.worldArt(w.key, MAP_H)}<path d="${path}" class="trail-shadow"/><path d="${path}" class="trail"/><path d="${path}" class="trail-dash"/></svg>
          ${nodes}
        </div>
      </div>`;
  }

  function missionCard(m, compact) {
    if (!m && K.demo()) return `<section class="mission all-done" style="--wc:#1FA971;--wl:#DDF7EA"><span class="tag">Demo complete</span><h2>Jungle explored, ${esc(K.state.profile.nickname)}!</h2><p class="mission-note">You finished every adventure day of the demo. The full adventure continues to the Ocean, Dinosaur Island, Space and the Champions Kingdom: 30 days, 60 activities and a certificate.</p><button type="button" class="btn sun xl" data-act="demo-info">${icon('lock')} About the full version</button></section>`;
    if (!m) return `<section class="mission all-done" style="--wc:#E0A800;--wl:#FFF4CC"><span class="tag">Adventure complete</span><h2>You did it, ${esc(K.state.profile.nickname)}!</h2><p class="mission-note">Every adventure day is complete. What a champion!</p><a class="btn sun xl" href="#/certificate">${icon('medal')} See My Certificate</a></section>`;
    const e = K.entry(m.day), w = K.worldForDay(m.day), secs = K.sessionSeconds(e.items), t = K.todayDayNumber();
    const todayRest = t >= 1 && t <= 30 && K.entry(t).rest;
    const ip = K.state.inProgress;
    let tag, btn, note = '';
    if (m.kind === 'resume') { tag = 'Paused adventure'; btn = 'Continue My Adventure'; note = `You stopped at activity ${Math.min(ip.index + 1, e.items.length)} of ${e.items.length}. Let's keep going!`; }
    else if (m.kind === 'today') { tag = "Today's mission"; btn = "Start Today's Adventure"; }
    else if (m.kind === 'open') { tag = todayRest ? 'Today is a rest day' : 'Ready when you are'; btn = 'Start Day ' + m.day; note = todayRest ? `Rest and play freely, or catch up on Day ${m.day} whenever you like.` : `Day ${m.day} is waiting for you. No rush!`; }
    else if (m.kind === 'early') { tag = 'Get ready!'; btn = 'Start Now'; note = `Your adventure begins on ${fmtDate(K.state.profile.startDate, true)}. Can't wait? You can start now!`; }
    else { tag = todayRest ? 'Today is a rest day' : 'Next adventure'; btn = 'Start Next Adventure'; note = `Coming up on ${fmtDate(K.dayDate(m.day), true)}. Want to start early?`; }
    return `
      <section class="mission ${compact ? 'compact' : ''}" style="--wc:${w.color};--wl:${w.light};--wd:${w.deep}">
        <div class="mission-top"><span class="tag">${tag}</span><span class="mission-day">Day ${m.day}</span></div>
        <h2>${esc(e.title)}</h2>
        <p class="mission-meta">${icon('clock')} About ${fmtMin(secs)} · ${(e.items.length + (e.items.length === 1 ? ' activity' : ' activities'))} · ${esc(w.name)}</p>
        ${note ? `<p class="mission-note">${note}</p>` : ''}
        <div class="mission-dots" aria-hidden="true">${e.items.slice(0, 8).map((it) => catDot(A(it.id))).join('')}${e.items.length > 8 ? `<span class="more">+${e.items.length - 8}</span>` : ''}</div>
        <button type="button" class="btn sun xl wide" data-act="start-day" data-day="${m.day}">${icon('play')} ${btn}</button>
      </section>`;
  }

  VIEWS.map = () => {
    const p = K.state.profile, st = K.stats(), m = K.mission(), t = K.todayDayNumber();
    const cw = K.worldForDay(m ? m.day : Math.min(30, Math.max(1, t)));
    const pct = st.planned ? st.sessions / st.planned * 100 : 0;
    return `
      <div class="map-layout">
        <div class="map-side">
          <section class="hero-card">
            <div class="hero-id">${K.avatarSVG(p.avatar, 'hero-av')}<div><p class="eyebrow">02 · My Adventure</p><h1>Hi, ${esc(p.nickname)}!</h1><p class="muted">${esc(K.programByKey[p.program].name)}</p></div></div>
            <div class="stat-pills">
              <div class="pill-stat star">${icon('star')}<b>${st.stars}</b><span>stars</span></div>
              <div class="pill-stat days">${icon('check')}<b>${st.sessions}/${st.planned}</b><span>adventure days</span></div>
              <div class="pill-stat world" style="--wc:${cw.color}">${icon('flag')}<b>${esc(cw.name)}</b><span>current world</span></div>
            </div>
            <div class="progress-wrap"><div class="progress-label"><span>Overall progress</span><b>${Math.round(pct)}%</b></div>${progressBar(pct, 'Overall progress', 'big')}</div>
          </section>
          ${missionCard(m)}
        </div>
        <section class="map" aria-label="30-day adventure map">
          <div class="map-start">${icon('flag')} Start</div>
          ${K.WORLDS.map((w, i) => worldBand(w, i, m)).join('')}
          <div class="map-finish">${icon('trophy')} Champions finish line</div>
        </section>
      </div>`;
  };
  AFTER.map = (main) => {
    const cur = main.querySelector('.node.current') || main.querySelector('.node.today');
    if (cur && window.innerWidth >= 1024) setTimeout(() => cur.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }), 60);
  };

  ACT['day-open'] = (b) => openDay(+b.dataset.day);
  ACT['start-day'] = (b) => { K.sound('go'); location.hash = '#/play/' + b.dataset.day; };

  function sessionList(items, withInfo) {
    const ph = phases(items);
    const label = { warm: 'Warm-up', main: 'Activities', cool: 'Cool-down' };
    let last = '', out = '';
    items.forEach((it, i) => {
      const a = A(it.id);
      if (ph[i] !== last) { if (last) out += '</ol>'; out += `<h4 class="phase-h ${ph[i]}">${label[ph[i]]}</h4><ol class="act-list" start="${i + 1}">`; last = ph[i]; }
      out += `<li>${catDot(a)}<span class="al-name">${esc(a.name)}</span><span class="al-dur">${fmtSec(it.d)}</span>${withInfo ? `<button type="button" class="icon-btn sm" data-act="act-open" data-id="${a.id}" aria-label="About ${esc(a.name)}">${icon('info')}</button>` : ''}</li>`;
    });
    return out + (last ? '</ol>' : '');
  }
  function phases(items) {
    const r = items.map(() => 'main'); let i = 0;
    while (i < items.length && i < 3 && items[i].d <= 35 && A(items[i].id).tags.indexOf('warmup') >= 0) { r[i] = 'warm'; i++; }
    let j = items.length - 1;
    while (j >= i && items.length - 1 - j < 3 && A(items[j].id).tags.indexOf('cooldown') >= 0) { r[j] = 'cool'; j--; }
    return r;
  }

  function demoLocked(title) {
    const d = K.demo();
    modal({
      title: title || 'Full version', cls: 'small',
      html: `<p class="lead">${icon('lock')} This demo opens the <b>Jungle Adventure</b> (Days 1–${d.lastDay}).</p><p>The full 3L Kids app has <b>30 days, 5 worlds and 60 activities</b>, the certificate and every badge. Find it in our Etsy shop.</p><div class="btn-row end"><button type="button" class="btn primary" data-m="ok">OK</button></div>`,
      handlers: { ok: (b, ev, m) => m.close() }
    });
  }
  ACT['demo-info'] = () => demoLocked('3L Kids demo');

  function openDay(day) {
    if (K.isLocked(day)) return demoLocked(`Day ${day} · ${esc(K.worldForDay(day).name)}`);
    const e = K.entry(day), w = K.worldForDay(day), st = K.status(day), date = K.dayDate(day);
    const text = {
      done: `Completed! You earned ${K.dayStars(day)} stars on this day.`,
      today: "This is today's adventure!",
      open: 'Ready whenever you are. No rush!',
      upcoming: `Coming up on ${fmtDate(date, true)}. You can start early if you like.`,
      rest: 'Rest day! Play freely, help at home, ride a bike or go for a walk with your family.'
    }[st];
    const btn = { done: 'Play Again', upcoming: 'Start Early', today: "Start Today's Adventure", open: 'Start Adventure' }[st];
    modal({
      title: `Day ${day} · ${esc(w.name)}`, color: w.color, cls: 'day-sheet',
      html: `
        <p class="muted">${fmtDate(date, true)}</p>
        <h3 class="day-title">${st === 'rest' ? 'Rest & recharge' : esc(e.title)}</h3>
        <p class="status-line ${st}">${text}</p>
        ${st === 'rest' ? '' : `<p class="mission-meta">${icon('clock')} About ${fmtMin(K.sessionSeconds(e.items))} · ${e.items.length} activities · up to ${e.items.length * 10 + 30} stars</p>${sessionList(e.items, true)}`}
        ${st === 'done' ? '<p class="hint">Stars for this day are already collected. Playing again is great practice!</p>' : ''}
        <div class="btn-row">
          ${st === 'rest' ? '' : `<button type="button" class="btn sun big" data-act="start-day" data-day="${day}">${icon('play')} ${btn}</button>`}
          <button type="button" class="btn ghost" data-m="edit">${icon('lock')} ${st === 'rest' ? 'Grown-ups: make it an adventure day' : 'Grown-ups: edit this day'}</button>
        </div>`,
      handlers: {
        edit: (b, ev, m) => parentGate(() => {
          m.close();
          if (st === 'rest') { setRest(day, false); toast(`Day ${day} is now an adventure day.`); route(); }
          else dayEditor(day);
        })
      }
    });
  }

  /* ---------- 03 Today ---------- */
  VIEWS.today = () => {
    const m = K.mission(), t = K.todayDayNumber();
    const head = `<header class="page-head"><p class="eyebrow">03 · Today's Activities</p><h1>Today's Activities</h1><p class="muted">${fmtDate(K.today(), true)}</p></header>`;
    if (!m) return head + missionCard(null);
    const e = K.entry(m.day), secs = K.sessionSeconds(e.items);
    const restToday = t >= 1 && t <= 30 && K.entry(t).rest && !K.entry(t).locked && !K.state.sessions[t];
    const doneToday = t >= 1 && t <= 30 && K.state.sessions[t];
    return head + `
      ${restToday ? `<section class="card rest-card">${icon('moon', 'big-ico')}<div><h2>Today is a rest day</h2><p>Rest, play outside or try something from the library. Your next adventure is below, whenever you're ready.</p></div></section>` : ''}
      ${doneToday ? `<section class="card done-card">${icon('star', 'big-ico')}<div><h2>Today's adventure is done!</h2><p>Amazing job. Want more? Here's the next one.</p></div></section>` : ''}
      <div class="today-grid">
        ${missionCard(m)}
        <section class="card plan-card">
          <h2>The plan for Day ${m.day}</h2>
          <div class="plan-totals"><span>${icon('clock')} <b>${fmtMin(secs)}</b> total</span><span>${icon('bolt')} <b>${e.items.length}</b> activities</span><span>${icon('star')} up to <b>${e.items.length * 10 + 30}</b> stars</span></div>
          ${sessionList(e.items, true)}
          <p class="hint">Time includes rest breaks between activities. These are short extra movement sessions, not a full day's physical activity.</p>
        </section>
      </div>`;
  };

  /* ---------- 04 Library ---------- */
  function libFiltered() {
    const q = ui.libQ.trim().toLowerCase(), favs = K.state.favorites;
    return K.ACTIVITIES.filter((a) => (ui.libCat === 'all' || (ui.libCat === 'fav' ? favs.indexOf(a.id) >= 0 : a.category === ui.libCat)) &&
      (!q || (a.name + ' ' + a.instructions + ' ' + catOf(a).name).toLowerCase().indexOf(q) >= 0));
  }
  function libCards() {
    const list = libFiltered(), favs = K.state.favorites;
    if (!list.length) return `<div class="empty">${icon('search', 'big-ico')}<p>${ui.libCat === 'fav' ? 'No favorites yet. Tap a heart to save one!' : 'No activity found. Try another word!'}</p></div>`;
    return list.map((a) => {
      const c = catOf(a), fav = favs.indexOf(a.id) >= 0;
      return `<article class="act-card" style="--c:${c.color};--cd:${c.deep}">
        <button type="button" class="act-hit" data-act="act-open" data-id="${a.id}" aria-label="${esc(a.name)}: open details">
          <span class="act-thumb" data-thumb="${a.id}"></span>
          <span class="act-name">${esc(a.name)}</span>
          <span class="act-meta">${esc(c.short)} · ${fmtSec(a.duration)}</span>
        </button>
        <button type="button" class="fav-btn ${fav ? 'on' : ''}" data-act="fav" data-id="${a.id}" aria-pressed="${fav}" aria-label="${fav ? 'Remove from' : 'Add to'} favorites">${icon(fav ? 'heartfill' : 'heart')}</button>
      </article>`;
    }).join('');
  }
  let thumbObs = null;
  function mountThumbs(root) { // lazy: a thumbnail looks for its photo only when it scrolls into view
    const mount = (el) => { if (el.dataset.mounted) return; el.dataset.mounted = '1'; K.mountMedia(el, A(el.dataset.thumb), { big: false, thumb: true }); };
    const els = root.querySelectorAll('[data-thumb]');
    els.forEach((el) => { el.innerHTML = K.placeholderHTML(A(el.dataset.thumb), false); el.classList.add('media-host'); });
    if (!('IntersectionObserver' in window)) return els.forEach(mount);
    if (thumbObs) thumbObs.disconnect();
    thumbObs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { thumbObs.unobserve(en.target); mount(en.target); } }), { rootMargin: '300px' });
    els.forEach((el) => thumbObs.observe(el));
  }
  VIEWS.library = () => {
    const chips = [['all', 'All', 'sparkle']].concat(K.CATEGORIES.map((c) => [c.key, c.short, c.icon]), [['fav', 'Favorites', 'heart']]);
    return `
      <header class="page-head"><p class="eyebrow">04 · Activity Library</p><h1>Activity Library</h1><p class="muted">${K.demo() ? `${K.ACTIVITIES.length} activities in this demo (60 in the full version).` : `${K.ACTIVITIES.length} playful activities in ${K.CATEGORIES.length} categories.`} Tap one to learn how to do it.</p></header>
      <div class="lib-tools">
        <label class="search">${icon('search')}<input type="search" placeholder="Search activities" value="${esc(ui.libQ)}" data-inp="lib-q" aria-label="Search activities"></label>
        <div class="chips scroll" role="group" aria-label="Filter by category">${chips.map(([k, l, ic]) => {
          const c = K.categoryByKey[k];
          return `<button type="button" class="chip ${ui.libCat === k ? 'on' : ''}" ${c ? `style="--c:${c.color};--cd:${c.deep}"` : ''} data-act="lib-cat" data-v="${k}" aria-pressed="${ui.libCat === k}">${icon(ic)} ${l}</button>`;
        }).join('')}</div>
      </div>
      <p class="lib-count" id="libCount" aria-live="polite">${libFiltered().length} activities</p>
      <div class="lib-grid" id="libGrid">${libCards()}</div>
      ${K.demo() ? `<section class="card demo-more">${icon('lock', 'big-ico')}<div><h2>${60 - K.ACTIVITIES.length} more activities in the full version</h2><p>More cardio, strength, balance, stretching and family games, spread across 5 worlds.</p></div><button type="button" class="btn ghost" data-act="demo-info">Learn more</button></section>` : ''}`;
  };
  AFTER.library = (main) => mountThumbs(main);
  function refreshLib() { const g = $('#libGrid'); if (!g) return; g.innerHTML = libCards(); $('#libCount').textContent = libFiltered().length + ' activities'; mountThumbs(g); }
  INP['lib-q'] = (t) => { ui.libQ = t.value; refreshLib(); };
  ACT['lib-cat'] = (b) => { ui.libCat = b.dataset.v; route(); };
  ACT.fav = (b) => {
    const id = b.dataset.id, f = K.state.favorites, i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else { f.push(id); K.sound('star'); }
    K.save();
    if ($('#libGrid')) refreshLib();
    const on = f.indexOf(id) >= 0;
    document.querySelectorAll(`.fav-toggle[data-id="${id}"]`).forEach((x) => { x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); x.innerHTML = icon(on ? 'heartfill' : 'heart') + (on ? ' Favorite' : ' Add to favorites'); });
  };
  ACT['act-open'] = (b) => activityDetail(b.dataset.id);

  function activityDetail(id) {
    const a = A(id), c = catOf(a), fav = K.state.favorites.indexOf(id) >= 0;
    let media = null;
    modal({
      title: esc(a.name), color: c.color, cls: 'wide act-detail',
      html: `
        <div class="detail-grid">
          <div class="detail-media" id="dMedia"></div>
          <div>
            ${catChip(c)}
            <p class="kid-instr">${esc(a.instructions)}</p>
            <dl class="info-list">
              <div><dt>${icon('clock')} Suggested time</dt><dd>${fmtSec(a.duration)}</dd></div>
              <div><dt>${icon('parent')} For grown-ups</dt><dd>${esc(a.parent)}</dd></div>
              <div><dt>${icon('leaf')} Easier version</dt><dd>${esc(a.easier)}</dd></div>
              <div><dt>${icon('shield')} Supervision</dt><dd>${esc(a.supervision)}</dd></div>
              <div><dt>${icon('expand')} Space</dt><dd>${esc(a.space)}</dd></div>
            </dl>
            <p class="id-line">Activity ${a.num} · ID ${a.id}</p>
          </div>
        </div>
        <div class="btn-row">
          <button type="button" class="btn sun big" data-act="nav" data-to="try/${a.id}">${icon('play')} Try It Now</button>
          <button type="button" class="btn ghost fav-toggle ${fav ? 'on' : ''}" data-act="fav" data-id="${a.id}" aria-pressed="${fav}">${icon(fav ? 'heartfill' : 'heart')} ${fav ? 'Favorite' : 'Add to favorites'}</button>
          <button type="button" class="btn ghost" data-m="add">${icon('plus')} Add to a day</button>
        </div>`,
      onMount: (m) => { media = K.mountMedia(m.el.querySelector('#dMedia'), a, { big: true }); },
      onClose: () => { if (media) media.destroy(); },
      handlers: { add: () => parentGate(() => addToDayPicker([a.id])) }
    });
  }

  function addToDayPicker(ids) {
    const rows = K.state.schedule.filter((e) => !K.isLocked(e.day)).map((e) => {
      const st = K.status(e.day), w = K.worldForDay(e.day);
      return `<label class="pick-row ${st}"><input type="checkbox" value="${e.day}" ${st === 'done' ? 'disabled' : ''}><span class="pr-day" style="--wc:${w.color}">Day ${e.day}</span><span>${fmtDate(K.dayDate(e.day))}</span><span class="muted">${st === 'rest' ? 'Rest day (will become an adventure day)' : st === 'done' ? 'Completed' : (e.items.length + (e.items.length === 1 ? ' activity' : ' activities'))}</span></label>`;
    }).join('');
    const m = modal({
      title: 'Add to which days?', cls: 'small',
      html: `<p class="muted">${ids.map((i) => esc(A(i).name)).join(', ')} will be added before the cool-down.</p><div class="pick-list">${rows}</div><div class="btn-row end"><button type="button" class="btn primary" data-m="ok">Add</button></div>`,
      handlers: {
        ok: () => {
          const days = Array.from(m.el.querySelectorAll('input:checked')).map((x) => +x.value);
          if (!days.length) return toast('Pick at least one day.');
          days.forEach((d) => {
            const e = K.entry(d);
            if (e.rest) { e.rest = false; }
            ids.forEach((id) => insertBeforeCool(e.items, { id, d: A(id).duration, r: K.programByKey[K.state.profile.program].rest }));
            e.edited = true;
          });
          K.save(); m.close(); toast(`Added to ${plural(days.length, 'day')}.`);
        }
      }
    });
  }
  function insertBeforeCool(items, item) {
    const ph = phases(items); let at = items.length;
    while (at > 0 && ph[at - 1] === 'cool') at--;
    items.splice(at, 0, item);
  }

  /* ---------- 05 Achievements ---------- */
  function nextReward() {
    const s = K.totalStars();
    return K.state.rewards.filter((r) => r.stars > s).sort((a, b) => a.stars - b.stars)[0];
  }
  VIEWS.awards = () => {
    const st = K.stats(), nr = nextReward(), s = st.stars;
    const badges = K.BADGES.map((b) => {
      const got = K.state.badges[b.key], [cur, max] = b.goal(st);
      return `<button type="button" class="badge-tile ${got ? 'got' : 'locked'}" data-act="badge-open" data-k="${b.key}" aria-label="${esc(b.name)}: ${got ? 'earned' : 'not earned yet'}">
        ${K.medalSVG(b)}<span class="bt-name">${esc(b.name)}</span>
        ${got ? `<small>Earned ${fmtDate(got)}</small>` : `<small>${Math.min(cur, max)} / ${max}</small>${progressBar(max ? cur / max * 100 : 0, b.name, 'tiny')}`}
      </button>`;
    }).join('');
    const rewards = K.state.rewards.slice().sort((a, b) => a.stars - b.stars).map((r) => {
      const open = s >= r.stars;
      return `<li class="reward ${open ? 'open' : ''} ${r.enjoyed ? 'enjoyed' : ''}">
        <span class="rw-ico">${icon(open ? 'gift' : 'lock')}</span>
        <div class="rw-main"><b>${esc(r.title)}</b>${progressBar(s / r.stars * 100, r.title, 'small')}<small>${r.enjoyed ? 'Enjoyed!' : open ? 'Unlocked! Ask your grown-up.' : `${r.stars - s} more stars`}</small></div>
        <span class="rw-stars">${icon('star')} ${r.stars}</span>
      </li>`;
    }).join('');
    const got = Object.keys(K.state.badges).length;
    return `
      <header class="page-head"><p class="eyebrow">05 · My Achievements</p><h1>My Achievements</h1></header>
      <section class="stars-hero">
        <div class="big-star" aria-hidden="true">${icon('star')}</div>
        <div><p class="eyebrow">My stars</p><p class="star-total">${s}</p>
        ${nr ? `<p>Next reward: <b>${esc(nr.title)}</b>, ${nr.stars - s} stars to go!</p>${progressBar(s / nr.stars * 100, 'Progress to next reward', 'big')}` : '<p>Every reward is unlocked. Amazing!</p>'}</div>
      </section>
      <section class="card">
        <div class="card-head"><h2>${icon('trophy')} Trophy collection</h2><span class="muted">${got} of ${K.BADGES.length} badges</span></div>
        <div class="badge-grid">${badges}</div>
      </section>
      <div class="two-col">
        <section class="card"><div class="card-head"><h2>${icon('gift')} My rewards</h2><a href="#/parent" class="muted small-link" data-act="p-goto" data-v="rewards">Grown-ups: edit</a></div><ul class="reward-list">${rewards || '<li class="muted">No rewards yet. Grown-ups can add some in the Parent Zone.</li>'}</ul></section>
        <section class="card cert-cta"><h2>${icon('medal')} My Certificate</h2><p>Finish all your adventure days to unlock your certificate of achievement!</p>${progressBar(st.planned ? st.sessions / st.planned * 100 : 0, 'Certificate progress', 'big')}<p class="muted">${st.sessions} of ${st.planned} adventure days</p><a class="btn primary big" href="#/certificate">${icon('medal')} See my certificate</a></section>
      </div>`;
  };
  ACT['badge-open'] = (b) => {
    const bd = K.BADGES.find((x) => x.key === b.dataset.k), got = K.state.badges[bd.key], [cur, max] = bd.goal(K.stats());
    modal({
      title: esc(bd.name), cls: 'small badge-modal',
      html: `<div class="badge-big ${got ? 'got' : 'locked'}">${K.medalSVG(bd)}</div><p class="lead center">${esc(bd.desc)}</p>
        ${got ? `<p class="center status-line done">Earned on ${fmtDate(got, true)}!</p>` : `<p class="center muted">${Math.min(cur, max)} of ${max}. Keep going!</p>${progressBar(max ? cur / max * 100 : 0, bd.name, 'big')}`}`
    });
  };

  /* ---------- 06 Parent Zone ---------- */
  const PTABS = [['overview', 'Overview', 'compass'], ['schedule', 'Schedule', 'calendar'], ['rewards', 'Rewards', 'gift'], ['settings', 'Profile & settings', 'gear'], ['backup', 'Backup', 'download'], ['safety', 'Safety guide', 'shield'], ['privacy', 'Privacy & terms', 'info']];
  VIEWS.parent = () => {
    if (!ui.parentOK) return `<header class="page-head"><p class="eyebrow">06 · Parent Zone</p><h1>Parent Zone</h1></header><section class="card locked-card">${icon('lock', 'big-ico')}<h2>For grown-ups</h2><p>Manage the plan, rewards, progress and backups.</p><button type="button" class="btn primary big" data-act="p-unlock">Open Parent Zone</button></section>`;
    const body = { overview: pOverview, schedule: pSchedule, rewards: pRewards, settings: pSettings, backup: pBackup, safety: pSafety, privacy: pPrivacy }[ui.ptab]();
    return `
      <header class="page-head parent-head"><div><p class="eyebrow">06 · Parent Zone</p><h1>Parent Zone</h1></div><button type="button" class="btn ghost small" data-act="p-lock">${icon('lock')} Lock</button></header>
      <nav class="ptabs" aria-label="Parent Zone sections">${PTABS.map(([k, l, ic]) => `<button type="button" class="ptab ${ui.ptab === k ? 'on' : ''}" data-act="ptab" data-v="${k}" aria-current="${ui.ptab === k ? 'page' : 'false'}">${icon(ic)} ${l}</button>`).join('')}</nav>
      <div class="pbody">${body}</div>`;
  };
  ACT['p-unlock'] = () => parentGate(() => route());
  ACT['p-lock'] = () => { ui.parentOK = false; go('map'); };
  ACT.ptab = (b) => { ui.ptab = b.dataset.v; route(); };
  ACT['p-goto'] = (b) => { ui.ptab = b.dataset.v; go('parent'); };

  function bars(rows, max) {
    return `<div class="bars">${rows.map((r) => `<div class="bar-row"><span class="bar-label">${r.label}</span><span class="bar-track"><i style="--p:${max ? r.value / max * 100 : 0}%;--c:${r.color || 'var(--teal)'}"></i></span><span class="bar-val">${r.text != null ? r.text : r.value}</span></div>`).join('')}</div>`;
  }
  function pOverview() {
    const st = K.stats(), s = K.state;
    const catRows = K.CATEGORIES.map((c) => ({ label: esc(c.name), value: st.byCat[c.key], color: c.deep }));
    const maxCat = Math.max(1, ...catRows.map((r) => r.value));
    const weekRows = st.weeks.map((w) => ({ label: w.label, value: w.done, text: `${w.done} / ${w.planned}`, color: 'var(--mint-deep)' }));
    const maxWeek = Math.max(1, ...st.weeks.map((w) => w.planned));
    const favs = s.favorites.map((id) => A(id)).filter(Boolean);
    const done = Object.keys(s.sessions).map(Number).sort((a, b) => a - b);
    const needBackup = st.sessions >= 2 && (!s.lastBackup || Date.now() - Date.parse(s.lastBackup) > 7 * 864e5);
    return `
      ${needBackup ? `<div class="banner info">${icon('download')} Tip: save a backup of ${esc(s.profile.nickname)}'s progress about once a week. <button type="button" class="btn small primary" data-act="p-export">Save backup now</button></div>` : ''}
      <div class="tiles">
        <div class="tile"><b>${st.sessions}<small> / ${st.planned}</small></b><span>Completed sessions</span></div>
        <div class="tile"><b>${st.minutes}</b><span>Active minutes</span></div>
        <div class="tile"><b>${st.activities}</b><span>Activities completed</span></div>
        <div class="tile"><b>${st.stars}</b><span>Stars earned</span></div>
        <div class="tile"><b>${st.badges}<small> / ${K.BADGES.length}</small></b><span>Badges unlocked</span></div>
      </div>
      <div class="two-col">
        <section class="card"><h3>Participation by category</h3><p class="muted small">Activities completed in each category.</p>${bars(catRows, maxCat)}</section>
        <section class="card"><h3>Weekly participation</h3><p class="muted small">Adventure days completed out of those planned.</p>${bars(weekRows, maxWeek)}</section>
      </div>
      <div class="two-col">
        <section class="card"><h3>Favorite activities</h3>
          ${st.top.length ? `<p class="muted small">Most played</p><ul class="plain">${st.top.map((id) => `<li>${catDot(A(id))} ${esc(A(id).name)} <span class="muted">× ${st.byAct[id]}</span></li>`).join('')}</ul>` : '<p class="muted">Nothing played yet.</p>'}
          ${favs.length ? `<p class="muted small">Hearted in the library</p><ul class="plain">${favs.map((a) => `<li>${catDot(a)} ${esc(a.name)}</li>`).join('')}</ul>` : ''}
        </section>
        <section class="card"><h3>Completed sessions</h3>
          ${done.length ? `<table class="table"><thead><tr><th>Day</th><th>Completed</th><th>Activities</th><th>Stars</th></tr></thead><tbody>${done.map((d) => `<tr><td>Day ${d}</td><td>${fmtDate(K.isoDate(new Date(s.sessions[d].at)))}</td><td>${s.sessions[d].activities} / ${s.sessions[d].planned}</td><td>${K.dayStars(d)}</td></tr>`).join('')}</tbody></table>` : '<p class="muted">No completed sessions yet.</p>'}
        </section>
      </div>
      <p class="muted small">This app tracks participation only. It never asks for weight, measurements or calories.</p>`;
  }

  function pSchedule() {
    const s = K.state, p = s.profile, prog = K.programByKey[p.program];
    const rows = s.schedule.map((e) => {
      const st = K.status(e.day), w = K.worldForDay(e.day), secs = K.sessionSeconds(e.items);
      return `<div class="srow ${st}">
        <span class="srow-day" style="--wc:${w.color}">Day ${e.day}</span>
        <span class="srow-date">${fmtDate(K.dayDate(e.day))}</span>
        <span class="srow-title">${st === 'locked' ? `${icon('lock')} ${esc(e.title)}` : e.rest ? `${icon('moon')} Rest day` : esc(e.title)}${e.edited ? ' <span class="edited">edited</span>' : ''}</span>
        <span class="srow-meta">${e.rest ? '' : `${e.items.length} activities · ${fmtMin(secs)}`}</span>
        <span class="srow-status st-${st}">${STATUS_LABEL[st]}</span>
        <span class="srow-act">
          ${e.rest ? '' : `<button type="button" class="btn small ghost" data-act="p-edit" data-day="${e.day}">${icon('edit')} Edit</button>`}
          ${st === 'done' || st === 'locked' ? '' : `<button type="button" class="btn small ghost" data-act="p-rest" data-day="${e.day}">${e.rest ? `${icon('sun')} Make adventure day` : `${icon('moon')} Make rest day`}</button>`}
        </span>
      </div>`;
    }).join('');
    return `
      <section class="card">
        <h3>Program</h3>
        <div class="program-row">
          <select class="input" id="pProg" aria-label="Program">${K.PROGRAMS.map((pr) => `<option value="${pr.key}" ${pr.key === p.program ? 'selected' : ''}>${esc(pr.name)}</option>`).join('')}</select>
          <button type="button" class="btn primary" data-act="p-program">Apply program</button>
        </div>
        <p class="muted small">${esc(prog.blurb)} Changing the program rebuilds every day that has not started yet. Completed days and stars are kept. “Build Your Own Adventure” keeps the current plan so you can edit it freely.</p>
      </section>
      <section class="card">
        <h3>Adventure days</h3>
        <div class="chips week" role="group" aria-label="Adventure days">${WD_ORDER.map((w) => `<button type="button" class="chip ${p.days.indexOf(w) >= 0 ? 'on' : ''}" data-act="p-wd" data-v="${w}" aria-pressed="${p.days.indexOf(w) >= 0}">${WD[w]}</button>`).join('')}</div>
        <p class="muted small">Applies from today to the remaining days. Completed days never change.</p>
        <div class="btn-row"><button type="button" class="btn primary" data-act="p-apply-days">Apply to remaining days</button></div>
      </section>
      <section class="card">
        <h3>Quick timing changes <span class="muted small">(all days not completed)</span></h3>
        <div class="quick-row">
          <span>Activity time</span>
          <button type="button" class="btn small ghost" data-act="p-all-dur" data-v="-5">${icon('minus')} 5 s</button>
          <button type="button" class="btn small ghost" data-act="p-all-dur" data-v="5">${icon('plus')} 5 s</button>
        </div>
        <div class="quick-row">
          <span>Rest breaks</span>
          ${[10, 15, 20, 30, 45, 60].map((r) => `<button type="button" class="btn small ghost" data-act="p-all-rest" data-v="${r}">${r} s</button>`).join('')}
        </div>
      </section>
      <section class="card">
        <div class="card-head"><h3>30-day schedule</h3><span class="muted small">Edit a day to add, remove, reorder, replace or time its activities.</span></div>
        <div class="srows">${rows}</div>
      </section>`;
  }
  ACT['p-program'] = async () => {
    const key = $('#pProg').value, s = K.state;
    if (key === 'custom') { s.profile.program = 'custom'; K.save(); toast('Build Your Own Adventure: edit any day below.'); return route(); }
    const ok = await confirmBox({ title: 'Change program?', text: `Switch to <b>${esc(K.programByKey[key].name)}</b>? Days not started yet get a new plan (your edits to those days are replaced). Completed days and stars are kept.`, ok: 'Change program' });
    if (!ok) return;
    s.profile.program = key; s.profile.days = K.programByKey[key].days.slice();
    const fresh = K.generateSchedule(key, s.profile);
    s.schedule = s.schedule.map((e, i) => (locked(e.day) ? e : fresh[i]));
    if (s.inProgress && !locked(s.inProgress.day)) s.inProgress = null;
    K.save(); toast('Program updated!'); route();
  };
  ACT['p-wd'] = (b) => { const d = K.state.profile.days, v = +b.dataset.v, i = d.indexOf(v); if (i >= 0) { if (d.length === 1) return toast('Keep at least one adventure day.'); d.splice(i, 1); } else d.push(v); d.sort(); K.save(); route(); };
  ACT['p-apply-days'] = () => { K.applyWeekdays(K.state, Math.max(1, Math.min(30, K.todayDayNumber()))); K.save(); toast('Adventure days updated.'); route(); };
  ACT['p-all-dur'] = (b) => { const v = +b.dataset.v; adjustAll((it) => { it.d = Math.max(10, Math.min(300, it.d + v)); }); toast(`Activity time ${v > 0 ? '+' : '−'}5 s for all days not completed.`); route(); };
  ACT['p-all-rest'] = (b) => { const v = +b.dataset.v; adjustAll((it) => { it.r = v; }); toast(`Rest breaks set to ${v} s.`); route(); };
  function adjustAll(fn) { K.state.schedule.forEach((e) => { if (e.rest || K.state.sessions[e.day]) return; e.items.forEach(fn); e.edited = true; }); K.save(); }
  ACT['p-edit'] = (b) => dayEditor(+b.dataset.day);
  ACT['p-rest'] = (b) => { const d = +b.dataset.day; setRest(d, !K.entry(d).rest); route(); };
  function setRest(day, rest) {
    if (K.isLocked(day)) return demoLocked();
    const e = K.entry(day);
    if (rest && K.state.sessions[day]) return toast('Completed days stay as they are.');
    e.rest = rest;
    if (!rest && !e.items.length) { const prog = K.programByKey[K.state.profile.program] || K.PROGRAMS[0]; e.items = K.buildSession(prog, day, [], 'r'); }
    if (rest && K.state.inProgress && K.state.inProgress.day === day) K.state.inProgress = null;
    K.save();
  }

  /* ---------- Day editor (custom program builder) ---------- */
  function dayEditor(day) {
    const e = K.entry(day), w = K.worldForDay(day);
    const draft = { title: e.title, items: clone(e.items) };
    const render = (m) => {
      const total = K.sessionSeconds(draft.items), ph = phases(draft.items);
      m.set(`
        ${K.state.sessions[day] ? '<p class="banner info">This day is completed. Changes apply when it is played again. Stars already earned are kept.</p>' : ''}
        <label class="field"><span>Mission name</span><input class="input" maxlength="40" value="${esc(draft.title)}" data-k="title"></label>
        <div class="ed-total"><span>${icon('clock')} Session length: <b>${fmtSec(total)}</b></span><span>${draft.items.length} activities</span></div>
        <ol class="ed-list">${draft.items.map((it, i) => {
          const a = A(it.id);
          return `<li class="ed-row ph-${ph[i]}">
            <span class="ed-n">${i + 1}</span>${catDot(a)}
            <span class="ed-name">${esc(a.name)}<small>${{ warm: 'Warm-up', main: '', cool: 'Cool-down' }[ph[i]]}</small></span>
            <span class="stepper" aria-label="Activity time"><button type="button" data-m="dur" data-i="${i}" data-v="-5" aria-label="5 seconds less">${icon('minus')}</button><b>${it.d}s</b><button type="button" data-m="dur" data-i="${i}" data-v="5" aria-label="5 seconds more">${icon('plus')}</button></span>
            <span class="stepper rest" aria-label="Rest after"><button type="button" data-m="rest" data-i="${i}" data-v="-5" aria-label="5 seconds less rest">${icon('minus')}</button><b>${icon('moon')}${it.r}s</b><button type="button" data-m="rest" data-i="${i}" data-v="5" aria-label="5 seconds more rest">${icon('plus')}</button></span>
            <span class="ed-tools">
              <button type="button" class="icon-btn sm" data-m="up" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Move up">${icon('up')}</button>
              <button type="button" class="icon-btn sm" data-m="down" data-i="${i}" ${i === draft.items.length - 1 ? 'disabled' : ''} aria-label="Move down">${icon('down')}</button>
              <button type="button" class="icon-btn sm" data-m="replace" data-i="${i}" aria-label="Replace ${esc(a.name)}">${icon('swap')}</button>
              <button type="button" class="icon-btn sm danger" data-m="remove" data-i="${i}" aria-label="Remove ${esc(a.name)}">${icon('trash')}</button>
            </span>
          </li>`;
        }).join('')}</ol>
        <button type="button" class="btn ghost wide" data-m="add">${icon('plus')} Add activities from the library</button>
        <p class="hint">Rest is the break after each activity (none after the last one).</p>
        <div class="ed-foot">
          <div class="btn-row">
            <button type="button" class="btn ghost small" data-m="copy">${icon('copy')} Copy to other days</button>
            <button type="button" class="btn ghost small" data-m="week">${icon('calendar')} Repeat this week for the remaining days</button>
            <button type="button" class="btn ghost small" data-m="regen">${icon('replay')} New suggestion</button>
          </div>
          <div class="btn-row end"><button type="button" class="btn ghost" data-m="close">Cancel</button><button type="button" class="btn primary" data-m="save">${icon('check')} Save day</button></div>
        </div>`);
    };
    const commit = () => {
      if (!draft.items.length) { toast('Add at least one activity, or make it a rest day.'); return false; }
      e.items = clone(draft.items); e.title = draft.title.trim() || e.title; e.edited = true; e.rest = false;
      const ip = K.state.inProgress; if (ip && ip.day === day && ip.index >= e.items.length) ip.index = e.items.length - 1;
      K.save(); return true;
    };
    modal({
      title: `Edit Day ${day} · ${esc(w.name)}`, color: w.color, cls: 'wide editor',
      onMount: render,
      handlers: {
        $input: (t) => { if (t.dataset.k === 'title') draft.title = t.value; },
        dur: (b, ev, m) => { const it = draft.items[+b.dataset.i]; it.d = Math.max(10, Math.min(300, it.d + +b.dataset.v)); render(m); },
        rest: (b, ev, m) => { const it = draft.items[+b.dataset.i]; it.r = Math.max(0, Math.min(120, it.r + +b.dataset.v)); render(m); },
        up: (b, ev, m) => { const i = +b.dataset.i; draft.items.splice(i - 1, 0, draft.items.splice(i, 1)[0]); render(m); },
        down: (b, ev, m) => { const i = +b.dataset.i; draft.items.splice(i + 1, 0, draft.items.splice(i, 1)[0]); render(m); },
        remove: (b, ev, m) => { draft.items.splice(+b.dataset.i, 1); render(m); },
        replace: (b, ev, m) => { const i = +b.dataset.i; activityPicker({ title: 'Replace with…', single: true, exclude: draft.items.map((x) => x.id), cat: A(draft.items[i].id).category, onPick: (id) => { draft.items[i].id = id; render(m); } }); },
        add: (b, ev, m) => activityPicker({ title: 'Add activities', exclude: draft.items.map((x) => x.id), onPick: (id) => { insertBeforeCool(draft.items, { id, d: A(id).duration, r: draft.items[0] ? draft.items[0].r : 30 }); render(m); } }),
        regen: async (b, ev, m) => { if (await confirmBox({ title: 'New suggestion?', text: 'Replace this day with a fresh suggested session from the current program?', ok: 'Replace' })) { draft.items = K.buildSession(K.programByKey[K.state.profile.program] || K.PROGRAMS[0], day, [], String(Date.now())); render(m); } },
        save: (b, ev, m) => { if (commit()) { m.close(); toast(`Day ${day} saved.`); route(); } },
        copy: () => { if (commit()) copyDays(day); },
        week: async (b, ev, m) => {
          if (!commit()) return;
          const start = Math.floor((day - 1) / 7) * 7 + 1, end = Math.min(30, start + 6);
          if (end >= 30) return toast('This is the last week: there are no days after it.');
          const ok = await confirmBox({ title: 'Repeat this week?', text: `Copy the plan of Days ${start}–${end} (including rest days) to Days ${end + 1}–30. Completed days are not changed.`, ok: 'Repeat week' });
          if (!ok) return;
          let n = 0;
          for (let d = end + 1; d <= 30; d++) {
            if (locked(d)) continue;
            const src = K.entry(start + ((d - start) % 7)), t = K.entry(d);
            t.rest = src.rest; t.items = clone(src.items); t.edited = true; n++;
          }
          K.save(); m.close(); toast(`Week repeated on ${plural(n, 'day')}.`); route();
        }
      }
    });
  }
  function copyDays(from) {
    const rows = K.state.schedule.filter((e) => e.day !== from).map((e) => {
      const st = K.status(e.day);
      return `<label class="pick-row ${st}"><input type="checkbox" value="${e.day}" ${locked(e.day) ? 'disabled' : ''}><span class="pr-day" style="--wc:${K.worldForDay(e.day).color}">Day ${e.day}</span><span>${fmtDate(K.dayDate(e.day))}</span><span class="muted">${locked(e.day) ? 'Started or completed' : e.rest ? 'Rest day' : esc(e.title)}</span></label>`;
    }).join('');
    const m = modal({
      title: `Copy Day ${from} to…`, cls: 'small',
      html: `<p class="muted">The selected days get the same activities and timing.</p><div class="pick-list">${rows}</div><div class="btn-row end"><button type="button" class="btn primary" data-m="ok">${icon('copy')} Copy</button></div>`,
      handlers: {
        ok: () => {
          const days = Array.from(m.el.querySelectorAll('input:checked')).map((x) => +x.value);
          if (!days.length) return toast('Pick at least one day.');
          const src = K.entry(from);
          days.forEach((d) => { const e = K.entry(d); e.items = clone(src.items); e.rest = false; e.edited = true; });
          K.save(); m.close(); toast(`Copied to ${plural(days.length, 'day')}.`);
        }
      }
    });
  }
  function activityPicker(o) {
    let cat = o.cat || 'all', q = '';
    const list = () => K.ACTIVITIES.filter((a) => (cat === 'all' || a.category === cat) && (!q || a.name.toLowerCase().indexOf(q) >= 0));
    const rows = () => list().map((a) => `<li class="pk-row">${catDot(a)}<span class="pk-name">${esc(a.name)}<small>${fmtSec(a.duration)}${o.exclude.indexOf(a.id) >= 0 ? ' · already in this day' : ''}</small></span><button type="button" class="btn small ${o.single ? 'primary' : 'ghost'}" data-m="pick" data-id="${a.id}">${o.single ? 'Choose' : icon('plus') + ' Add'}</button></li>`).join('');
    const m = modal({
      title: o.title, cls: 'picker',
      html: `<label class="search">${icon('search')}<input type="search" placeholder="Search" data-k="q" aria-label="Search activities" autofocus></label>
        <div class="chips scroll">${[['all', 'All']].concat(K.CATEGORIES.map((c) => [c.key, c.short])).map(([k, l]) => `<button type="button" class="chip ${cat === k ? 'on' : ''}" data-m="cat" data-v="${k}">${l}</button>`).join('')}</div>
        <ul class="pk-list">${rows()}</ul>`,
      handlers: {
        $input: (t) => { if (t.dataset.k === 'q') { q = t.value.trim().toLowerCase(); m.el.querySelector('.pk-list').innerHTML = rows(); } },
        cat: (b) => { cat = b.dataset.v; m.el.querySelectorAll('[data-m=cat]').forEach((x) => x.classList.toggle('on', x.dataset.v === cat)); m.el.querySelector('.pk-list').innerHTML = rows(); },
        pick: (b) => { o.onPick(b.dataset.id); if (o.single) m.close(); else { o.exclude.push(b.dataset.id); toast(A(b.dataset.id).name + ' added'); m.el.querySelector('.pk-list').innerHTML = rows(); } }
      }
    });
  }

  function pRewards() {
    const s = K.totalStars();
    return `
      <section class="card">
        <h3>Family rewards</h3>
        <p class="muted small">Rewards unlock when your child's total stars reach the goal. Stars are never spent or taken away. Each completed activity gives 10 stars and each completed adventure day gives 30 bonus stars. A full Super Kid plan is about 3,000 stars.</p>
        <ul class="rw-edit">${K.state.rewards.map((r) => `
          <li class="${s >= r.stars ? 'open' : ''}">
            <input class="input" value="${esc(r.title)}" maxlength="50" data-chg="rw-title" data-id="${r.id}" aria-label="Reward name">
            <label class="rw-stars-in">${icon('star')}<input class="input" type="number" min="10" step="10" value="${r.stars}" data-chg="rw-stars" data-id="${r.id}" aria-label="Stars needed"></label>
            <span class="rw-state">${r.enjoyed ? 'Enjoyed' : s >= r.stars ? 'Unlocked' : `${r.stars - s} to go`}</span>
            <button type="button" class="btn small ghost" data-act="rw-enjoyed" data-id="${r.id}" ${s >= r.stars ? '' : 'disabled'}>${icon('check')} ${r.enjoyed ? 'Undo' : 'Mark enjoyed'}</button>
            <button type="button" class="icon-btn sm danger" data-act="rw-del" data-id="${r.id}" aria-label="Delete reward">${icon('trash')}</button>
          </li>`).join('')}</ul>
        <div class="rw-add">
          <input class="input" id="rwTitle" maxlength="50" placeholder="New reward, e.g. Pancake breakfast" aria-label="New reward name">
          <label class="rw-stars-in">${icon('star')}<input class="input" id="rwStars" type="number" min="10" step="10" value="500" aria-label="Stars needed"></label>
          <button type="button" class="btn primary" data-act="rw-add">${icon('plus')} Add reward</button>
        </div>
        <p class="muted small">Ideas: ${['Choose the family movie', 'Family picnic', 'Choose a weekend activity', 'Extra story time', 'Family game night', 'Bake a treat together', 'Trip to the park'].map((x) => `<button type="button" class="link-chip" data-act="rw-idea">${x}</button>`).join(' ')}</p>
      </section>`;
  }
  CHG['rw-title'] = (t) => { const r = K.state.rewards.find((x) => x.id === t.dataset.id); if (r && t.value.trim()) { r.title = t.value.trim(); K.save(); toast('Saved'); } };
  CHG['rw-stars'] = (t) => { const r = K.state.rewards.find((x) => x.id === t.dataset.id); const v = Math.max(10, Math.round(+t.value || 0)); if (r) { r.stars = v; K.save(); route(); } };
  ACT['rw-enjoyed'] = (b) => { const r = K.state.rewards.find((x) => x.id === b.dataset.id); r.enjoyed = !r.enjoyed; K.save(); route(); };
  ACT['rw-del'] = async (b) => { const r = K.state.rewards.find((x) => x.id === b.dataset.id); if (await confirmBox({ title: 'Delete reward?', text: `Delete “${esc(r.title)}”?`, ok: 'Delete', danger: true })) { K.state.rewards = K.state.rewards.filter((x) => x !== r); K.save(); route(); } };
  ACT['rw-add'] = () => { const t = $('#rwTitle').value.trim(), v = Math.max(10, Math.round(+$('#rwStars').value || 0)); if (!t) return toast('Type a reward name first.'); K.state.rewards.push({ id: 'r' + Date.now(), title: t, stars: v, enjoyed: false }); K.save(); route(); toast('Reward added!'); };
  ACT['rw-idea'] = (b) => { $('#rwTitle').value = b.textContent; $('#rwTitle').focus(); };

  function pSettings() {
    const p = K.state.profile, avatars = E.avatars || Object.keys(K.AVATARS);
    return `
      <section class="card">
        <h3>Child profile</h3>
        <div class="form-grid">
          <label class="field"><span>Nickname</span><input class="input" maxlength="16" value="${esc(p.nickname)}" data-chg="pf-nick"></label>
          <label class="field"><span>Age</span><select class="input" data-chg="pf-age">${[6, 7, 8, 9, 10, 11, 12].map((a) => `<option ${a === p.age ? 'selected' : ''}>${a}</option>`).join('')}</select></label>
          <label class="field"><span>Adventure start date</span><input type="date" class="input" value="${p.startDate}" data-chg="ps-start"></label>
          <div class="field"><span>Sound effects</span><button type="button" class="toggle ${p.sound ? 'on' : ''}" data-act="pf-sound" aria-pressed="${p.sound}">${icon(p.sound ? 'sound' : 'mute')} ${p.sound ? 'On' : 'Off'}</button></div>
        </div>
        <h4>Avatar</h4>
        <div class="avatar-grid sm">${avatars.map((k) => `<button type="button" class="av-opt ${p.avatar === k ? 'on' : ''}" data-act="pf-avatar" data-v="${k}" aria-pressed="${p.avatar === k}">${K.avatarSVG(k)}<span>${esc(K.AVATARS[k].name)}</span></button>`).join('')}</div>
      </section>
      <section class="card soft"><h3>About this product</h3><p>${esc(E.productName || '3L Kids')}<br><span class="muted">3L — Live Life Limitless · Version ${esc(E.version || '1.0')}</span></p><p class="muted small">Works offline. No account, no tracking, no ads. All data stays in this browser.</p></section>`;
  }
  CHG['ps-start'] = async (t) => {
    if (!t.value) return;
    const ok = await confirmBox({ title: 'Change the start date?', text: `The adventure will start on <b>${fmtDate(t.value, true)}</b>. Rest days are re-planned for days not completed yet. Completed days and stars are kept.`, ok: 'Change date' });
    if (!ok) { t.value = K.state.profile.startDate; return; }
    K.state.profile.startDate = t.value; K.applyWeekdays(K.state, 1); K.save(); toast('Start date updated.'); route();
  };

  function pBackup() {
    const s = K.state;
    return `
      <section class="card">
        <h3>${icon('download')} Save a backup</h3>
        <p>Progress is saved automatically in this browser. Browsers can clear saved data (for example when clearing history, in private windows, or when the app file is moved), so save a backup file about once a week and before moving to another device or browser.</p>
        <p class="muted small">Last backup: ${s.lastBackup ? fmtDate(K.isoDate(new Date(s.lastBackup)), true) : 'never'} · Automatic saving: ${K.storageOk ? 'working' : '<b>not available in this browser</b>'}</p>
        <button type="button" class="btn primary big" data-act="p-export">${icon('download')} Download backup file</button>
        ${K.demo() ? '<p class="muted small">Moving to the full version? Download a backup here, then use <b>Restore a backup</b> in the full app: your stars and completed days come with you.</p>' : ''}
      </section>
      <section class="card">
        <h3>${icon('upload')} Restore a backup</h3>
        <p>Open a backup file (.json) saved from this app. It replaces the current progress on this device.</p>
        <label class="btn ghost big file-btn">${icon('upload')} Choose backup file<input type="file" accept=".json,application/json" data-chg="p-import" hidden></label>
      </section>
      <section class="card danger-zone">
        <h3>${icon('replay')} Start over</h3>
        <p>Erase all progress, stars, badges, rewards and the plan, and go back to the welcome screen. Save a backup first if you may need it.</p>
        <button type="button" class="btn danger" data-act="p-reset">Reset the challenge</button>
      </section>
      <section class="card soft"><h3>${icon('medal')} Certificate</h3><p>The certificate unlocks after the last adventure day. You can preview and print it at any time.</p><button type="button" class="btn ghost" data-act="p-cert">${icon('print')} Preview certificate</button></section>`;
  }
  ACT['p-export'] = () => { const n = K.exportBackup(); toast('Backup saved: ' + n); if (ui.ptab === 'backup' || ui.ptab === 'overview') route(); };
  CHG['p-import'] = (t) => {
    const f = t.files && t.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = async () => {
      let s;
      try { s = K.parseBackup(String(r.result)); } catch (err) { t.value = ''; return modal({ title: 'Could not restore', cls: 'small', html: `<p class="lead">${esc(err.message)}</p>` }); }
      const ok = await confirmBox({ title: 'Restore this backup?', text: `Backup for <b>${esc(s.profile.nickname)}</b>: ${plural(Object.keys(s.sessions).length, 'adventure day')} completed, saved ${s.updatedAt ? fmtDate(K.isoDate(new Date(s.updatedAt)), true) : ''}. It replaces the progress on this device.`, ok: 'Restore' });
      t.value = '';
      if (!ok) return;
      K.restore(s); toast('Backup restored!'); ui.ptab = 'overview'; route();
    };
    r.readAsText(f);
  };
  ACT['p-reset'] = async () => {
    const ok = await confirmBox({ title: 'Reset the challenge?', text: 'All progress, stars, badges, rewards and the plan on this device will be erased. This cannot be undone unless you saved a backup.', ok: 'Erase and start over', danger: true });
    if (!ok) return;
    K.reset(); ui.parentOK = false; ui.ob = null; ui.forceCert = false; location.hash = ''; route();
  };
  ACT['p-cert'] = () => { ui.forceCert = true; go('certificate'); };

  function pSafety() {
    const items = [
      ['shield', 'Stay nearby', 'An adult should be close by during every session, especially for balance, floor and jumping activities.'],
      ['expand', 'Make space', 'Clear the area of furniture, toys and sharp corners. Use a non-slip floor or rug. Bare feet or sneakers, never socks on smooth floors.'],
      ['leaf', 'Drink water', 'Keep a water bottle close and offer small sips during rest breaks.'],
      ['moon', 'Take breaks', 'Rest whenever your child wants. Skipping or swapping an activity is always fine.'],
      ['heart', 'Stop if it hurts', 'Stop right away if your child feels pain, dizziness, shortness of breath or discomfort. Ask a health professional if you have concerns, especially with a known health condition.'],
      ['sparkle', 'Keep it fun', 'No pressure and no competition. Praise effort, not performance. These are short extra sessions, not a complete daily physical activity plan.']
    ];
    return `<section class="card"><h3>Safety guide for grown-ups</h3><ul class="safety">${items.map(([i, t, d]) => `<li>${icon(i)}<div><b>${t}</b><p>${d}</p></div></li>`).join('')}</ul>
      <p class="muted small">Each activity in the library has an easier version, supervision notes and space requirements.</p></section>`;
  }

  function pPrivacy() {
    const online = /^https?:$/.test(location.protocol);
    const privacy = [
      ['lock', 'What is saved, and where', 'Only what you enter in the app: a nickname, age, avatar, the plan, progress, stars and family rewards. It is saved in this browser on this device. 3L never receives it: there is no account, no server and no database.'],
      ['shield', 'Nothing is tracked', 'No analytics, no advertising, no tracking cookies, no third-party services. The app never asks for a real name, an email address, a photo, weight or measurements.'],
      ['download', 'Backup files', 'A backup file is created only when you choose to download it. It stays on your device, wherever you save it.'],
      ['compass', online ? 'Website hosting (this online version)' : 'Online version', online
        ? 'This version is downloaded from a website host. Like any website, the host receives standard technical information when the app files are loaded (such as your IP address and browser type). 3L does not receive or see this information. After installation the app works offline.'
        : 'If you use the online version of the app, its website host receives standard technical information when the app files are loaded (such as your IP address and browser type), like any website. 3L does not receive or see it.'],
      ['trash', 'Delete everything', 'Parent Zone → Backup → Reset the challenge erases all saved progress on this device. Removing the app, or clearing this browser\'s data for the app, also deletes it.']
    ];
    return `<section class="card"><h3>Privacy</h3><ul class="safety">${privacy.map(([i, t, d]) => `<li>${icon(i)}<div><b>${t}</b><p>${d}</p></div></li>`).join('')}</ul></section>
      <section class="card"><h3>Terms of use and copyright</h3>
        <p>© 2026 3L – Live Life Limitless. All rights reserved. The app, its activities, texts, images, icons and design are protected by copyright.</p>
        <p>Your purchase gives your household a personal, non-commercial licence to use this app with your own children. Please do not share, resell, upload, copy or redistribute the app, its files or its link, in whole or in part, including inside schools, clubs or classes without a separate licence.</p>
        <p>The activities are for general fun and fitness, not medical advice. Please read the safety guide and supervise your child during every session.</p>
        <p class="muted small">${esc(E.productName || '3L Kids')} · version ${esc(E.version || '')} · Questions: message us on Etsy.</p></section>`;
  }

  /* ---------- 07 Certificate ---------- */
  VIEWS.certificate = () => {
    const st = K.stats(), p = K.state.profile, unlocked = K.certificateUnlocked() || ui.forceCert;
    const head = `<header class="page-head no-print"><p class="eyebrow">07 · My Certificate</p><h1>My Certificate</h1></header>`;
    if (K.demo()) return head + `<section class="card cert-locked demo-cert">${icon('medal', 'big-ico')}<h2>Certificate in the full version</h2><p>After all 30 days, your child gets a printable certificate of achievement.</p><button type="button" class="btn ghost" data-act="demo-info">${icon('lock')} About the full version</button></section>`;
    if (!unlocked) {
      const left = st.planned - st.sessions;
      return head + `
        <section class="card cert-locked">
          <div class="cert-ghost" aria-hidden="true">${certHTML(st, p, true)}</div>
          <div class="cert-lock-msg">${icon('lock', 'big-ico')}<h2>Almost yours!</h2><p>Complete <b>${plural(left, 'more adventure day')}</b> to unlock your certificate.</p>${progressBar(st.planned ? st.sessions / st.planned * 100 : 0, 'Certificate progress', 'big')}<p class="muted">${st.sessions} of ${st.planned} adventure days</p>
          <button type="button" class="btn ghost small" data-act="cert-force">${icon('lock')} Grown-ups: preview & print now</button></div>
        </section>`;
    }
    return head + `
      <div class="cert-actions no-print">
        <button type="button" class="btn sun big" data-act="cert-print">${icon('print')} Print or save as PDF</button>
        <p class="muted small">In the print window, choose your printer or “Save as PDF”. Landscape works best.</p>
      </div>
      <div class="cert-wrap">${certHTML(st, p, false)}</div>`;
  };
  ACT['cert-force'] = () => parentGate(() => { ui.forceCert = true; route(); });
  ACT['cert-print'] = () => window.print();
  function certHTML(st, p, ghost) {
    const date = K.state.badges.champion || K.today();
    const medal = { name: 'Champion medal', color: '#E0A800', shape: 'trophy' };
    return `
      <article class="certificate" aria-label="Certificate of achievement">
        <div class="cert-border">
          <div class="cert-corner tl"></div><div class="cert-corner tr"></div><div class="cert-corner bl"></div><div class="cert-corner br"></div>
          <div class="cert-worlds" aria-hidden="true">${K.WORLDS.map((w) => `<span style="--wc:${w.color}">${icon({ jungle: 'palm', ocean: 'wave', dino: 'dino', space: 'rocket', kingdom: 'crown' }[w.key])}</span>`).join('')}</div>
          <div class="cert-brand">${K.logo()}</div>
          <p class="cert-kicker">3L KIDS</p>
          <h2 class="cert-title">Certificate of Achievement</h2>
          <p class="cert-small">This certificate is proudly presented to</p>
          <p class="cert-name">${ghost ? 'Your name here' : esc(p.nickname)}</p>
          <p class="cert-small">for completing the</p>
          <p class="cert-challenge">${esc(E.productName || '3L – 30-Day Kids Movement Challenge')}</p>
          <div class="cert-mid">
            <div class="cert-stat"><b>${st.stars}</b><span>stars earned</span></div>
            <div class="cert-medal">${K.medalSVG(medal)}</div>
            <div class="cert-stat"><b>${st.activities}</b><span>activities completed</span></div>
          </div>
          <p class="cert-msg">Congratulations on completing your adventure!<br>You showed courage, curiosity and determination.<br>Keep moving, keep playing and keep exploring!</p>
          <div class="cert-foot">
            <div><span class="cert-line">${d8(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span><small>Date</small></div>
            <div class="cert-motto">3L — Live Life Limitless</div>
            <div><span class="cert-line"></span><small>Parent / Guardian</small></div>
          </div>
        </div>
      </article>`;
  }

  /* =========================================================
   * PLAYER — one activity at a time
   * ======================================================= */
  const P = { on: false };
  const RING_C = 2 * Math.PI * 52;
  function clearTimer() { clearInterval(P.tick); P.tick = null; }
  function clearRest() { clearInterval(P.restTick); P.restTick = null; }
  function stopPlayer() {
    if (!P.on) return;
    clearTimer(); clearRest(); clearTimeout(P.celebrateT);
    if (P.media) P.media.destroy();
    P.on = false; P.layer = null; document.body.classList.remove('playing');
  }

  function openPlayer(day, practiceId) {
    stopPlayer();
    let items, practice = false;
    if (practiceId) {
      const a = A(practiceId); if (!a) return go('library');
      items = [{ id: a.id, d: a.duration, r: 0 }]; practice = true; day = 0;
    } else {
      const e = K.entry(day);
      if (!e || e.rest || !e.items.length) return go('map');
      items = e.items;
    }
    Object.assign(P, { on: true, day, practice, items, index: 0, phase: 'ready', layer: null, busy: false, wasDone: !practice && !!K.state.sessions[day], starsAtStart: K.totalStars() });
    if (!practice) {
      const ip = K.state.inProgress;
      if (ip && ip.day === day && ip.index < items.length) P.index = ip.index;
      K.state.inProgress = { day, index: P.index }; K.save();
    }
    document.body.classList.add('playing');
    const w = practice ? null : K.worldForDay(day);
    app.innerHTML = `
      <div class="player" style="--wc:${w ? w.color : 'var(--teal)'};--wl:${w ? w.light : '#E6F6F1'}">
        <header class="pl-top">
          <button type="button" class="icon-btn" data-act="pl-exit" aria-label="Exit session">${icon('x')}</button>
          <div class="pl-prog"><span id="plCount"></span><div class="seg" id="plSeg" aria-hidden="true"></div></div>
          <div class="star-pill" aria-label="Stars">${icon('star')}<b id="plStars">${K.totalStars()}</b></div>
        </header>
        <div class="pl-stage" id="plStage"></div>
        <div class="pl-layer" id="plLayer" hidden></div>
        <div class="sr-only" aria-live="polite" id="plLive"></div>
      </div>`;
    renderActivity();
  }

  function saveProgress() { if (!P.practice) { K.state.inProgress = { day: P.day, index: P.index }; K.save(); } }
  function announce(t) { const l = $('#plLive'); if (l) l.textContent = t; }

  function renderActivity() {
    clearTimer(); clearRest();
    if (P.media) { P.media.destroy(); P.media = null; }
    const it = P.items[P.index], a = A(it.id), c = catOf(a), n = P.items.length, ph = phases(P.items)[P.index];
    const awarded = !P.practice && K.state.awards[P.day + ':' + P.index];
    P.total = it.d; P.remaining = it.d; P.phase = 'ready'; P.lastSec = null;
    $('#plCount').textContent = P.practice ? 'Practice' : `Activity ${P.index + 1} of ${n}`;
    $('#plSeg').innerHTML = P.items.map((x, i) => `<i class="${!P.practice && K.state.awards[P.day + ':' + i] ? 'done' : ''} ${i === P.index ? 'cur' : ''}"></i>`).join('');
    $('#plStars').textContent = K.totalStars();
    $('#plStage').innerHTML = `
      <div class="pl-media-col">
        <div class="pl-media" id="plMedia"></div>
        ${P.practice ? '' : `<span class="pl-phase ${ph}">${{ warm: 'Warm-up', main: 'Activity', cool: 'Cool-down' }[ph]}</span>`}
        ${awarded ? `<span class="pl-collected">${icon('star')} Stars collected</span>` : ''}
      </div>
      <div class="pl-panel">
        ${catChip(c)}
        <h1 class="pl-name" id="plName" tabindex="-1">${esc(a.name)}</h1>
        <p class="pl-sub">${P.practice ? 'Practice' : `Activity ${P.index + 1} of ${n}`}</p>
        <p class="pl-instr">“${esc(a.instructions)}”</p>
        <div class="pl-timer" id="plTimer">
          <svg viewBox="0 0 120 120" class="ring" aria-hidden="true"><circle cx="60" cy="60" r="52" class="ring-bg"/><circle cx="60" cy="60" r="52" class="ring-fg" id="plRing" style="stroke-dasharray:${RING_C.toFixed(1)};stroke-dashoffset:0"/></svg>
          <div class="pl-time"><b id="plSec">${it.d}</b><span>seconds</span></div>
        </div>
        <p class="pl-hint" id="plHint">Press Start when you're ready!</p>
        <div class="pl-ctrls">
          <button type="button" class="btn round ghost" data-act="pl-restart" aria-label="Restart timer">${icon('replay')}</button>
          <button type="button" class="btn xl primary" id="plStart" data-act="pl-toggle">${icon('play')} Start</button>
          <button type="button" class="btn xl sun" id="plDid" data-act="pl-did">${icon('check')} I Did It!</button>
        </div>
        <div class="pl-nav">
          <button type="button" class="btn small ghost" data-act="pl-prev" ${P.index === 0 ? 'disabled' : ''}>${icon('left')} Previous</button>
          ${P.practice ? '' : `<button type="button" class="btn small ghost" data-act="pl-swap">${icon('swap')} Swap</button><button type="button" class="btn small ghost" data-act="pl-skip">${icon('skip')} Skip</button>`}
          <button type="button" class="btn small ghost" data-act="pl-next" ${P.index === n - 1 ? 'disabled' : ''}>Next ${icon('right')}</button>
        </div>
        <details class="grown"><summary>${icon('parent')} For grown-ups</summary>
          <dl class="info-list compact"><div><dt>How to</dt><dd>${esc(a.parent)}</dd></div><div><dt>Easier</dt><dd>${esc(a.easier)}</dd></div><div><dt>Supervision</dt><dd>${esc(a.supervision)}</dd></div><div><dt>Space</dt><dd>${esc(a.space)}</dd></div></dl>
        </details>
      </div>`;
    window.scrollTo(0, 0);
    P.media = K.mountMedia($('#plMedia'), a, { big: true });
    const nm = $('#plName'); if (nm) nm.focus({ preventScroll: true });
    announce(`${a.name}. ${a.instructions} ${it.d} seconds.`);
    updateTimerUI();
  }

  function updateTimerUI() {
    const sec = Math.ceil(P.remaining), ring = $('#plRing'); if (!ring) return;
    $('#plSec').textContent = sec;
    ring.style.strokeDashoffset = (RING_C * (1 - P.remaining / P.total)).toFixed(1);
    const btn = $('#plStart'), hint = $('#plHint'), timer = $('#plTimer'), did = $('#plDid');
    const L = { ready: [icon('play') + ' Start', "Press Start when you're ready!"], running: [icon('pause') + ' Pause', 'Keep going, you can do it!'], paused: [icon('play') + ' Resume', 'Paused. Ready when you are!'], timeup: [icon('replay') + ' Again', "Time's up! Did you do it?"] }[P.phase];
    btn.innerHTML = L[0]; hint.textContent = L[1];
    timer.className = 'pl-timer ' + P.phase;
    did.classList.toggle('pulse', P.phase === 'timeup');
  }
  function startTimer() {
    if (P.remaining <= 0) P.remaining = P.total;
    P.endAt = performance.now() + P.remaining * 1000; P.phase = 'running';
    K.sound('go'); clearTimer(); P.tick = setInterval(tick, 200); updateTimerUI();
    if (P.media) P.media.play();
  }
  function pauseTimer() { P.remaining = Math.max(0, (P.endAt - performance.now()) / 1000); clearTimer(); P.phase = 'paused'; updateTimerUI(); }
  function tick() {
    const r = (P.endAt - performance.now()) / 1000; P.remaining = Math.max(0, r);
    const sec = Math.ceil(P.remaining);
    if (sec !== P.lastSec) { P.lastSec = sec; if (sec <= 3 && sec > 0) K.sound('tick'); }
    if (r <= 0) { clearTimer(); P.phase = 'timeup'; K.sound('success'); announce("Time's up! Did you do it?"); }
    updateTimerUI();
  }

  ACT['pl-toggle'] = () => {
    if (!P.on || P.layer) return;
    if (P.phase === 'running') pauseTimer();
    else if (P.phase === 'timeup') { P.remaining = P.total; startTimer(); }
    else startTimer();
  };
  ACT['pl-restart'] = () => { clearTimer(); P.remaining = P.total; P.phase = 'ready'; updateTimerUI(); };
  ACT['pl-prev'] = () => { if (!P.on || P.index === 0 || P.layer) return; P.index--; saveProgress(); renderActivity(); };
  ACT['pl-next'] = () => { if (!P.on || P.index >= P.items.length - 1 || P.layer) return; P.index++; saveProgress(); renderActivity(); };
  ACT['pl-skip'] = () => { if (!P.on || P.layer) return; if (P.index >= P.items.length - 1) return finishSession(); P.index++; saveProgress(); renderActivity(); };
  ACT['pl-exit'] = async () => {
    if (P.practice) return history.length > 1 ? history.back() : go('library');
    if (P.phase === 'running') pauseTimer();
    if (P.media) P.media.pause();
    const ok = await confirmBox({ title: 'Take a break?', text: 'Your progress is saved. You can continue this adventure later from your map.', ok: 'Save & exit', cancel: 'Keep playing' });
    if (ok) { saveProgress(); go('map'); }
  };
  ACT['pl-swap'] = () => {
    if (!P.on || P.layer) return;
    if (P.phase === 'running') pauseTimer();
    const cur = P.items[P.index], a = A(cur.id), inSession = P.items.map((x) => x.id);
    const alts = K.ACTIVITIES.filter((x) => x.category === a.category && inSession.indexOf(x.id) < 0);
    const m = modal({
      title: 'Swap for another activity', cls: 'small',
      html: `<p class="muted">Pick another ${esc(catOf(a).name)} activity:</p>${alts.length ? `<div class="swap-grid">${alts.map((x) => `<button type="button" class="swap-opt" data-m="pick" data-id="${x.id}">${catDot(x)}<span>${esc(x.name)}</span></button>`).join('')}</div>` : `<p>No other activity of this kind${K.demo() ? ' in the demo' : ''}. You can skip this one instead.</p>`}`,
      handlers: {
        pick: (b) => {
          P.items[P.index] = { id: b.dataset.id, d: cur.d, r: cur.r };
          K.entry(P.day).edited = true; K.save(); m.close(); renderActivity(); toast('Swapped!');
        }
      }
    });
  };

  ACT['pl-did'] = () => {
    if (!P.on || P.busy || P.layer) return;
    P.busy = true; clearTimer();
    if (P.media) P.media.pause();
    const gained = P.practice ? 0 : K.awardActivity(P.day, P.index);
    const msg = CHEERS[rnd(CHEERS.length)];
    K.sound('success'); if (gained) setTimeout(() => K.sound('star'), 250);
    confetti(45);
    showLayer(`
      <div class="celebrate" role="status">
        <div class="burst" aria-hidden="true">${icon('star')}</div>
        <h2>${msg}</h2>
        <p class="plus">${gained ? `+${gained} stars!` : P.practice ? 'Great practice!' : 'Stars already collected. Great practice!'}</p>
        <button type="button" class="btn sun big" data-act="pl-after">${P.index >= P.items.length - 1 ? 'Finish' : 'Continue'} ${icon('right')}</button>
      </div>`);
    $('#plStars').textContent = K.totalStars();
    P.celebrateT = setTimeout(() => ACT['pl-after'](), 2600);
  };
  ACT['pl-after'] = () => {
    if (!P.on || P.layer !== 'show') return;
    clearTimeout(P.celebrateT); P.busy = false;
    if (P.practice || P.index >= P.items.length - 1) return finishSession();
    const rest = P.items[P.index].r;
    if (!rest) return nextActivity();
    showRest(rest);
  };
  function showLayer(html) { const l = $('#plLayer'); l.innerHTML = html; l.hidden = false; P.layer = 'show'; const b = l.querySelector('button'); if (b) b.focus({ preventScroll: true }); }
  function hideLayer() { const l = $('#plLayer'); if (l) { l.hidden = true; l.innerHTML = ''; } P.layer = null; }
  function nextActivity() { hideLayer(); P.index++; saveProgress(); renderActivity(); }

  function showRest(sec) {
    const nx = A(P.items[P.index + 1].id);
    P.restTotal = sec; P.restLeft = sec; P.restPaused = false;
    K.state.inProgress = { day: P.day, index: P.index + 1 }; K.save(); // resume on the next activity
    showLayer(`
      <div class="rest">
        <p class="eyebrow">Rest & breathe</p>
        <div class="pl-timer rest-ring">
          <svg viewBox="0 0 120 120" class="ring" aria-hidden="true"><circle cx="60" cy="60" r="52" class="ring-bg"/><circle cx="60" cy="60" r="52" class="ring-fg" id="rsRing" style="stroke-dasharray:${RING_C.toFixed(1)};stroke-dashoffset:0"/></svg>
          <div class="pl-time"><b id="rsSec">${sec}</b><span>seconds</span></div>
        </div>
        <p class="muted">Sip some water and get ready!</p>
        <div class="next-card"><span class="muted">Next up</span>${catDot(nx)}<b>${esc(nx.name)}</b></div>
        <div class="btn-row center">
          <button type="button" class="btn sun big" data-act="pl-ready">${icon('play')} I'm Ready!</button>
          <button type="button" class="btn ghost" data-act="pl-rest-pause" id="rsPause">${icon('pause')} Pause rest</button>
        </div>
      </div>`);
    P.layer = 'rest';
    const startAt = performance.now();
    P.restEnd = startAt + sec * 1000;
    clearRest();
    P.restTick = setInterval(() => {
      if (P.restPaused) return;
      P.restLeft = Math.max(0, (P.restEnd - performance.now()) / 1000);
      const s = $('#rsSec'), r = $('#rsRing');
      if (s) s.textContent = Math.ceil(P.restLeft);
      if (r) r.style.strokeDashoffset = (RING_C * (1 - P.restLeft / P.restTotal)).toFixed(1);
      if (P.restLeft <= 0) { clearRest(); K.sound('go'); nextActivity(); }
    }, 200);
  }
  ACT['pl-ready'] = () => { if (P.layer !== 'rest') return; clearRest(); nextActivity(); };
  ACT['pl-rest-pause'] = () => {
    if (P.layer !== 'rest') return;
    P.restPaused = !P.restPaused;
    if (!P.restPaused) P.restEnd = performance.now() + P.restLeft * 1000;
    $('#rsPause').innerHTML = P.restPaused ? icon('play') + ' Resume rest' : icon('pause') + ' Pause rest';
  };

  function finishSession() {
    clearTimer(); clearRest(); clearTimeout(P.celebrateT); P.busy = false;
    if (P.media) P.media.pause();
    if (P.practice) {
      showLayer(`<div class="summary"><div class="burst" aria-hidden="true">${icon('star')}</div><h2>Nice practice!</h2><p>Want to add it to your adventure? Ask a grown-up.</p><div class="btn-row center"><button type="button" class="btn ghost big" data-act="nav" data-to="try/${P.items[0].id}">${icon('replay')} Try again</button><button type="button" class="btn sun big" data-act="nav" data-to="library">${icon('book')} Back to library</button></div></div>`);
      P.layer = 'summary'; return;
    }
    const day = P.day, e = K.entry(day);
    const doneCount = P.items.filter((x, i) => K.state.awards[day + ':' + i]).length;
    if (!doneCount) {
      showLayer(`<div class="summary"><h2>Almost there!</h2><p>Finish at least one activity to complete Day ${day}. Tap “I Did It!” after each one.</p><div class="btn-row center"><button type="button" class="btn sun big" data-act="pl-restart-session">${icon('replay')} Back to activity 1</button><button type="button" class="btn ghost big" data-act="nav" data-to="map">${icon('map')} My map</button></div></div>`);
      P.layer = 'summary'; return;
    }
    const before = Object.keys(K.state.badges);
    K.completeSession(day);
    K.state.inProgress = null; K.save(true);
    const fresh = K.evaluateBadges().filter((b) => before.indexOf(b.key) < 0);
    const earned = K.totalStars() - P.starsAtStart;
    const starsNow = K.totalStars();
    const newRewards = K.state.rewards.filter((r) => r.stars <= starsNow && r.stars > P.starsAtStart);
    const worldB = fresh.filter((b) => b.world);
    const champion = fresh.some((b) => b.key === 'champion');
    const w = K.worldForDay(day);
    showLayer(`
      <div class="summary">
        <div class="trophy-art" aria-hidden="true">${K.medalSVG({ name: 'Trophy', color: w.color, shape: 'trophy' })}</div>
        <p class="eyebrow">Day ${day} · ${esc(w.name)}</p>
        <h2>${P.wasDone ? 'Replay complete!' : 'Session completed!'}</h2>
        <p>${P.wasDone ? 'Practice makes progress. Stars for this day were already collected.' : `Amazing job, ${esc(K.state.profile.nickname)}!`}</p>
        <div class="sum-tiles">
          <div><b>${doneCount}/${e.items.length}</b><span>activities completed</span></div>
          <div class="star"><b>+${earned}</b><span>stars earned</span></div>
          <div><b>${starsNow}</b><span>total stars</span></div>
        </div>
        ${worldB.map((b) => `<div class="milestone" style="--wc:${b.color}">${K.medalSVG(b)}<div><b>${esc(K.WORLDS.find((x) => x.key === b.world).name)} complete!</b><p>You earned the ${esc(b.name)} badge.</p></div></div>`).join('')}
        ${fresh.filter((b) => !b.world).length ? `<h3>Badges unlocked</h3><div class="sum-badges">${fresh.filter((b) => !b.world).map((b) => `<div>${K.medalSVG(b)}<span>${esc(b.name)}</span></div>`).join('')}</div>` : ''}
        ${newRewards.map((r) => `<div class="milestone reward-unlock">${icon('gift', 'big-ico')}<div><b>Reward unlocked: ${esc(r.title)}</b><p>Ask your grown-up!</p></div></div>`).join('')}
        <div class="btn-row center">
          ${champion ? `<button type="button" class="btn sun big" data-act="nav" data-to="certificate">${icon('medal')} See My Certificate</button>` : ''}
          <button type="button" class="btn ${champion ? 'ghost' : 'sun'} big" data-act="nav" data-to="map">${icon('map')} Back to My Adventure Map</button>
          ${fresh.length ? `<button type="button" class="btn ghost big" data-act="nav" data-to="awards">${icon('trophy')} My badges</button>` : ''}
        </div>
      </div>`);
    P.layer = 'summary';
    $('#plStars').textContent = starsNow;
    confetti(140); K.sound('fanfare');
  }
  ACT['pl-restart-session'] = () => { hideLayer(); P.index = 0; saveProgress(); renderActivity(); };

  /* boot */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  K.app = { route, P }; // exposed for QA scripts
})(window.K3L = window.K3L || {});
