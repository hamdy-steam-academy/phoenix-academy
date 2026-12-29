/* Phoenix Academy — course layer views: syllabus, gradebook, week board. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;
  var S = P.S, esc = P.esc;

  function init() {
    if (!S.course) S.course = {};
    if (!S.course.scores) S.course.scores = {};
    if (!S.course.start) S.course.start = {};
    (P.courseList ? P.courseList() : []).forEach(function (c) {
      if (!S.course.start[c.id]) S.course.start[c.id] = c.start;
      if (!S.course.scores[c.id]) S.course.scores[c.id] = {};
    });
  }
  init();

  function iso(d) { var p = function (n) { return ('0' + n).slice(-2); }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  function dayDiff(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000); }
  function weekNo(c) {
    var start = S.course.start[c.id] || c.start, t = P.todayISO();
    var d = dayDiff(start, t);
    if (d < 0) return 1;
    return Math.min(c.weeks, Math.floor(d / 7) + 1);
  }
  function score(c, item) {
    var s = S.course.scores[c.id] || {};
    var v = s[item.id];
    return (v == null || v === '') ? null : Number(v);
  }
  function weighted(c) {
    var A = P.ASSESS[c.sub]; if (!A) return null;
    var total = 0, got = 0, missing = [];
    A.items.forEach(function (it) {
      var v = score(c, it);
      total += it.weight;
      if (v == null) missing.push(it.id);
      else got += (Math.max(0, Math.min(100, v)) / 100) * it.weight;
    });
    return { pct: total ? Math.round((got / total) * 100) : 0, missing: missing };
  }
  function grade(pct) {
    var g = [[90, 'A'], [80, 'B'], [70, 'C'], [60, 'D'], [0, 'F']];
    for (var i = 0; i < g.length; i++) if (pct >= g[i][0]) return g[i][1];
    return 'F';
  }

  /* ---------- syllabus ---------- */
  P.viewSyllabus = function (sub) {
    var c = P.courseOf(sub) || P.courseOf('ielts');
    if (!c) return '<div class="card">لا يوجد مقرر بعد.</div>';
    var A = P.ASSESS[c.sub], wn = weekNo(c);
    var h = '<a class="backlink" href="#/subject/' + esc(c.sub) + '">→ ' + esc(P.courseOf(c.sub) ? 'المادة' : '') + '</a>';
    h += '<section class="card hero"><div class="kicker">' + esc(c.code) + '</div>';
    h += '<h1 class="title">' + esc(c.title.ar) + '<span class="ar">' + esc(c.title.en) + '</span></h1>';
    h += '<div class="meta"><span class="tag">' + c.weeks + ' أسابيع</span><span class="tag">' + c.credits + ' ساعات معتمدة</span><span class="tag">' + esc(c.level.ar) + '</span><span class="tag">الأسبوع ' + wn + ' من ' + c.weeks + '</span></div></section>';

    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>مخرجات التعلم</h2><div class="en">Learning outcomes</div></div></div>';
    c.outcomes.forEach(function (o) {
      h += '<div class="row" style="gap:8px;align-items:flex-start;padding:6px 0"><b style="color:var(--gold);min-width:22px">' + o.n + '.</b><div class="small">' + esc(o.ar) + '<div class="ltr muted" style="font-size:12px;opacity:.75">' + esc(o.en) + '</div></div></div>';
    });
    h += '</section>';

    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>الجدول — ٨ أسابيع</h2><div class="en">Schedule</div></div></div>';
    c.weeksPlan.forEach(function (w) {
      var rd = (c.readings || []).filter(function (r) { return r.w === w.w; });
      h += '<div class="q" style="' + (w.w === wn ? 'border-color:var(--gold)' : '') + '">';
      h += '<div class="qt">الأسبوع ' + w.w + (w.w === wn ? ' · الأسبوع الحالي' : '') + '</div>';
      h += '<div class="small">' + esc(w.theme.ar) + '</div>';
      h += '<div class="small muted ltr" style="text-align:left">' + esc(w.theme.en) + '</div>';
      if (w.units && w.units.length) {
        h += '<div class="meta">' + w.units.map(function (u) { return '<a class="tag" href="#/lecture/' + esc(u) + '">' + esc(u) + '</a>'; }).join(' ') + '</div>';
      }
      rd.forEach(function (r) {
        h += '<div class="small"><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.title) + '</a> <span class="muted">· ' + esc(r.src) + '</span></div>';
      });
      h += '<div class="small" style="margin-top:4px">تسليم: ' + esc(w.deliverable.ar) + '</div>';
      h += '</div>';
    });
    h += '</section>';

    if (A) {
      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>التقييم</h2><div class="en">Assessment</div></div></div>';
      h += '<div class="small muted">الدرجة النهائية = مسائل ٢٠٪ + نصف الفصل ٢٠٪ + مشروع ٢٠٪ + نهائي ٤٠٪. مسائل المشكلة بتتسلّم كل خميس الساعة ٢٢:٠٠.</div>';
      h += '<div class="meta">' + A.items.map(function (it) { return '<span class="tag">' + esc(it.title.ar) + ' · ' + it.weight + '%</span>'; }).join(' ') + '</div>';
      h += '<div class="sechead" style="margin-top:10px"><span class="bar"></span><div><h2>معايير التصحيح</h2><div class="en">Rubric</div></div></div>';
      A.rubric.forEach(function (r) { h += '<div class="row small" style="justify-content:space-between"><span>' + esc(r.ar) + '</span><b>' + r.w + '%</b></div>'; });
      h += '</section>';
    }
    return h;
  };

  /* ---------- gradebook ---------- */
  P.viewGradebook = function () {
    var list = P.courseList ? P.courseList() : [];
    var h = '<div class="kicker">Gradebook</div><h1 class="title">سجل الدرجات</h1>';
    if (!list.length) return h + '<div class="card">لا يوجد مقرر بعد.</div>';
    list.forEach(function (c) {
      var A = P.ASSESS[c.sub]; if (!A) return;
      var w = weighted(c);
      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>' + esc(c.title.ar) + '</h2><div class="en">' + esc(c.code) + '</div></div></div>';
      h += '<div class="meta"><span class="tag">المجموع: ' + w.pct + '%</span><span class="tag">التقدير: ' + grade(w.pct) + '</span><span class="tag">ناقص: ' + w.missing.length + '</span></div>';
      h += '<div class="progbar"><i style="width:' + w.pct + '%"></i></div>';
      h += '<table style="width:100%;border-collapse:collapse;margin-top:8px">';
      h += '<tr class="small muted"><td>البند</td><td>الوزن</td><td>الموعد</td><td>الدرجة</td></tr>';
      A.items.forEach(function (it) {
        var v = score(c, it);
        var cell = it.kind === 'ps' ? '<a href="#/ps/' + esc(c.sub) + '/' + String(it.id.replace('ps', '')) + '">' + esc(it.title.ar) + '</a>' : esc(it.title.ar);
        h += '<tr class="small" style="border-top:1px solid rgba(255,255,255,.06)"><td>' + cell + '</td><td>' + it.weight + '%</td><td>' + esc(it.due) + '</td>' +
          '<td><input class="gs" data-sub="' + esc(c.sub) + '" data-item="' + esc(it.id) + '" inputmode="numeric" value="' + (v == null ? '' : v) + '" placeholder="—" style="width:58px;background:rgba(255,255,255,.05);color:inherit;border:1px solid rgba(255,255,255,.14);border-radius:8px;padding:4px 6px;text-align:center"></td></tr>';
      });
      h += '</table></section>';
    });
    h += '<section class="card"><div class="small muted">الدرجات بتتحط من صفحة المقرر بعد التصحيح. السجل بيحسب المتوسط المرجّح تلقائيًا، والتقدير من ٦٠٪ للناجح.</div></section>';
    return h;
  };

  /* ---------- week board ---------- */
  P.viewWeek = function () {
    var list = P.courseList ? P.courseList() : [];
    var h = '<div class="kicker">Week board</div><h1 class="title">لوحة الأسبوع</h1>';
    if (!list.length) return h + '<div class="card">لا يوجد مقرر بعد.</div>';
    list.forEach(function (c) {
      var wn = weekNo(c), wk = (c.weeksPlan || []).filter(function (x) { return x.w === wn; })[0];
      var A = P.ASSESS[c.sub];
      var due = A ? A.items.filter(function (it) { return it.week === wn; }) : [];
      h += '<section class="card"><div class="kicker">' + esc(c.code) + '</div><h2 style="font-size:17px">' + esc(c.title.ar) + '</h2>';
      h += '<div class="meta"><span class="tag">الأسبوع ' + wn + ' من ' + c.weeks + '</span>' + (wk ? '<span class="tag">' + esc(wk.theme.ar) + '</span>' : '') + '</div>';
      if (wk) {
        h += '<div class="small" style="margin-top:6px">التسليم: ' + esc(wk.deliverable.ar) + '</div>';
        if (wk.units && wk.units.length) h += '<div class="meta">' + wk.units.map(function (u) { return '<a class="tag" href="#/lecture/' + esc(u) + '">' + esc(u) + '</a>'; }).join(' ') + '</div>';
      }
      due.forEach(function (it) {
        var v = score(c, it);
        var psn = it.kind === 'ps' ? String(it.id.replace('ps', '')) : null;
        var label = psn ? '<a href="#/ps/' + esc(c.sub) + '/' + psn + '">' + esc(it.title.ar) + '</a>' : esc(it.title.ar);
        h += '<div class="row small" style="justify-content:space-between;padding:4px 0"><span>' + label + ' · ' + esc(it.due) + '</span><b>' + (v == null ? 'مستني' : v + '%') + '</b></div>';
      });
      h += '<div class="btnrow" style="margin-top:8px"><a class="btn ghost" href="#/syllabus/' + esc(c.sub) + '">الخطة الكاملة</a><a class="btn ghost" href="#/gradebook">سجل الدرجات</a></div>';
      h += '</section>';
    });
    return h;
  };

  /* ---------- home card ---------- */
  function homeCard() {
    if (P.hourHome) return;
    var app = document.getElementById('app'); if (!app) return;
    if (document.getElementById('courseCard')) return;
    var list = P.courseList ? P.courseList() : []; if (!list.length) return;
    var box = document.createElement('section');
    box.className = 'card'; box.id = 'courseCard';
    var inner = '<div class="kicker">الفصل الأول · مقررين بالتوازي</div><div class="small muted" style="margin-bottom:6px">٨ أسابيع لكل مقرر، تسليم أسبوعي يوم الخميس ٢٢:٠٠.</div>';
    list.forEach(function (c) {
      var w = weighted(c), wn = weekNo(c);
      inner += '<div class="row" style="justify-content:space-between;padding:6px 0;border-top:1px solid rgba(255,255,255,.06)">' +
        '<div><div class="small">' + esc(c.title.ar) + '</div><div class="tiny muted">الأسبوع ' + wn + ' · ' + w.pct + '% · ' + grade(w.pct) + '</div></div>' +
        '<a class="btn ghost small" href="#/syllabus/' + esc(c.sub) + '">المقرر</a></div>';
    });
    inner += '<div class="btnrow" style="margin-top:8px"><a class="btn ghost small" href="#/week">لوحة الأسبوع</a><a class="btn ghost small" href="#/gradebook">سجل الدرجات</a></div>';
    box.innerHTML = inner;
    var hero = app.querySelector('section.card.hero');
    if (hero && hero.parentNode === app) app.insertBefore(box, hero.nextSibling);
    else app.insertBefore(box, app.firstChild);
  }
  /* ---------- problem set submission ---------- */
  function psOf(sub, n) {
    var list = (P.PS && P.PS[sub]) || [];
    for (var i = 0; i < list.length; i++) if (String(list[i].n) === String(n)) return list[i];
    return null;
  }
  function answers(sub) { if (!S.course.answers) S.course.answers = {}; if (!S.course.answers[sub]) S.course.answers[sub] = {}; return S.course.answers[sub]; }
  function subs(sub) { if (!S.course.subs) S.course.subs = {}; if (!S.course.subs[sub]) S.course.subs[sub] = {}; return S.course.subs[sub]; }

  P.viewPS = function (sub, n) {
    var c = P.courseOf(sub) || P.courseOf('ielts'); if (!c) return '<div class="card">لا يوجد مقرر.</div>';
    var ps = psOf(c.sub, n); if (!ps) return '<div class="card">مفيش المسألة دي.</div>';
    var A = P.ASSESS[c.sub], a = answers(c.sub), sb = subs(c.sub);
    var key = String(ps.n), done = sb[key];
    var h = '<a class="backlink" href="#/syllabus/' + esc(c.sub) + '">→ خطة المقرر</a>';
    h += '<section class="card hero"><div class="kicker">' + esc(c.code) + ' · Problem set ' + ps.n + '</div>';
    h += '<h1 class="title" style="font-size:19px">مسألة ' + ps.n + '<span class="ar">' + (done ? 'تم التسليم ' + esc(done.at) : 'لسه متسلّمتش') + '</span></h1>';
    h += '<div class="meta"><span class="tag">الموعد: الخميس ٢٢:٠٠</span><span class="tag">' + ps.minutes + ' دقيقة</span><span class="tag">الوزن: ٢٫٥٪</span></div></section>';

    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>المطلوب</h2><div class="en">The task</div></div></div>';
    h += '<p class="small">' + esc(ps.task.ar) + '</p><p class="small muted ltr" style="text-align:left">' + esc(ps.task.en) + '</p></section>';

    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>قبل ما تسلّم</h2><div class="en">Checklist</div></div></div>';
    ps.checklist.forEach(function (x) { h += '<div class="row small" style="gap:8px;padding:3px 0"><span>□</span><span>' + esc(x.ar) + '</span></div>'; });
    h += '</section>';

    if (A) {
      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>معايير التصحيح</h2><div class="en">Rubric</div></div></div>';
      A.rubric.forEach(function (r) { h += '<div class="row small" style="justify-content:space-between"><span>' + esc(r.ar) + '</span><b>' + r.w + '%</b></div>'; });
      h += '</section>';
    }

    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>تسليمك</h2><div class="en">Your submission</div></div></div>';
    h += '<textarea id="psAnswer" class="ltr" style="width:100%;min-height:180px;background:rgba(255,255,255,.04);color:inherit;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:10px;font-size:14px" placeholder="Write your answer here…">' + esc(a[key] || '') + '</textarea>';
    h += '<div class="btnrow" style="margin-top:8px"><button class="btn primary" id="psSave">احفظ</button><button class="btn ghost" id="psSubmit">سلّم</button></div>';
    h += '<div class="tiny muted" style="margin-top:6px">الكتابة بتتحفظ تلقائيًا مع كل حفظ. التسليم بيسجل التاريخ والساعة.</div></section>';
    return h;
  };

  P.bindPS = function (sub, n) {
    var ta = document.getElementById('psAnswer'); if (!ta) return;
    var c = P.courseOf(sub) || P.courseOf('ielts');
    var key = String(n), a = answers(c.sub), sb = subs(c.sub);
    function save() { a[key] = ta.value; P.save(); if (P.toast) P.toast('اتحفظ'); }
    var sv = document.getElementById('psSave'); if (sv) sv.addEventListener('click', save);
    var su = document.getElementById('psSubmit');
    if (su) su.addEventListener('click', function () {
      a[key] = ta.value;
      var words = (ta.value.trim().split(/\s+/).filter(Boolean)).length;
      sb[key] = { at: P.fmtDate ? P.fmtDate(P.todayISO()) : P.todayISO(), words: words, iso: P.todayISO() };
      P.save();
      if (P.toast) P.toast('اتسلّمت · ' + words + ' كلمة');
      P.route();
    });
  };

  /* ---------- weekly report (10 lines, Arabic) ---------- */
  P.viewReport = function () {
    var list = P.courseList ? P.courseList() : [];
    var lines = [];
    var streak = (S.streak && S.streak.n) || 0;
    var mastered = 0, units = (P.plan && P.plan.units) || [];
    units.forEach(function (u) { var m = S.unit && S.unit[u.id]; if (m && m.st === 'mastered') mastered++; });
    lines.push('تقرير الأسبوع — ' + (P.fmtDate ? P.fmtDate(P.todayISO()) : P.todayISO()));
    lines.push('السلسلة: ' + streak + ' يوم · الوحدات المتقنة: ' + mastered + ' من ' + units.length + '.');
    list.forEach(function (c) {
      var wn = weekNo(c), w = weighted(c), A = P.ASSESS[c.sub], sb = subs(c.sub);
      var psDone = A ? A.items.filter(function (it) { return it.kind === 'ps' && sb[String(it.id.replace('ps', ''))]; }).length : 0;
      var wk = (c.weeksPlan || []).filter(function (x) { return x.w === wn; })[0];
      lines.push(c.title.ar + ' — الأسبوع ' + wn + ' من ' + c.weeks + (wk ? ' · ' + wk.theme.ar : '') + '.');
      lines.push('  المسائل المسلّمة: ' + psDone + ' من ٨ · المجموع المرجّح: ' + w.pct + '% (' + grade(w.pct) + ').');
      var next = A ? A.items.filter(function (it) { return it.week >= wn && score(c, it) == null; })[0] : null;
      if (next) lines.push('  القادم: ' + next.title.ar + ' — ' + next.due + '.');
    });
    var totalPs = 0, donePs = 0;
    list.forEach(function (c) {
      var A = P.ASSESS[c.sub], sb = subs(c.sub);
      if (!A) return;
      A.items.forEach(function (it) { if (it.kind === 'ps') { totalPs++; if (sb[String(it.id.replace('ps', ''))]) donePs++; } });
    });
    lines.push('التسليمات: ' + donePs + ' من ' + totalPs + ' مسألة اتسلّمت.');
    var weakest = null;
    list.forEach(function (c) { var w = weighted(c); if (!weakest || w.pct < weakest.pct) weakest = { c: c, pct: w.pct }; });
    lines.push(weakest ? ('التوصية: الأسبوع الجاي ركّز على ' + weakest.c.title.ar + ' — سلّم مسألته الأولى قبل الخميس ٢٢:٠٠.') : 'التوصية: ابدأ أول مسألة قبل الخميس ٢٢:٠٠.');
    var last = lines.slice(0, 10);
    var h = '<div class="kicker">Weekly report</div><h1 class="title">التقرير الأسبوعي</h1>';
    h += '<section class="card"><div class="small" style="line-height:2">' + last.map(function (l) { return esc(l); }).join('<br>') + '</div></section>';
    h += '<section class="card"><div class="btnrow"><button class="btn ghost" id="copyReport">انسخ التقرير</button><a class="btn ghost" href="#/gradebook">سجل الدرجات</a></div></section>';
    return h;
  };
  P.bindReport = function () {
    var b = document.getElementById('copyReport'); if (!b) return;
    b.addEventListener('click', function () {
      var txt = document.querySelector('.card .small').innerText;
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { if (P.toast) P.toast('اتنسخ'); });
      else if (P.toast) P.toast('مش متاح النسخ هنا');
    });
  };

  P.bindGradebook = function () {
    Array.prototype.forEach.call(document.querySelectorAll('input.gs'), function (inp) {
      inp.addEventListener('change', function () {
        var sub = inp.getAttribute('data-sub'), it = inp.getAttribute('data-item');
        var v = inp.value.trim();
        if (!S.course.scores[sub]) S.course.scores[sub] = {};
        if (v === '') delete S.course.scores[sub][it];
        else {
          var num = Math.max(0, Math.min(100, Number(v)));
          if (isNaN(num)) { inp.value = ''; return; }
          S.course.scores[sub][it] = num;
          inp.value = num;
        }
        P.save();
        if (P.toast) P.toast('اتحفظت الدرجة');
        P.route();
      });
    });
  };

  var _after = P.afterRender;
  P.afterRender = function (parts) {
    if (_after) { try { _after(parts); } catch (e) {} }
    var r = (parts && parts[0]) || '';
    if (r === 'ps') P.bindPS(parts[1], parts[2]);
    else if (r === 'gradebook') P.bindGradebook();
    else if (r === 'report') P.bindReport();
  };

  function maybe() {
    var h = location.hash || '#/';
    if (h === '#/' || h === '' || h === '#') setTimeout(homeCard, 200);
  }
  window.addEventListener('hashchange', maybe);
  document.addEventListener('DOMContentLoaded', maybe);
  maybe();
})();
