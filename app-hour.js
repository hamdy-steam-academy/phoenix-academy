/* Phoenix Academy — home hub + "مهمة اليوم".
   Home: ordered subject cards with today's item. Mission: four 15-minute blocks,
   one complete unit per block, timers auto-advance, summary at the end.
   The plan covers every planned unit exactly once; the mission count is derived
   from that content, not fixed by hand. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;
  var S = P.S, esc = P.esc;

  P.hourHome = true;
  (function () {
    var st = document.createElement('style');
    st.textContent = '#app.p-home{display:block!important}#app.p-home>.card{width:100%;margin-bottom:12px}' +
      '.msum-grid{display:block}@media(min-width:860px){.msum-grid{display:grid;grid-template-columns:1fr 1fr;column-gap:28px}.msum-grid>div:nth-child(-n+2){border-top:0!important}}' +
      '@media(min-width:860px){.card.hero .title{font-size:26px}}';
    (document.head || document.documentElement).appendChild(st);
  })();

  var ORDER = ['interview', 'ielts', 'chem', 'phys', 'lab', 'ai', 'gclaude', 'teaching'];
  var PLAN_SUBS = ['ielts', 'chem', 'phys', 'lab', 'ai', 'gclaude', 'teaching'];
  var BLOCK_MINS = 15;

  var VIRTUAL = { interview: { id: 'interview', name: { en: 'Interview training', ar: 'تدريب المقابلات' }, glyph: '◎' } };
  function subj(id) {
    var list = P.subjects || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return VIRTUAL[id] || null;
  }
  function unitsOf(sub) { return ((P.plan && P.plan.units) || []).filter(function (u) { return u.sub === sub; }); }
  function isDone(id) { return !!(S.done && S.done[id]); }
  function nextUnit(sub) {
    /* the home card follows the mission queue so both point at the same unit */
    var m = missionOf(currentMissionNo());
    if (m && m.items) {
      for (var j = 0; j < m.items.length; j++) {
        var it = m.items[j];
        if (it.type === 'u' && it.sub === sub && it.id) {
          var list0 = unitsOf(sub);
          for (var k = 0; k < list0.length; k++) if (list0[k].id === it.id && !isDone(it.id)) return list0[k];
        }
      }
    }
    var l = unitsOf(sub); for (var i = 0; i < l.length; i++) if (!isDone(l[i].id)) return l[i]; return l[0] || null;
  }
  function titleOf(id) { var L = P.lectures && P.lectures[id]; if (L && L.t) return L.t; for (var i = 0; i < (P.plan.units || []).length; i++) if (P.plan.units[i].id === id) return P.plan.units[i].t || { ar: id, en: id }; return { ar: id, en: id }; }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }

  /* ---------- the plan: every planned unit exactly once ---------- */
  var QUEUE = null, MISSIONS = null;
  function buildQueue() {
    if (QUEUE) return QUEUE;
    var per = {}, idx = {};
    PLAN_SUBS.forEach(function (s) { per[s] = unitsOf(s).map(function (u) { return u.id; }); idx[s] = 0; });
    function take(s) { return idx[s] < per[s].length ? per[s][idx[s]++] : null; }
    var q = [], ivDays = (P.IV && P.IV.plan) ? P.IV.plan.length : 30;
    for (var d = 1; d <= ivDays; d++) {
      q.push({ type: 'iv', d: d });
      ['ielts', 'chem', 'phys'].forEach(function (s) { var u = take(s); if (u) q.push({ type: 'u', sub: s, id: u }); });
    }
    var rest = ['lab', 'ai', 'gclaude', 'teaching', 'ielts', 'chem', 'phys'];
    var more = true;
    while (more) {
      more = false;
      rest.forEach(function (s) { var u = take(s); if (u) { q.push({ type: 'u', sub: s, id: u }); more = true; } });
    }
    QUEUE = q;
    return q;
  }
  function buildMissions() {
    if (MISSIONS) return MISSIONS;
    var q = buildQueue(), out = [];
    for (var i = 0; i < q.length; i += 4) out.push({ n: out.length + 1, items: q.slice(i, i + 4) });
    MISSIONS = out;
    return out;
  }
  function totalMissions() { return buildMissions().length; }
  function missionOf(n) { var all = buildMissions(); return all[Math.min(all.length, Math.max(1, n)) - 1]; }

  function missionState() {
    if (!S.mission) S.mission = { done: {}, run: null, showSummary: null };
    if (!S.mission.done) S.mission.done = {};
    return S.mission;
  }
  function missionsDone() { return Object.keys(missionState().done).length; }
  function currentMissionNo() { return Math.min(totalMissions(), missionsDone() + 1); }

  function coverage() {
    var out = {}, tot = 0, cov = 0;
    ORDER.forEach(function (s) {
      if (s === 'interview') {
        var plan = (P.IV && P.IV.plan) ? P.IV.plan.length : 30;
        var done = (S.iv && S.iv.done) ? Object.keys(S.iv.done).length : 0;
        out[s] = { total: plan, done: Math.min(done, plan) };
      } else {
        var list = unitsOf(s);
        out[s] = { total: list.length, done: list.filter(function (u) { return isDone(u.id); }).length };
      }
      tot += out[s].total; cov += out[s].done;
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
    var t = titleOf(u.id);
    return { ar: t.ar, en: t.en, link: '#/lecture/' + u.id };
  }

  P.sessionHome = function () {
    var c = coverage(), mn = currentMissionNo(), tm = totalMissions();
    var pct = c.__all.total ? Math.round(c.__all.done / c.__all.total * 100) : 0;
    var h = '';
    h += '<section class="card hero"><div class="kicker">' + 'مهمة اليوم' + '</div>';
    h += '<h1 class="title" style="font-size:20px">' + 'مهمة ' + arNum(mn) + ' من ' + arNum(tm) + '<span class="ar">' + '٤ بلوكات × ١٥ دقيقة · وحدة كاملة في كل بلوك' + '</span></h1>';
    h += '<div class="meta"><span class="tag">' + 'تغطية ' + arNum(pct) + '%</span><span class="tag">' + arNum(missionsDone()) + ' مهمة خلصت</span><span class="tag">' + 'السلسلة ' + arNum((S.streak && S.streak.n) || 0) + '</span></div>';
    h += '<div class="progbar" style="margin-top:8px"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="btnrow" style="margin-top:10px"><a class="btn primary" href="#/mission" style="font-size:16px;padding:12px 18px">' + '▶ ابدأ مهمة ' + arNum(mn) + '</a><a class="btn ghost" href="#/session">' + 'جلسة اليوم العادية' + '</a></div></section>';

    /* course front door: always visible on the home page */
    var courses = (P.courseList ? P.courseList() : []);
    if (courses.length) {
      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>' + 'المقررات' + '</h2><div class="en">Syllabus · gradebook · week board</div></div><a class="tag" href="#/courses">' + 'الكل' + '</a></div>';
      courses.forEach(function (c) {
        h += '<div class="row small" style="justify-content:space-between;padding:6px 0;border-top:1px solid rgba(255,255,255,.06)"><span><b>' + esc(c.code) + '</b> · ' + esc(c.title.ar) + '</span><span><a class="tag" href="#/syllabus/' + esc(c.sub) + '">' + 'الخطة' + '</a> <a class="tag" href="#/gradebook">' + 'الدرجات' + '</a> <a class="tag" href="#/week">' + 'الأسبوع' + '</a></span></div>';
      });
      h += '</section>';
    }
    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>' + 'التغطية' + '</h2><div class="en">' + 'Units passed with their questions, not pages opened' + '</div></div></div>';
    ORDER.forEach(function (id) {
      var s = subj(id); if (!s) return;
      var v = c[id] || { total: 0, done: 0 };
      var p = v.total ? Math.round(v.done / v.total * 100) : 0;
      h += '<div style="padding:4px 0"><div class="row small" style="justify-content:space-between"><span>' + esc(s.name.ar) + '</span><span class="muted"><span class="ratio">' + arNum(v.done) + ' / ' + arNum(v.total) + '</span> · ' + arNum(p) + '%</span></div>';
      h += '<div class="progbar" style="margin-top:3px"><i style="width:' + p + '%"></i></div></div>';
    });
    h += '</section>';

    h += '<div class="sechead" style="margin-top:6px"><span class="bar"></span><div><h2>' + 'المواد — بالترتيب' + '</h2><div class="en">' + 'Today, subject by subject' + '</div></div></div>';
    ORDER.forEach(function (id, i) {
      var s = subj(id); if (!s) return;
      var n = id === 'interview' ? ((P.IV && P.IV.plan) ? P.IV.plan.length : 0) : unitsOf(id).length;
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
  function runState() {
    var ms = missionState(), n = currentMissionNo();
    if (!ms.run || ms.run.n !== n) {
      ms.run = { n: n, i: 0, startedAt: null, marks: missionOf(n).items.map(function () { return { done: false, skipped: false }; }), answers: {}, acks: {} };
      P.save();
    }
    return ms.run;
  }

  function interviewDay() {
    var IV = P.IV || { plan: [], units: {} }, next = null;
    for (var i = 0; i < IV.plan.length; i++) { if (!S.iv || !S.iv.done || !S.iv.done[String(IV.plan[i].d)]) { next = IV.plan[i]; break; } }
    return next || IV.plan[0];
  }

  function unitBody(id) {
    var L = (P.lectures && P.lectures[id]) || {}, t = titleOf(id);
    var h = '<div class="small">' + esc(t.ar) + '</div><div class="tiny muted ltr" style="text-align:left">' + esc(t.en) + '</div>';
    ((L.s && L.s.en) || []).slice(0, 3).forEach(function (b) {
      h += '<div style="margin-top:8px"><div class="tiny" style="color:var(--gold)">' + esc(b.h) + '</div><div class="small ltr" style="text-align:left">' + esc(b.p) + '</div></div>';
    });
    var pr = (L.pr || []).slice(0, 3);
    if (pr.length) {
      pr.forEach(function (q, qi) {
        h += '<div style="padding:6px 0"><div class="small">' + esc(q.q) + '</div><div class="btnrow" style="flex-wrap:wrap;gap:6px;margin-top:6px">';
        q.o.forEach(function (o, oi) { h += '<button class="btn ghost small mopt" data-qi="' + qi + '" data-oi="' + oi + '" data-a="' + q.a + '">' + esc(o) + '</button>'; });
        h += '</div><div class="tiny mfb" data-qi="' + qi + '"></div></div>';
      });
    }
    h += '<div class="btnrow" style="margin-top:8px"><a class="btn ghost small" href="#/lecture/' + esc(id) + '">افتح الوحدة كاملة</a></div>';
    return h;
  }

  function itemBody(it) {
    if (it.type === 'iv') {
      var IV = P.IV || { units: {} }, day = (IV.plan || []).filter(function (p) { return p.d === it.d; })[0] || interviewDay();
      var u = IV.units && IV.units[String(day.d)];
      var h = '<div class="small muted">يوم ' + arNum(day.d) + ' · ' + esc(day.topic.ar) + '</div>';
      if (!u) return h + '<div class="small" style="margin-top:8px">اليوم ده لسه بيتكتب.</div>';
      u.qs.forEach(function (q, i) {
        h += '<div style="border-top:1px solid rgba(255,255,255,.08);padding:8px 0"><div class="small ltr" style="text-align:left">' + (i + 1) + '. ' + esc(q.q) + '</div>';
        h += '<details><summary class="tiny" style="cursor:pointer;color:var(--gold)">إجابة STAR</summary><div class="tiny" style="line-height:1.8;margin-top:6px">S — ' + esc(q.star.s) + '<br>T — ' + esc(q.star.t) + '<br>A — ' + esc(q.star.a) + '<br>R — ' + esc(q.star.r) + '</div></details></div>';
      });
      h += '<label class="row small" style="gap:8px;padding:8px 0"><input type="checkbox" id="ivAck"><span>أجبت الأسئلة الثلاثة بصوت عالي</span></label>';
      return h + '<div class="btnrow" style="margin-top:6px"><a class="btn ghost small" href="#/iv/' + day.d + '">افتح اليوم كامل</a></div>';
    }
    return unitBody(it.id);
  }

  function blockClock() {
    var rs = (S.mission && S.mission.run) || null;
    var total = Math.round((P.hourMins || BLOCK_MINS) * 60);
    var left = total;
    if (rs && rs.blockAt && rs.blockI === rs.i) left = Math.max(0, total - Math.round((Date.now() - rs.blockAt) / 1000));
    return ('0' + Math.floor(left / 60)).slice(-2) + ':' + ('0' + (left % 60)).slice(-2);
  }

  P.viewMission = function () {
    var ms = missionState();
    if (ms.showSummary) return missionSummary(ms.showSummary);
    var rs = runState(), m = missionOf(rs.n);
    var it = m.items[rs.i];
    var label = it.type === 'iv' ? { ar: 'مقابلات', en: 'Interview' } : (subj(it.sub) ? subj(it.sub).name : { ar: it.sub, en: it.sub });
    var h = '<section class="card hero"><div class="kicker">' + 'مهمة ' + arNum(rs.n) + ' من ' + arNum(totalMissions()) + ' · بلوك ' + arNum(rs.i + 1) + ' من ' + arNum(m.items.length) + '</div>';
    h += '<h1 class="title" style="font-size:20px">' + esc(label.ar) + ' <span class="ar">' + arNum(BLOCK_MINS) + ' دقيقة</span></h1>';
    h += '<div class="row" style="justify-content:space-between;align-items:center;margin-top:6px"><div class="timer" id="hourClock" style="font-size:30px">' + blockClock() + '</div><div class="tiny muted">' + 'بيتنقل لوحده لما الوقت يخلص' + '</div></div>';
    h += '<div class="progbar" style="margin-top:8px"><i id="hourBar" style="width:100%"></i></div></section>';
    h += '<section class="card">' + itemBody(it) + '</section>';
    h += '<section class="card"><div class="btnrow"><button class="btn primary" id="hourDone">' + 'خلصت' + '</button><button class="btn ghost" id="hourSkip">' + 'تخطي' + '</button><button class="btn ghost" id="hourStop">' + 'خروج' + '</button></div></section>';
    return h;
  };

  function missionSummary(sum) {
    var done = sum.marks.filter(function (x) { return x.done; }).length;
    var skipped = sum.marks.filter(function (x) { return x.skipped; }).length;
    var mins = sum.startedAt ? Math.max(1, Math.round((Date.now() - sum.startedAt) / 60000)) : 0;
    var c = coverage(), pct = c.__all.total ? Math.round(c.__all.done / c.__all.total * 100) : 0;
    var m = missionOf(sum.n);
    var h = '<section class="card hero"><div class="kicker">' + 'خلصت مهمة ' + arNum(sum.n) + '</div>';
    h += '<h1 class="title">' + arNum(done) + ' من ' + arNum(sum.marks.length) + '<span class="ar">' + 'بلوكات خلصت' + '</span></h1>';
    h += '<div class="meta"><span class="tag">' + arNum(mins) + ' دقيقة</span><span class="tag">' + 'اتخطى ' + arNum(skipped) + '</span><span class="tag">' + 'تغطية ' + arNum(pct) + '%</span><span class="tag">' + 'السلسلة ' + arNum((S.streak && S.streak.n) || 0) + '</span></div></section>';
    h += '<section class="card"><div class="msum-grid">';
    m.items.forEach(function (it, i) {
      var lab = it.type === 'iv' ? 'مقابلات' : (subj(it.sub) ? subj(it.sub).name.ar : it.sub);
      var mk = sum.marks[i] || {};
      h += '<div class="row small" style="justify-content:space-between;padding:5px 0;border-top:1px solid rgba(255,255,255,.06)"><span>' + esc(lab) + '</span><b>' + (mk.done ? '✓ خلص' : mk.skipped ? 'اتخطى' : '—') + '</b></div>';
    });
    h += '</div>';
    h += '<div class="btnrow" style="margin-top:10px"><button class="btn primary" id="hourAgain">' + 'ابدأ مهمة ' + arNum(Math.min(totalMissions(), sum.n + 1)) + '</button><a class="btn ghost" href="#/">' + 'الرئيسية' + '</a></div>';
    h += '<div class="tiny muted" style="margin-top:6px">' + 'العدّاد بيمشي مهمة كل يوم. لو خلصت بدري، تقدر تبدأ مهمة بكرة من غير ما العدّاد يتخطى يوم.' + '</div></section>';
    return h;
  }

  P.bindMission = function () {
    var ms = missionState();
    var again = document.getElementById('hourAgain');
    if (again) again.addEventListener('click', function () {
      var sum = ms.showSummary; if (sum) ms.done[String(sum.n)] = P.todayISO();
      ms.showSummary = null; ms.run = null; P.save();
      if (P.touchStreak) P.touchStreak();
      P.route();
    });
    if (ms.showSummary) return;
    var rs = runState(), m = missionOf(rs.n);
    if (!rs.startedAt) { rs.startedAt = Date.now(); P.save(); }
    if (!rs.blockAt || rs.blockI !== rs.i) { rs.blockAt = Date.now(); rs.blockI = rs.i; P.save(); }
    var mins = (P.hourMins || BLOCK_MINS);
    var total = Math.round(mins * 60);
    var spent = Math.max(0, Math.round((Date.now() - rs.blockAt) / 1000));
    var left = Math.max(0, total - spent);
    var clock = document.getElementById('hourClock'), bar = document.getElementById('hourBar');
    function paint() {
      if (clock) clock.textContent = ('0' + Math.floor(left / 60)).slice(-2) + ':' + ('0' + (left % 60)).slice(-2);
      if (bar) bar.style.width = Math.max(0, Math.round(left / total * 100)) + '%';
    }
    var tick = setInterval(function () { left--; paint(); if (left <= 0) { clearInterval(tick); advance(true); if (P.toast) P.toast('خلص الوقت — البلوك اتحسب فات'); } }, 1000);
    paint();
    function record(it, ok, n) {
      if (!S.unit) S.unit = {};
      if (!S.events) S.events = [];
      var prev = S.unit[it.id] || {};
      var need = Math.ceil(0.8 * n);
      S.unit[it.id] = { st: ok >= need ? 'mastered' : 'practiced', seen: prev.seen || P.todayISO(), last: ok, n: n, tries: (prev.tries || 0) + 1, best: Math.max(prev.best || 0, ok) };
      S.done[it.id] = new Date().toISOString();
      S.events.push({ t: 'mission_unit', at: new Date().toISOString(), unit: it.id, ok: ok, n: n, mission: rs.n });
      if (S.events.length > 300) S.events = S.events.slice(-300);
    }
    function advance(skip) {
      clearInterval(tick);
      var it = m.items[rs.i];
      var mk = rs.marks[rs.i] || { done: false, skipped: false };
      var valid = false;
      if (!skip) {
        if (it.type === 'iv') {
          var ack = document.getElementById('ivAck');
          valid = !!(ack && ack.checked);
          if (valid) { if (!S.iv) S.iv = { done: {}, self: {}, answers: {} }; if (!S.iv.done) S.iv.done = {}; S.iv.done[String(it.d)] = P.todayISO(); }
        } else {
          var ans = rs.answers[rs.i] || {};
          var qs = ((P.lectures && P.lectures[it.id] && P.lectures[it.id].pr) || []).slice(0, 3);
          var answered = Object.keys(ans).length;
          if (qs.length && answered >= qs.length) {
            var ok = 0;
            qs.forEach(function (q, qi) { if (ans[qi] === q.a) ok++; });
            record(it, ok, qs.length);
            valid = true;
          }
        }
      }
      if (valid) mk.done = true; else mk.skipped = true;
      rs.marks[rs.i] = mk;
      rs.i = rs.i + 1;
      if (rs.i >= m.items.length) {
        ms.done[String(rs.n)] = P.todayISO();
        ms.showSummary = { n: rs.n, marks: rs.marks, startedAt: rs.startedAt };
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
        if (!rs.answers[rs.i]) rs.answers[rs.i] = {};
        rs.answers[rs.i][qi] = oi;
        P.save();
      });
    });
  };

  P.__missionPlan = function () {
    return buildMissions().map(function (m) { return { n: m.n, items: m.items.map(function (i) { return i.type === 'iv' ? 'iv' + i.d : i.sub + ':' + i.id; }) }; });
  };

  var _afterM = P.afterRender;
  P.afterRender = function (parts) {
    if (_afterM) { try { _afterM(parts); } catch (e) {} }
    var r = (parts && parts[0]) || '';
    if (r === 'mission' || r === 'hour') P.bindMission();
  };
})();
