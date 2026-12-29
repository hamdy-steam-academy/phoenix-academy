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
        h += '<tr class="small" style="border-top:1px solid rgba(255,255,255,.06)"><td>' + esc(it.title.ar) + '</td><td>' + it.weight + '%</td><td class="ltr">' + esc(it.due) + '</td><td>' + (v == null ? '<span class="muted">—</span>' : v + '%') + '</td></tr>';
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
        h += '<div class="row small" style="justify-content:space-between;padding:4px 0"><span>' + esc(it.title.ar) + ' · <span class="ltr">' + esc(it.due) + '</span></span><b>' + (v == null ? 'مستني' : v + '%') + '</b></div>';
      });
      h += '<div class="btnrow" style="margin-top:8px"><a class="btn ghost" href="#/syllabus/' + esc(c.sub) + '">الخطة الكاملة</a><a class="btn ghost" href="#/gradebook">سجل الدرجات</a></div>';
      h += '</section>';
    });
    return h;
  };

  /* ---------- home card ---------- */
  function homeCard() {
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
  function maybe() {
    var h = location.hash || '#/';
    if (h === '#/' || h === '' || h === '#') setTimeout(homeCard, 200);
  }
  window.addEventListener('hashchange', maybe);
  document.addEventListener('DOMContentLoaded', maybe);
  maybe();
})();
