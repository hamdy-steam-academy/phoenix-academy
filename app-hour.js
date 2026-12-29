/* Phoenix Academy — home hub + "مهمة اليوم" (daily mission).
   Home is an ordered list of subjects with today's requirement. The mission walks
   real blocks with a countdown each, and a 30-mission plan that covers every
   planned unit exactly once. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;
  var S = P.S, esc = P.esc;

  P.hourHome = true;
  /* the home hub is a single column: every card is a full-width row */
  (function () {
    var st = document.createElement('style');
    st.textContent = '#app.p-home{display:block!important}#app.p-home>.card{width:100%;margin-bottom:12px}';
    (document.head || document.documentElement).appendChild(st);
  })();

  var ORDER = ['interview', 'ielts', 'chem', 'phys', 'lab', 'ai', 'gclaude', 'teaching'];
  var PLAN_SUBS = ['ielts', 'chem', 'phys', 'lab', 'ai', 'gclaude', 'teaching'];
  var DAYS = 30;
  var BLOCK_MINS = { interview: 12, ielts: 15, chem: 15, phys: 10, other: 8 };
  var BLOCK_LABEL = {
    interview: { ar: 'مقابلات', en: 'Interview' },
    ielts: { ar: 'آيلتس', en: 'IELTS' },
    chem: { ar: 'كيمياء', en: 'Chemistry' },
    phys: { ar: 'فيزياء', en: 'Physics' },
    other: { ar: 'باقي المواد', en: 'Lab · AI · Claude · Teaching' }
  };

  var VIRTUAL = { interview: { id: 'interview', name: { en: 'Interview training', ar: 'تدريب المقابلات' }, glyph: '◎' } };
  function subj(id) {
    var list = P.subjects || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return VIRTUAL[id] || null;
  }
  function unitsOf(sub) { return ((P.plan && P.plan.units) || []).filter(function (u) { return u.sub === sub; }); }
  function isDone(id) { return !!(S.done && S.done[id]); }
  function nextUnit(sub) {
    var list = unitsOf(sub);
    for (var i = 0; i < list.length; i++) if (!isDone(list[i].id)) return list[i];
    return list[0] || null;
  }
  function titleOf(u) { if (!u) return { ar: '—', en: '—' }; var L = P.lectures && P.lectures[u.id]; return (L && L.t) || u.t || { ar: u.id, en: u.id }; }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }

  /* ---------- the 30-mission plan: every planned unit once ---------- */
  var MISSIONS = null;
  function buildMissions() {
    if (MISSIONS) return MISSIONS;
    var per = {}, carry = {};
    PLAN_SUBS.forEach(function (s) { per[s] = unitsOf(s).map(function (u) { return u.id; }); carry[s] = 0; });
    var out = [], idx = {};
    PLAN_SUBS.forEach(function (s) { idx[s] = 0; });
    for (var d = 1; d <= DAYS; d++) {
      var m = { d: d, bySub: {} };
      PLAN_SUBS.forEach(function (s) {
        carry[s] += per[s].length / DAYS;
        var take = Math.floor(carry[s] + 1e-9);
        carry[s] -= take;
        var list = [];
        while (take > 0 && idx[s] < per[s].length) { list.push(per[s][idx[s]++]); take--; }
        if (list.length) m.bySub[s] = list;
      });
      /* any leftovers land on the last mission so coverage is exactly 100% */
      if (d === DAYS) {
        PLAN_SUBS.forEach(function (s) {
          while (idx[s] < per[s].length) { (m.bySub[s] = m.bySub[s] || []).push(per[s][idx[s]++]); }
        });
      }
      out.push(m);
    }
    MISSIONS = out;
    return out;
  }
  P.__missions = function () { return buildMissions(); };
  function missionOf(d) { var all = buildMissions(); return all[Math.min(DAYS, Math.max(1, d)) - 1]; }

  function missionState() {
    if (!S.mission) S.mission = { done: {}, i: 0, startedAt: null };
    return S.mission;
  }
  function missionsDone() { return Object.keys(S.mission ? S.mission.done : {}).length; }
  function currentMissionNo() { var n = missionsDone() + 1; return Math.min(DAYS, n); }

  /* coverage: real units passed, not pages opened */
  function coverage() {
    var out = {}, tot = 0, cov = 0;
    ORDER.forEach(function (s) {
      if (s === 'interview') {
        var iv = P.IV || { plan: [] };
        var total = iv.plan.length || DAYS;
        var done = S.iv && S.iv.done ? Object.keys(S.iv.done).length : 0;
        out[s] = { total: total, done: Math.min(done, total) };
        tot += total; cov += out[s].done;
        return;
      }
      var list = unitsOf(s);
      if (!list.length) { out[s] = { total: 0, done: 0 }; return; }
      var d2 = list.filter(function (u) { return isDone(u.id); }).length;
      out[s] = { total: list.length, done: d2 };
      tot += list.length; cov += d2;
    });
    out.__all = { total: tot, done: cov };
    return out;
  }

  /* ---------- home ---------- */
  function todayLine(id) {
    if (id === 'interview') {
      var IV = P.IV || { plan: [] }, next = null;
      for (var i = 0; i < IV.plan.length; i++) { if (!S.iv || !S.iv.done || !S.iv.done[String(IV.plan[i].d)]) { next = IV.plan[i]; break; } }
      next = next || IV.plan[0];
      if (!next) return { ar: 'خطة المقابلات', en: 'Interview plan', link: '#/interview' };
      return { ar: 'يوم ' + arNum(next.d) + ' · ' + next.topic.ar, en: 'Day ' + next.d + ' · ' + next.topic.en, link: '#/iv/' + next.d };
    }
    var u = nextUnit(id);
    if (!u) return { ar: 'مفيش وحدات', en: 'No units', link: '#/subjects' };
    var t = titleOf(u);
    return { ar: t.ar, en: t.en, link: '#/lecture/' + u.id };
  }

  P.sessionHome = function () {
    var c = coverage(), mn = currentMissionNo(), ms = missionOf(mn);
    var pct = c.__all.total ? Math.round(c.__all.done / c.__all.total * 100) : 0;
    var h = '';
    h += '<section class="card hero"><div class="kicker">' + 'مهمة اليوم' + '</div>';
    h += '<h1 class="title" style="font-size:20px">' + 'مهمة ' + arNum(mn) + ' من ' + arNum(DAYS) + '<span class="ar">' + 'بلوكات حقيقية من المنصة، مؤقت لكل واحد' + '</span></h1>';
    h += '<div class="meta"><span class="tag">' + 'تغطية ' + arNum(pct) + '%</span><span class="tag">' + arNum(missionsDone()) + ' مهمة خلصت</span><span class="tag">' + 'السلسلة ' + arNum((S.streak && S.streak.n) || 0) + '</span></div>';
    h += '<div class="progbar" style="margin-top:8px"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="btnrow" style="margin-top:10px"><a class="btn primary" href="#/mission" style="font-size:16px;padding:12px 18px">' + '▶ ابدأ مهمة ' + arNum(mn) + '</a><a class="btn ghost" href="#/session">' + 'جلسة اليوم العادية' + '</a></div></section>';

    /* coverage strip */
    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>' + 'التغطية' + '</h2><div class="en">' + 'Units passed, not pages opened' + '</div></div></div>';
    ORDER.forEach(function (id) {
      var s = subj(id); if (!s) return;
      var v = c[id] || { total: 0, done: 0 };
      var p = v.total ? Math.round(v.done / v.total * 100) : 0;
      h += '<div style="padding:4px 0"><div class="row small" style="justify-content:space-between"><span>' + esc(s.name.ar) + '</span><span class="muted">' + arNum(v.done) + ' / ' + arNum(v.total) + ' · ' + arNum(p) + '%</span></div>';
      h += '<div class="progbar" style="margin-top:3px"><i style="width:' + p + '%"></i></div></div>';
    });
    h += '<div class="tiny muted" style="margin-top:8px">' + 'المهمة بتتحسب لما تعدّي وحداتها بأسئلتها، مش لما تفتح الصفحة.' + '</div></section>';

    h += '<div class="sechead" style="margin-top:6px"><span class="bar"></span><div><h2>' + 'المواد — بالترتيب' + '</h2><div class="en">' + 'Today, subject by subject' + '</div></div></div>';
    ORDER.forEach(function (id, i) {
      var s = subj(id); if (!s) return;
      var n = id === 'interview' ? (P.IV && P.IV.plan ? P.IV.plan.length : 0) : unitsOf(id).length;
      if (!n && id !== 'interview') return;
      var line = todayLine(id);
      h += '<section class="card"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px">';
      h += '<div style="flex:1"><div class="kicker">' + (i + 1) + ' · ' + esc(s.name.en) + '</div>';
      h += '<h2 style="font-size:17px;margin:2px 0 4px">' + esc(s.name.ar) + '</h2>';
      h += '<div class="small">' + esc(line.ar) + '</div>';
      h += '<div class="tiny muted ltr" style="text-align:left">' + esc(line.en) + '</div>';
      h += '</div><a class="btn primary" href="' + esc(line.link) + '" style="white-space:nowrap">' + 'ابدأ' + '</a></div></section>';
    });
    return h;
  };

  /* ---------- mission run ---------- */
  function blocksOf(m) {
    var b = [{ key: 'interview', sub: 'interview' }];
    ['ielts', 'chem', 'phys'].forEach(function (s) { if (m.bySub[s] && m.bySub[s].length) b.push({ key: s, sub: s }); });
    var other = [];
    ['lab', 'ai', 'gclaude', 'teaching'].forEach(function (s) { if (m.bySub[s]) other = other.concat(m.bySub[s]); });
    if (other.length) b.push({ key: 'other', sub: 'other', units: other });
    return b;
  }
  function runState() {
    var ms = missionState();
    if (!ms.run || ms.run.d !== currentMissionNo() || !ms.run.blocks) {
      var m = missionOf(currentMissionNo());
      ms.run = { d: m.d, blocks: blocksOf(m).map(function (b) { return { key: b.key, units: b.units || null, done: false, skipped: false }; }), i: 0, startedAt: null };
      P.save();
    }
    return ms.run;
  }
  function resetRun() { var ms = missionState(); ms.run = null; P.save(); return runState(); }

  function interviewDay() {
    var IV = P.IV || { plan: [], units: {} }, next = null;
    for (var i = 0; i < IV.plan.length; i++) { if (!S.iv || !S.iv.done || !S.iv.done[String(IV.plan[i].d)]) { next = IV.plan[i]; break; } }
    return next || IV.plan[0];
  }

  function unitCard(id) {
    var L = (P.lectures && P.lectures[id]) || {};
    var t = titleOf({ id: id });
    var h = '<div style="margin-top:8px"><div class="small">' + esc(t.ar) + '</div><div class="tiny muted ltr" style="text-align:left">' + esc(t.en) + '</div>';
    ((L.s && L.s.en) || []).slice(0, 2).forEach(function (b) {
      h += '<div style="margin-top:6px"><div class="tiny" style="color:var(--gold)">' + esc(b.h) + '</div><div class="small ltr" style="text-align:left">' + esc(b.p) + '</div></div>';
    });
    var pr = (L.pr || []).slice(0, 3);
    if (pr.length) {
      pr.forEach(function (q, qi) {
        h += '<div style="padding:6px 0"><div class="small">' + esc(q.q) + '</div><div class="btnrow" style="flex-wrap:wrap;gap:6px;margin-top:6px">';
        q.o.forEach(function (o, oi) { h += '<button class="btn ghost small mopt" data-qi="' + qi + '" data-oi="' + oi + '" data-a="' + q.a + '">' + esc(o) + '</button>'; });
        h += '</div><div class="tiny mfb" data-qi="' + qi + '"></div></div>';
      });
    }
    h += '<div class="btnrow" style="margin-top:6px"><a class="btn ghost small" href="#/lecture/' + esc(id) + '">افتح الوحدة كاملة</a></div></div>';
    return h;
  }

  function blockBody(b) {
    if (b.key === 'interview') {
      var IV = P.IV || { units: {} };
      var day = interviewDay(), u = IV.units && IV.units[String(day.d)];
      var h = '<div class="small muted">يوم ' + arNum(day.d) + ' · ' + esc(day.topic.ar) + '</div>';
      if (!u) return h + '<div class="small" style="margin-top:8px">اليوم ده لسه بيتكتب — افتح صفحة المقابلات للأيام الجاهزة.</div>';
      u.qs.forEach(function (q, i) {
        h += '<div style="border-top:1px solid rgba(255,255,255,.08);padding:8px 0"><div class="small ltr" style="text-align:left">' + (i + 1) + '. ' + esc(q.q) + '</div>';
        h += '<details><summary class="tiny" style="cursor:pointer;color:var(--gold)">إجابة STAR</summary><div class="tiny" style="line-height:1.8;margin-top:6px">S — ' + esc(q.star.s) + '<br>T — ' + esc(q.star.t) + '<br>A — ' + esc(q.star.a) + '<br>R — ' + esc(q.star.r) + '</div></details></div>';
      });
      return h + '<div class="btnrow" style="margin-top:6px"><a class="btn ghost small" href="#/iv/' + day.d + '">افتح اليوم كامل</a></div>';
    }
    var units = b.units || (missionOf(currentMissionNo()).bySub[b.key] || []);
    if (!units.length) return '<div class="small">مفيش وحدات في البلوك ده.</div>';
    var h2 = '';
    units.forEach(function (id) { h2 += unitCard(id); });
    return h2;
  }

  P.viewMission = function () {
    var ms0 = missionState();
    if (ms0.showSummary) return missionSummary(ms0.showSummary);
    var rs = runState();
    if (rs.i >= rs.blocks.length) return missionSummary(rs);
    var b = rs.blocks[rs.i];
    var mins = (P.hourMins || BLOCK_MINS[b.key] || 10);
    var lab = BLOCK_LABEL[b.key] || { ar: b.key, en: b.key };
    var h = '<section class="card hero"><div class="kicker">' + 'مهمة ' + arNum(rs.d) + ' من ' + arNum(DAYS) + ' · بلوك ' + arNum(rs.i + 1) + ' من ' + arNum(rs.blocks.length) + '</div>';
    h += '<h1 class="title" style="font-size:20px">' + esc(lab.ar) + ' <span class="ar">' + arNum(BLOCK_MINS[b.key] || 10) + ' دقيقة</span></h1>';
    h += '<div class="row" style="justify-content:space-between;align-items:center;margin-top:6px"><div class="timer" id="hourClock" style="font-size:30px">' + ('0' + Math.round(mins)).slice(-2) + ':00' + '</div><div class="tiny muted">' + 'بيتنقل لوحده لما الوقت يخلص' + '</div></div>';
    h += '<div class="progbar" style="margin-top:8px"><i id="hourBar" style="width:100%"></i></div></section>';
    h += '<section class="card">' + blockBody(b) + '</section>';
    h += '<section class="card"><div class="btnrow"><button class="btn primary" id="hourDone">' + 'خلصت' + '</button><button class="btn ghost" id="hourSkip">' + 'تخطي' + '</button><button class="btn ghost" id="hourStop">' + 'خروج' + '</button></div></section>';
    return h;
  };

  function missionSummary(rs) {
    var done = rs.blocks.filter(function (b) { return b.done; }).length;
    var skipped = rs.blocks.filter(function (b) { return b.skipped; }).length;
    var mins = rs.startedAt ? Math.max(1, Math.round((Date.now() - rs.startedAt) / 60000)) : 0;
    var c = coverage(), pct = c.__all.total ? Math.round(c.__all.done / c.__all.total * 100) : 0;
    var h = '<section class="card hero"><div class="kicker">' + 'خلصت مهمة ' + arNum(rs.d) + '</div>';
    h += '<h1 class="title">' + arNum(done) + ' من ' + arNum(rs.blocks.length) + '<span class="ar">' + 'بلوكات خلصت' + '</span></h1>';
    h += '<div class="meta"><span class="tag">' + arNum(mins) + ' دقيقة</span><span class="tag">' + 'اتخطى ' + arNum(skipped) + '</span><span class="tag">' + 'تغطية ' + arNum(pct) + '%</span><span class="tag">' + 'السلسلة ' + arNum((S.streak && S.streak.n) || 0) + '</span></div></section>';
    h += '<section class="card">';
    rs.blocks.forEach(function (b, i) {
      var lab = BLOCK_LABEL[b.key] || { ar: b.key };
      h += '<div class="row small" style="justify-content:space-between;padding:5px 0;border-top:1px solid rgba(255,255,255,.06)"><span>' + esc(lab.ar) + '</span><b>' + (b.done ? '✓ خلص' : b.skipped ? 'اتخطى' : '—') + '</b></div>';
    });
    h += '<div class="btnrow" style="margin-top:10px"><button class="btn primary" id="hourAgain">' + 'ابدأ مهمة ' + arNum(Math.min(DAYS, rs.d + 1)) + '</button><a class="btn ghost" href="#/">' + 'الرئيسية' + '</a></div>';
    h += '<div class="tiny muted" style="margin-top:6px">' + 'العدّاد بيمشي مهمة كل يوم. لو خلصت بدري، تقدر تبدأ مهمة بكرة من غير ما العدّاد يتخطى يوم.' + '</div></section>';
    return h;
  }

  P.bindMission = function () {
    var rs = runState();
    var again = document.getElementById('hourAgain');
    if (again) again.addEventListener('click', function () {
      var ms = missionState();
      ms.done[String(rs.d)] = P.todayISO();
      ms.showSummary = null;
      ms.run = null; P.save();
      if (P.touchStreak) P.touchStreak();
      P.route();
    });
    if (rs.i >= rs.blocks.length) return;
    if (!rs.startedAt) { rs.startedAt = Date.now(); P.save(); }
    var b = rs.blocks[rs.i];
    var mins = (P.hourMins || BLOCK_MINS[b.key] || 10);
    var left = Math.round(mins * 60), total = left;
    var clock = document.getElementById('hourClock'), bar = document.getElementById('hourBar');
    function paint() {
      if (clock) clock.textContent = ('0' + Math.floor(left / 60)).slice(-2) + ':' + ('0' + (left % 60)).slice(-2);
      if (bar) bar.style.width = Math.max(0, Math.round(left / total * 100)) + '%';
    }
    var tick = setInterval(function () { left--; paint(); if (left <= 0) { clearInterval(tick); advance(false); } }, 1000);
    paint();
    function advance(skip) {
      clearInterval(tick);
      var cur = rs.blocks[rs.i];
      if (skip) cur.skipped = true; else cur.done = true;
      rs.i = rs.i + 1;
      if (rs.i >= rs.blocks.length) {
        var ms = missionState();
        ms.done[String(rs.d)] = P.todayISO();
        ms.showSummary = { d: rs.d, blocks: rs.blocks, startedAt: rs.startedAt };
        ms.run = null;
        if (P.touchStreak) P.touchStreak();
      }
      P.save(); P.route();
    }
    var d = document.getElementById('hourDone'); if (d) d.addEventListener('click', function () { advance(false); });
    var s = document.getElementById('hourSkip'); if (s) s.addEventListener('click', function () { advance(true); });
    var x = document.getElementById('hourStop'); if (x) x.addEventListener('click', function () { clearInterval(tick); location.hash = '#/'; });
    Array.prototype.forEach.call(document.querySelectorAll('button.mopt'), function (btn) {
      btn.addEventListener('click', function () {
        var qi = btn.getAttribute('data-qi'), oi = +btn.getAttribute('data-oi'), a = +btn.getAttribute('data-a');
        var fb = document.querySelector('.mfb[data-qi="' + qi + '"]');
        if (fb) fb.innerHTML = (oi === a) ? '<span style="color:var(--ok)">✓ صح</span>' : '<span style="color:var(--bad)">✗ الصح: ' + esc(btn.parentNode.querySelectorAll('button')[a].textContent) + '</span>';
      });
    });
  };

  var _afterM = P.afterRender;
  P.afterRender = function (parts) {
    if (_afterM) { try { _afterM(parts); } catch (e) {} }
    var r = (parts && parts[0]) || '';
    if (r === 'mission' || r === 'hour') P.bindMission();
  };
})();
