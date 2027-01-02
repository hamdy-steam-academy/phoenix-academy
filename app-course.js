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
      if (!S.course.start[c.id] || S.course.start[c.id] < P.TERM_START) S.course.start[c.id] = c.start;
      if (!S.course.scores[c.id]) S.course.scores[c.id] = {};
    });
  }
  init();

  /* every math lecture already has its PDF in /pdf; map them all here, after every
     data file has loaded, so the lecture page downloads the file instead of printing */
  (function () {
    P.pdfmap = P.pdfmap || {};
    for (var i = 1; i <= 24; i++) { var n = ('0' + i).slice(-2); if (!P.pdfmap['l' + n]) P.pdfmap['l' + n] = 'math-' + n + '.pdf'; }
    ['m01', 'm02', 'm03', 'm04', 'm05', 'm06', 'o01', 'o02', 'o03'].forEach(function (id) {
      if (!P.pdfmap[id]) P.pdfmap[id] = 'math-' + id + '.pdf';
    });
  })();

  /* the course start the whole platform uses: never earlier than the term start,
     so a start saved before the term moved cannot drag week 1 into the past */
  function cstart(c) {
    var s = (S.course.start && S.course.start[c.id]) || c.start;
    if (P.TERM_START && s < P.TERM_START) s = P.TERM_START;
    return s;
  }
  function iso(d) { var p = function (n) { return ('0' + n).slice(-2); }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  function dayDiff(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000); }
  function weekNo(c) {
    var start = cstart(c), t = P.todayISO();
    var d = dayDiff(start, t);
    if (d < 0) return 1;
    return Math.min(c.weeks, Math.floor(d / 7) + 1);
  }
  /* a problem set scored on the old problems page (S.ps) must count here too */
  function legacyPS(sub, n) {
    var store = S.ps || {}, hit = null, key2 = String(sub).toLowerCase();
    Object.keys(store).forEach(function (k) {
      var r = store[k] || {}; if (!r.total) return;
      var kl = String(k).toLowerCase();
      /* only a key that names this subject counts: 'chem1' for chem, never another subject's set */
      if (kl.indexOf(key2) !== 0) return;
      var m = kl.match(/(\d+)$/); if (!m || Number(m[1]) !== n) return;
      hit = Math.round(100 * (r.score || 0) / r.total);
    });
    return hit;
  }
  function score(c, item) {
    var s = S.course.scores[c.id] || {};
    var v = s[item.id];
    if (v == null || v === '') {
      if (item.kind === 'ps') return legacyPS(c.sub, Number(String(item.id).replace('ps', '')));
      return null;
    }
    return Number(v);
  }
  function submission(c, it) {
    if (it.kind !== 'ps') return null;
    var sb = (S.course.subs && S.course.subs[c.sub]) || {};
    return sb[String(it.id.replace('ps', ''))] || null;
  }
  function weighted(c) {
    var A = P.ASSESS[c.sub]; if (!A) return null;
    var total = 0, got = 0, missing = [], awaiting = 0;
    A.items.forEach(function (it) {
      var v = score(c, it);
      if (v == null) {
        if (submission(c, it)) { awaiting++; total += it.weight; }
        else missing.push(it.id);
      } else {
        total += it.weight;
        got += (Math.max(0, Math.min(100, v)) / 100) * it.weight;
      }
    });
    return { pct: total ? Math.round((got / total) * 100) : 0, missing: missing, awaiting: awaiting };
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

    if (c.sources && c.sources.length) {
      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>مصادر المقرر</h2><div class="en">Course sources</div></div></div>';
      h += '<div class="small muted" style="margin-bottom:6px">الترتيب بالمصدر زي ما هو مطلوب: العمود الأساسي من السهل للصعب، وحلقة التفكير بالتوازي، وأوكسفورد برّه مسار الحل.</div>';
      c.sources.forEach(function (s2) {
        h += '<div class="q"><div class="qt">' + esc(s2.name.ar) + '</div>';
        h += '<div class="meta" style="margin:4px 0"><span class="tag">' + esc(s2.role.ar) + '</span></div>';
        h += '<div class="small">' + esc(s2.covers.ar) + '</div>';
        h += '<div class="small muted ltr" style="text-align:left">' + esc(s2.covers.en) + '</div>';
        h += '<div class="small"><a href="' + esc(s2.url) + '" target="_blank" rel="noopener">' + esc(s2.name.en) + '</a></div></div>';
      });
      h += '</section>';
    }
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
        var strand = '';
        if (w.units.some(function (u) { return u.indexOf('o') === 0; })) strand = 'أوكسفورد';
        else if (w.units.some(function (u) { return u.indexOf('m') === 0; })) strand = 'ستانفورد بالتوازي';
        else if (w.units.some(function (u) { return u.indexOf('l') === 0; })) strand = 'بروفيسور ديف';
        h += '<div class="meta">' + (strand ? '<span class="tag">' + strand + '</span>' : '') + w.units.map(function (u) { return '<a class="tag" href="#/lecture/' + esc(u) + '">' + esc(u) + '</a>'; }).join(' ') + '</div>';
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
      var wsum = {};
      A.items.forEach(function (it) { wsum[it.kind] = (wsum[it.kind] || 0) + it.weight; });
      var NAME = { ps: 'المسائل الأسبوعية', midterm: 'نصف الفصل', project: 'المشروع', final: 'النهائي' };
      var parts = ['ps', 'midterm', 'project', 'final'].filter(function (k) { return wsum[k]; }).map(function (k) { return NAME[k] + ' ' + wsum[k] + '٪'; });
      var psDue = (A.items.filter(function (it) { return it.kind === 'ps'; })[0] || {}).due || '';
      h += '<div class="small muted">الدرجة النهائية = ' + parts.join(' + ') + '. المسائل بتتسلّم: ' + esc(psDue) + '.</div>';
      h += '<div class="meta">' + A.items.map(function (it) { return '<span class="tag">' + esc(it.title.ar) + ' · ' + it.weight + '%</span>'; }).join(' ') + '</div>';
      h += '<div class="sechead" style="margin-top:10px"><span class="bar"></span><div><h2>معايير التصحيح</h2><div class="en">Rubric</div></div></div>';
      A.rubric.forEach(function (r) { h += '<div class="row small" style="justify-content:space-between"><span>' + esc(r.ar) + '</span><b>' + r.w + '%</b></div>'; });
      h += '</section>';

      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>السيمينار والمناقشة</h2><div class="en">Seminar, viva, calendar, report</div></div></div>';
      h += '<div class="btnrow"><a class="btn ghost" href="#/seminar/' + esc(c.sub) + '">السيمينار الأسبوعي</a>';
      h += '<a class="btn ghost" href="#/viva/' + esc(c.sub) + '">مناقشة المشروع (viva)</a></div>';
      h += '<div class="btnrow" style="margin-top:8px"><a class="btn ghost" href="#/week">لوحة الأسبوع</a><a class="btn ghost" href="#/ical">مواعيد التسليم + ملف iCal</a>';
      h += '<a class="btn ghost" href="#/report">التقرير الأسبوعي</a>';
      h += '<a class="btn ghost" href="#/gradebook">سجل الدرجات</a></div></section>';
    }
    return h;
  };


  /* ---------- course hub: the front door to syllabus, gradebook, week board ---------- */
  P.viewCourses = function () {
    var list = P.courseList ? P.courseList() : [];
    var h = '<div class="kicker">Courses</div><h1 class="title">المقررات<span class="ar">'+list.length+' مقررات، كل مقرر ٨ أسابيع</span></h1>';
    if (!list.length) return h + '<div class="card">لا يوجد مقرر بعد.</div>';
    h += '<p class="small muted">كل مقرر له خطة كاملة بمخرجات مرقّمة وجدول أسابيع وقراءات، ومسائل أسبوعية بمواعيد، وسجل درجات بيحسب التقدير.</p>';
    list.forEach(function (c) {
      var A = P.ASSESS[c.sub] || { items: [] };
      var psN = A.items.filter(function (it) { return it.kind === 'ps'; }).length;
      h += '<section class="card"><div class="row" style="justify-content:space-between;align-items:flex-start">' +
        '<div class="grow"><div class="kicker">' + esc(c.code) + '</div>' +
        '<h2 style="font-size:19px;margin:2px 0 4px">' + esc(c.title.ar) + '</h2>' +
        '<div class="small muted ltr" style="text-align:left">' + esc(c.title.en) + '</div></div>' +
        '<span class="pill">' + c.weeks + ' أسابيع</span></div>';
      h += '<div class="meta" style="margin-top:8px"><span class="tag">' + psN + ' مسألة أسبوعية</span>' +
        '<span class="tag">'+(A.items.some(function(it){return it.kind==='midterm';})?'ميدتيرم + مشروع + نهائي':'مسائل أسبوعية + مشروع')+'</span><span class="tag">' + esc(c.credits) + ' ساعات</span></div>';
      var hwc = hwFor(c), hsc = hwStatus(hwc);
      h += '<div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-top:10px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.04)">' +
        '<div style="flex:1;min-width:0"><b class="small">واجب الأسبوع ' + hwc.wn + '</b>' +
        '<div class="tiny muted">' + esc(hwWhen(hwc.due)) + ' · <span style="color:' + (hsc.tone === 'bad' ? 'var(--bad)' : (hsc.tone === 'soon' ? 'var(--gold)' : (hsc.tone === 'ok' ? 'var(--ok)' : 'inherit'))) + '">' + esc(hsc.txt) + '</span></div></div>' +
        '<a class="btn small" style="flex:none" href="' + hwLink(c, hwc) + '">' + (hwc.done ? 'راجع' : 'سلّم') + '</a></div>';
      if (c.sources && c.sources.length) {
        h += '<div class="tiny muted" style="margin-top:6px">المصادر: ' + c.sources.map(function (s2) { return esc(s2.name.ar); }).join(' · ') + '</div>';
      }
      h += '<div class="btnrow" style="margin-top:10px">' +
        '<a class="btn primary" href="#/syllabus/' + esc(c.sub) + '">الخطة الكاملة (Syllabus)</a>' +
        '<a class="btn ghost" href="#/gradebook">سجل الدرجات</a></div>';
      h += '<div class="btnrow" style="margin-top:8px">' +
        '<a class="btn ghost" href="#/week">لوحة الأسبوع</a>' +
        '<a class="btn ghost" href="#/ps/' + esc(c.sub) + '/1">المسألة الأولى</a>' +
        '<a class="btn ghost" href="#/ical">المواعيد + iCal</a></div></section>';
    });
    h += '<section class="card"><div class="small muted">التقدير: A من ٩٠، B من ٨٠، C من ٧٠، D من ٦٠. أوزان كل مقرر مكتوبة في صفحة خطته.</div></section>';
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
      h += '<div class="meta"><span class="tag">المجموع: ' + w.pct + '%</span><span class="tag">التقدير: ' + grade(w.pct) + '</span><span class="tag">ناقص: ' + w.missing.length + '</span>' + (w.awaiting ? '<span class="tag">بانتظار التصحيح: ' + w.awaiting + '</span>' : '') + '</div>';
      h += '<div class="btnrow" style="margin-top:6px"><button class="btn ghost small gmark" data-sub="' + esc(c.sub) + '">' + (S.course.markMode ? 'اقفل وضع التصحيح' : 'وضع التصحيح') + '</button></div>';
      h += '<div class="progbar"><i style="width:' + w.pct + '%"></i></div>';
      h += '<table style="width:100%;border-collapse:collapse;margin-top:8px">';
      h += '<tr class="small muted"><td>البند</td><td>الوزن</td><td>الموعد</td><td>الدرجة</td></tr>';
      A.items.forEach(function (it) {
        var v = score(c, it);
        var cell = it.kind === 'ps' ? '<a href="#/ps/' + esc(c.sub) + '/' + String(it.id.replace('ps', '')) + '">' + esc(it.title.ar) + '</a>' : esc(it.title.ar);
        var sub = submission(c, it);
        var state = v != null ? (v + '%') : (sub ? ('تم التسليم · ' + sub.words + ' كلمة') : '—');
        var input = S.course.markMode
          ? '<input class="gs" data-sub="' + esc(c.sub) + '" data-item="' + esc(it.id) + '" inputmode="numeric" value="' + (v == null ? '' : v) + '" placeholder="—" style="width:58px;background:rgba(255,255,255,.05);color:inherit;border:1px solid rgba(255,255,255,.14);border-radius:8px;padding:4px 6px;text-align:center">'
          : '<span class="tiny">' + state + '</span>';
        h += '<tr class="small" style="border-top:1px solid rgba(255,255,255,.06)"><td>' + cell + '</td><td>' + it.weight + '%</td><td>' + esc(it.due) + '</td><td>' + input + '</td></tr>';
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
      var hw = hwFor(c), hs = hwStatus(hw);
      h += '<div class="meta"><span class="tag">الأسبوع ' + wn + ' من ' + c.weeks + '</span>' + (wk ? '<span class="tag">' + esc(wk.theme.ar) + '</span>' : '') + '</div>';
      h += '<div class="row" style="justify-content:space-between;align-items:center;gap:8px;padding:6px 0"><div><b>واجب الأسبوع</b> <span class="small muted">' + esc(hwWhen(hw.due)) + '</span></div>' +
        '<span class="tag" style="color:' + (hs.tone === 'bad' ? 'var(--bad)' : (hs.tone === 'soon' ? 'var(--gold)' : 'inherit')) + '">' + esc(hs.txt) + '</span></div>';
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

  /* ---------- weekly homework ----------
     One assignment per course per week. Due on the day and time in P.DUE
     (data-course.js: Thursday 22:00, his plan's deadline). It stays visible
     when overdue and is marked late instead of disappearing. */
  function friDue(c, wn) {
    return P.dueDate(cstart(c), wn);
  }
  function hwFor(c) {
    var wn = weekNo(c), due = friDue(c, wn), A = P.ASSESS[c.sub];
    var item = A ? A.items.filter(function (it) { return it.week === wn; })[0] : null;
    var psn = item && item.kind === 'ps' ? String(item.id).replace('ps', '') : null;
    var sb = subs(c.sub), done = psn ? sb[psn] : null;
    var ms = due.getTime() - Date.now();
    return { wn: wn, due: due, item: item, psn: psn, done: done, ms: ms, late: !done && ms < 0 };
  }
  function hwWhen(d) {
    var days = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
    var mons = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    return days[d.getDay()] + ' ' + d.getDate() + ' ' + mons[d.getMonth()] + ' · ' + P.dueTimeAr();
  }
  function hwStatus(h) {
    if (h.done) return { txt: 'تم التسليم ✓', tone: 'ok' };
    if (h.late) return { txt: 'متأخر بـ ' + Math.max(1, Math.ceil(-h.ms / 86400000)) + ' يوم', tone: 'bad' };
    if (h.ms < 86400000) return { txt: 'آخر يوم · فاضل ' + Math.max(1, Math.floor(h.ms / 3600000)) + ' ساعة', tone: 'soon' };
    return { txt: 'فاضل ' + Math.max(1, Math.floor(h.ms / 86400000)) + ' يوم', tone: 'open' };
  }
  function hwLink(c, h) {
    if (h.psn) return '#/ps/' + encodeURIComponent(c.sub) + '/' + h.psn;
    return '#/week';
  }
  P.homework = function () {
    return (P.courseList ? P.courseList() : []).map(function (c) { var h = hwFor(c); h.course = c; return h; });
  };

  /* ---------- home card ---------- */
  function homeCard() {
    if (P.hourHome) return;
    var app = document.getElementById('app'); if (!app) return;
    if (document.getElementById('courseCard')) return;
    var list = P.courseList ? P.courseList() : []; if (!list.length) return;
    var box = document.createElement('section');
    box.className = 'card'; box.id = 'courseCard';
    var inner = '<div class="kicker">الفصل الأول · مقررين بالتوازي</div><div class="small muted" style="margin-bottom:6px">٨ أسابيع لكل مقرر، وواجب أسبوعي مستحق ' + P.dueLabel() + '.</div>';
    P.homework().forEach(function (h) {
      var st = hwStatus(h);
      var col = st.tone === 'bad' ? 'var(--bad)' : (st.tone === 'soon' ? 'var(--gold)' : (st.tone === 'ok' ? 'var(--ok)' : 'inherit'));
      inner += '<div class="row" style="justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-top:1px solid rgba(255,255,255,.06)">' +
        '<div style="flex:1;min-width:0"><div class="small"><b>واجب الأسبوع ' + h.wn + '</b> · ' + esc(h.course.title.ar) + '</div>' +
        '<div class="tiny" style="color:' + col + '">' + esc(hwWhen(h.due)) + ' · ' + esc(st.txt) + '</div></div>' +
        '<a class="btn ghost small" style="flex:none" href="' + hwLink(h.course, h) + '">' + (h.done ? 'راجع' : 'سلّم') + '</a></div>';
    });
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
  function resolvePS(sub, n) {
    var list = (P.PS && P.PS[sub]) || [];
    if (!list.length) return null;
    var want = String(n == null ? '' : n);
    for (var i = 0; i < list.length; i++) if (String(list[i].n) === want) return list[i];
    return list[0];
  }
  function psOf(sub, n) {
    var list = (P.PS && P.PS[sub]) || [];
    for (var i = 0; i < list.length; i++) if (String(list[i].n) === String(n)) return list[i];
    return null;
  }
  function answers(sub) { if (!S.course.answers) S.course.answers = {}; if (!S.course.answers[sub]) S.course.answers[sub] = {}; return S.course.answers[sub]; }
  function subs(sub) { if (!S.course.subs) S.course.subs = {}; if (!S.course.subs[sub]) S.course.subs[sub] = {}; return S.course.subs[sub]; }

  P.viewPS = function (sub, n) {
    var c = P.courseOf(sub) || P.courseOf('ielts'); if (!c) return '<div class="card">لا يوجد مقرر.</div>';
    var ps = resolvePS(c.sub, n); if (!ps) return '<div class="card">مفيش المسألة دي.</div>';
    var A = P.ASSESS[c.sub], a = answers(c.sub), sb = subs(c.sub);
    var key = String(ps.n), done = sb[key];
    var h = '<a class="backlink" href="#/syllabus/' + esc(c.sub) + '">→ خطة المقرر</a>';
    h += '<section class="card hero"><div class="kicker">' + esc(c.code) + ' · Problem set ' + ps.n + '</div>';
    h += '<h1 class="title" style="font-size:19px">مسألة ' + ps.n + '<span class="ar">' + (done ? 'تم التسليم ' + esc(done.at) : 'لسه متسلّمتش') + '</span></h1>';
    var hwps = hwFor(c), hps = hwStatus(hwps);
    h += '<div class="meta"><span class="tag">الموعد: ' + esc(hwWhen(hwps.due)) + '</span><span class="tag">' + esc(hps.txt) + '</span><span class="tag">' + ps.minutes + ' دقيقة</span><span class="tag">الوزن: ٢٫٥٪</span></div></section>';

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
    h += '<div class="tiny muted" style="margin-top:6px">الحد الأدنى ' + minWords(ps) + ' كلمة قبل التسليم.</div>';
    h += '<div class="tiny muted" style="margin-top:6px">الكتابة بتتحفظ تلقائيًا مع كل حفظ. التسليم بيسجل التاريخ والساعة.</div></section>';
    return h;
  };

  function minWords(ps) { return ps && ps.minWords ? ps.minWords : 150; }

  P.bindPS = function (sub, n) {
    var ta = document.getElementById('psAnswer'); if (!ta) return;
    var c = P.courseOf(sub) || P.courseOf('ielts');
    var ps = resolvePS(c.sub, n); if (!ps) return;
    var key = String(ps.n), a = answers(c.sub), sb = subs(c.sub);
    function save() { a[key] = ta.value; P.save(); if (P.toast) P.toast('اتحفظ'); }
    var sv = document.getElementById('psSave'); if (sv) sv.addEventListener('click', save);
    var su = document.getElementById('psSubmit');
    if (su) su.addEventListener('click', function () {
      a[key] = ta.value;
      var words = (ta.value.trim().split(/\s+/).filter(Boolean)).length;
      var need = minWords(ps);
      if (words < need) {
        if (P.toast) P.toast('محتاج ' + need + ' كلمة على الأقل — إنت كتبت ' + words);
        return;
      }
      sb[key] = { at: P.fmtDate ? P.fmtDate(P.todayISO()) : P.todayISO(), words: words, iso: P.todayISO() };
      P.save();
      if (P.toast) P.toast('اتسلّمت · ' + words + ' كلمة');
      P.route();
    });
  };

  /* ---------- weekly report (10 lines, Arabic) ---------- */
  P.viewReport = function () {
    var list = P.courseList ? P.courseList() : [];
    var today = P.todayISO ? P.todayISO() : '';
    var streak = (S.streak && S.streak.n) || 0;
    var mastered = 0, units = (P.plan && P.plan.units) || [];
    units.forEach(function (u) { var st = P.effMastered ? P.effMastered(u.id) : ((S.unit && S.unit[u.id] || {}).st); if (st === 'mastered') mastered++; });
    var L = [];
    /* 1 · the week */
    var wn = list.length ? weekNo(list[0]) : 1;
    L.push('تقرير الأسبوع — ' + (P.fmtDate ? P.fmtDate(today) : today) + ' · الأسبوع ' + wn + ' من ' + (list.length ? list[0].weeks : 8) + '.');
    /* 2 · streak and mastery */
    L.push('السلسلة: ' + streak + ' يوم · الوحدات المتقنة: ' + mastered + ' من ' + (P.unitTotal ? P.unitTotal() : units.length) + '.');
    /* 3 · submissions across every course */
    var totalPs = 0, donePs = 0, late = 0, soon = null;
    list.forEach(function (c) {
      var A = P.ASSESS[c.sub], sb = subs(c.sub); if (!A) return;
      A.items.forEach(function (it) {
        if (it.kind !== 'ps') return;
        totalPs++;
        if (sb[String(it.id.replace('ps', ''))]) donePs++;
      });
    });
    L.push('المسائل المسلّمة: ' + donePs + ' من ' + totalPs + ' في كل المقررات.');
    /* 4 · weighted total per course */
    var per = list.map(function (c) { var w = weighted(c); return c.code + ' ' + (w ? w.pct + '% (' + grade(w.pct) + ')' : '—'); });
    L.push('المجموع المرجّح: ' + per.join(' · ') + '.');
    /* 5 · strongest and weakest */
    var best = null, worst = null;
    list.forEach(function (c) { var w = weighted(c); if (!w) return; if (!best || w.pct > best.pct) best = { c: c, pct: w.pct }; if (!worst || w.pct < worst.pct) worst = { c: c, pct: w.pct }; });
    if (!best) L.push('مفيش درجات مسجلة لسه.');
    else if (best.pct === worst.pct) L.push('كل المقررات على نفس النسبة (' + best.pct + '%) — أول مسألة تتسجّل هي اللي هتفرّق.');
    else L.push('الأقوى: ' + best.c.code + ' ' + best.pct + '% · الأضعف: ' + worst.c.code + ' ' + worst.pct + '%.');
    /* 6 · the nearest deadline */
    var dl = deadlines().filter(function (x) { return x.date >= new Date(today + 'T00:00:00'); })[0];
    L.push(dl ? ('أقرب موعد: ' + dl.course.code + ' — ' + dl.item.title.ar + ' — ' + dl.item.due + '.') : 'مفيش مواعيد قادمة.');
    /* 7 · overdue work */
    var past = deadlines().filter(function (x) { return x.date < new Date(today + 'T00:00:00'); });
    past.forEach(function (x) {
      var sb = subs(x.course.sub);
      if (x.item.kind === 'ps' && !sb[String(x.item.id.replace('ps', ''))]) late++;
    });
    L.push('متأخرات: ' + late + ' مسألة عدّى موعدها ولسه متسلّمتش.');
    /* 8 · this week in the plan */
    var todays = (P.__plan && P.__plan.state) ? (P.__plan.state().todays || []).length : 0;
    L.push('خطة اليوم: ' + todays + ' وحدات مستحقة، والوقت المقدّر ' + (P.__plan && P.__plan.state ? P.__plan.state().quota * 20 : 0) + ' دقيقة تقريبًا.');
    /* 9 · next week per course */
    var nxt = list.map(function (c) {
      var w2 = Math.min(c.weeks, weekNo(c) + 1);
      var wk = (c.weeksPlan || []).filter(function (x) { return x.w === w2; })[0];
      return wk ? (c.code.split(' · ')[0] + ': ' + wk.theme.ar) : null;
    }).filter(Boolean);
    L.push('الأسبوع الجاي: ' + (nxt.length ? nxt.join(' · ') : 'مراجعة عامة') + '.');
    /* 10 · one recommendation */
    L.push(worst ? ('التوصية: ابدأ الأسبوع بمسألة ' + worst.c.code.split(' · ')[0] + ' قبل ' + P.dueLabel() + '، وسجّل درجتها من سجل الدرجات.') : 'التوصية: ابدأ أول مسألة في أقرب مقرر قبل ' + P.dueLabel() + '.');
    var ten = L.slice(0, 10);
    var h = '<div class="kicker">Weekly report</div><h1 class="title">التقرير الأسبوعي<span class="ar">عشرة سطور بالعربي، من نفس بيانات الدرجات والخطة</span></h1>';
    h += '<section class="card"><ol class="replines">' + ten.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ol></section>';
    h += '<section class="card"><div class="btnrow"><button class="btn ghost" id="copyReport">انسخ التقرير</button><a class="btn ghost" href="#/gradebook">سجل الدرجات</a><a class="btn ghost" href="#/week">لوحة الأسبوع</a></div></section>';
    return h;
  };
  P.reportText = function () {
    var tmp = document.createElement('div'); tmp.innerHTML = P.viewReport();
    return Array.prototype.map.call(tmp.querySelectorAll('ol.replines li'), function (li, i) { return (i + 1) + '. ' + li.textContent; }).join('\n');
  };

  P.bindReport = function () {
    var b = document.getElementById('copyReport'); if (!b) return;
    b.addEventListener('click', function () {
      var txt = P.reportText ? P.reportText() : document.querySelector('.card').innerText;
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { if (P.toast) P.toast('اتنسخ'); });
      else if (P.toast) P.toast('مش متاح النسخ هنا');
    });
  };

  P.bindGradebook = function () {
    Array.prototype.forEach.call(document.querySelectorAll('button.gmark'), function (b) {
      b.addEventListener('click', function () {
        S.course.markMode = !S.course.markMode; P.save(); P.route();
      });
    });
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

  /* ---------- seminar ---------- */
  function courseWeek(c) { var w = weekNo(c); var wk = (c.weeksPlan || []).filter(function (x) { return x.w === w; })[0]; return { w: w, wk: wk }; }
  function seminarState() { if (!S.course.seminar) S.course.seminar = {}; return S.course.seminar; }

  P.viewSeminar = function (sub) {
    var c = P.courseOf(sub) || P.courseOf('ielts'); if (!c) return '<div class="card">لا يوجد مقرر.</div>';
    var cw = courseWeek(c), st = seminarState(), key = c.sub + ':' + cw.w;
    var prompts = [
      { ar: 'اعرض الفكرة الأساسية للأسبوع في ٣ دقايق، بمثال من فصلك.', en: 'Present this week’s central idea in three minutes, with an example from your class.' },
      { ar: 'إيه الدليل اللي عندك إن الطلبة فهموا؟ اذكر رقم أو ملاحظة.', en: 'What evidence do you have that pupils understood? Give a number or an observation.' },
      { ar: 'إيه اللي كان هتعمله بشكل مختلف لو درّست الأسبوع ده تاني؟', en: 'What would you do differently if you taught this week again?' }
    ];
    var h = '<a class="backlink" href="#/syllabus/' + esc(c.sub) + '">→ خطة المقرر</a>';
    h += '<section class="card hero"><div class="kicker">' + 'سيمينار · الأسبوع ' + cw.w + '</div>';
    h += '<h1 class="title" style="font-size:19px">' + esc(cw.wk ? cw.wk.theme.ar : c.title.ar) + '<span class="ar">' + esc(cw.wk ? cw.wk.theme.en : c.title.en) + '</span></h1>';
    h += '<div class="meta"><span class="tag">٢٠ دقيقة</span><span class="tag">٣ أسئلة مناقشة</span><span class="tag">' + (st[key] ? 'اتعمل ' + esc(st[key].at) : 'لسه') + '</span></div></section>';
    prompts.forEach(function (p, i) {
      h += '<section class="card"><div class="kicker">سؤال ' + (i + 1) + '</div><div class="small">' + esc(p.ar) + '</div><div class="tiny muted ltr" style="text-align:left">' + esc(p.en) + '</div></section>';
    });
    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>مؤقت السيمينار</h2><div class="en">20 minutes</div></div></div>';
    h += '<div class="timer" id="semClock" style="font-size:28px">20:00</div><div class="btnrow" style="margin-top:8px"><button class="btn primary" id="semStart">ابدأ</button><button class="btn ghost" id="semReset">إعادة</button></div></section>';
    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>ملاحظاتك</h2><div class="en">Saved with the week</div></div></div>';
    h += '<textarea id="semNotes" style="width:100%;min-height:140px;background:rgba(255,255,255,.04);color:inherit;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:10px;font-size:14px" placeholder="اكتب خلاصة المناقشة والقرارات…">' + esc(st[key] ? st[key].notes : '') + '</textarea>';
    h += '<div class="btnrow" style="margin-top:8px"><button class="btn primary" id="semSave">احفظ السيمينار</button><a class="btn ghost" href="#/viva/' + esc(c.sub) + '">الـviva</a></div></section>';
    return h;
  };
  P.bindSeminar = function (sub) {
    var c = P.courseOf(sub) || P.courseOf('ielts'); var cw = courseWeek(c), key = c.sub + ':' + cw.w;
    var clock = document.getElementById('semClock'), left = 1200, tick = null;
    function paint() { if (clock) clock.textContent = ('0' + Math.floor(left / 60)).slice(-2) + ':' + ('0' + (left % 60)).slice(-2); }
    var st = document.getElementById('semStart');
    if (st) st.addEventListener('click', function () { if (tick) return; tick = setInterval(function () { left--; paint(); if (left <= 0) { clearInterval(tick); tick = null; if (P.toast) P.toast('خلص وقت السيمينار'); } }, 1000); });
    var rs = document.getElementById('semReset');
    if (rs) rs.addEventListener('click', function () { clearInterval(tick); tick = null; left = 1200; paint(); });
    var sv = document.getElementById('semSave');
    if (sv) sv.addEventListener('click', function () {
      var t = document.getElementById('semNotes');
      seminarState()[key] = { notes: t ? t.value : '', at: P.fmtDate(P.todayISO()) };
      P.save(); if (P.toast) P.toast('اتحفظ السيمينار');
      P.route();
    });
  };

  /* ---------- viva ---------- */
  function vivaState() { if (!S.course.viva) S.course.viva = {}; return S.course.viva; }
  P.viewViva = function (sub) {
    var c = P.courseOf(sub) || P.courseOf('ielts'); if (!c) return '<div class="card">لا يوجد مقرر.</div>';
    var bank = (P.IV && P.IV.bank) ? P.IV.bank : [];
    var pool = bank.filter(function (q) { return q.cat === 'science' || q.cat === 'assess' || q.cat === 'phil'; });
    var v = vivaState()[c.sub] || {};
    var h = '<a class="backlink" href="#/syllabus/' + esc(c.sub) + '">→ خطة المقرر</a>';
    h += '<section class="card hero"><div class="kicker">' + 'Viva · مناقشة شفهية' + '</div>';
    h += '<h1 class="title" style="font-size:19px">' + esc(c.title.ar) + '<span class="ar">' + '٥ أسئلة · دقيقتين لكل سؤال' + '</span></h1>';
    h += '<div class="meta"><span class="tag">' + (v.at ? 'آخر مناقشة ' + esc(v.at) : 'لسه متعملتش') + '</span></div>';
    h += '<div class="btnrow" style="margin-top:8px"><button class="btn primary" id="vivaStart">ابدأ المناقشة</button></div></section>';
    h += '<div id="vivaBox"></div>';
    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>تقييمك</h2><div class="en">Same five criteria as the interview</div></div></div>';
    ['الوضوح', 'الدليل', 'الصلة بالسؤال', 'اللغة', 'الطول'].forEach(function (x, i) {
      h += '<label class="row small" style="gap:8px;padding:4px 0"><input type="checkbox" class="vself" data-i="' + i + '"><span>' + esc(x) + '</span></label>';
    });
    h += '<div class="btnrow" style="margin-top:8px"><button class="btn primary" id="vivaSave">احفظ</button></div><div id="vivaOut" class="small" style="margin-top:6px"></div></section>';
    return h;
  };
  P.bindViva = function (sub) {
    var c = P.courseOf(sub) || P.courseOf('ielts');
    var bank = (P.IV && P.IV.bank) ? P.IV.bank : [];
    var pool = bank.filter(function (q) { return q.cat === 'science' || q.cat === 'assess' || q.cat === 'phil'; });
    var b = document.getElementById('vivaStart'); if (!b) return;
    b.addEventListener('click', function () {
      var pick = [];
      for (var i = 0; i < 5 && pool.length; i++) pick.push(pool[Math.floor(Math.random() * pool.length)]);
      var box = document.getElementById('vivaBox');
      box.innerHTML = '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>الأسئلة</h2><div class="en">Answer out loud, two minutes each</div></div></div>' +
        pick.map(function (q, i) { return '<div style="border-top:1px solid rgba(255,255,255,.08);padding:8px 0"><div class="small ltr" style="text-align:left">' + (i + 1) + '. ' + esc(q.q) + '</div><div class="tiny muted">' + esc(q.tip) + '</div></div>'; }).join('') + '</section>';
    });
    var sv = document.getElementById('vivaSave');
    if (sv) sv.addEventListener('click', function () {
      var n = 0; Array.prototype.forEach.call(document.querySelectorAll('input.vself'), function (x) { if (x.checked) n++; });
      var pct = Math.round(n / 5 * 100);
      vivaState()[c.sub] = { at: P.fmtDate(P.todayISO()), pct: pct };
      P.save();
      document.getElementById('vivaOut').innerHTML = 'التقييم: <b>' + pct + '%</b> · ' + (pct >= 80 ? 'جاهز للمناقشة' : pct >= 60 ? 'قريب' : 'محتاج جولة تانية');
      if (P.toast) P.toast('اتحفظ');
    });
  };

  /* ---------- iCal ---------- */
  function pad2(n) { return ('0' + n).slice(-2); }
  function icsStamp(d) { return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + 'T' + pad2(d.getHours()) + pad2(d.getMinutes()) + '00'; }
  function icsDue(d) { return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + 'T' + pad2(P.DUE.h) + pad2(P.DUE.m) + '00'; }
  function localISO(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function deadlines() {
    var out = [];
    (P.courseList ? P.courseList() : []).forEach(function (c) {
      var A = P.ASSESS[c.sub]; if (!A) return;
      var start = new Date(cstart(c) + 'T00:00:00');
      A.items.forEach(function (it) {
        /* the deadline day/time comes from P.DUE, one source for every item */
        out.push({ course: c, item: it, date: P.dueDate(cstart(c), it.week) });
      });
    });
    out.sort(function (a, b) { return a.date - b.date; });
    return out;
  }
  P.viewICal = function () {
    var list = deadlines();
    var h = '<div class="kicker">Calendar</div><h1 class="title">مواعيد التسليم<span class="ar">iCal export</span></h1>';
    /* week view: the seven days around today, with what is due on each */
    var base = new Date((P.todayISO ? P.todayISO() : '') + 'T00:00:00');
    /* anchor on the course week (term start + (n-1) weeks), so the seven days shown
       always contain today and this week's Thursday deadline */
    var c0 = (P.courseList ? P.courseList() : [])[0];
    var sunday;
    if (c0) {
      sunday = new Date(cstart(c0) + 'T00:00:00');
      sunday.setDate(sunday.getDate() + (weekNo(c0) - 1) * 7);
    } else {
      var wd = base.getDay();             /* 0 = Sunday */
      sunday = new Date(base.getTime()); sunday.setDate(base.getDate() - wd);
    }
    var DAYN = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>أسبوع التسليم</h2><div class="en">this week</div></div></div><div class="wkgrid">';
    for (var i = 0; i < 7; i++) {
      var d = new Date(sunday.getTime()); d.setDate(sunday.getDate() + i);
      var iso = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      var items = list.filter(function (x) { return localISO(x.date) === iso; });
      var isToday = iso === (P.todayISO ? P.todayISO() : '');
      h += '<div class="wkday' + (isToday ? ' today' : '') + '"><b>' + DAYN[d.getDay()] + '</b><span class="tiny muted">' + (d.getDate()) + '/' + (d.getMonth() + 1) + '</span>';
      if (!items.length) h += '<span class="tiny muted">—</span>';
      items.forEach(function (x) { h += '<span class="wkitem">' + esc(x.course.code.split(' · ')[0]) + ' · ' + esc(x.item.title.ar) + '</span>'; });
      h += '</div>';
    }
    h += '</div></section>';
    h += '<section class="card"><div class="btnrow"><button class="btn primary" id="icsDownload">نزّل ملف iCal</button></div><div class="tiny muted" style="margin-top:6px">كل المواعيد بتفتح في تقويم جوجل أو آبل بعد التنزيل. ' + P.dueLabel() + ' لكل مسألة.</div></section>';
    h += '<section class="card">';
    list.forEach(function (x) {
      h += '<div class="row small" style="justify-content:space-between;padding:5px 0;border-top:1px solid rgba(255,255,255,.06)"><span>' + esc(x.course.code) + ' · ' + esc(x.item.title.ar) + '</span><b class="ltr">' + x.date.getDate() + '/' + (x.date.getMonth() + 1) + '</b></div>';
    });
    h += '</section>';
    return h;
  };
  P.icsText = function () {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Phoenix Academy//Courses//AR', 'CALSCALE:GREGORIAN'];
    deadlines().forEach(function (x) {
      var uid = 'phoenix-' + x.course.sub + '-' + x.item.id + '@phoenix';
      lines.push('BEGIN:VEVENT', 'UID:' + uid, 'DTSTAMP:' + icsStamp(new Date()), 'DTSTART:' + icsDue(x.date));
      lines.push('SUMMARY:' + x.course.code + ' — ' + x.item.title.en);
      lines.push('DESCRIPTION:Weight ' + x.item.weight + '% · ' + x.item.due);
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  };
  P.bindICal = function () {
    var b = document.getElementById('icsDownload'); if (!b) return;
    b.addEventListener('click', function () {
      var text = P.icsText();
      var blob = new Blob([text], { type: 'text/calendar;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'phoenix-deadlines.ics';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      if (P.toast) P.toast('اتنزّل الملف');
    });
  };

  var _after = P.afterRender;
  P.afterRender = function (parts) {
    if (_after) { try { _after(parts); } catch (e) {} }
    var r = (parts && parts[0]) || '';
    if (r === 'ps') P.bindPS(parts[1], parts[2]);
    else if (r === 'gradebook') P.bindGradebook();
    else if (r === 'report') P.bindReport();
    else if (r === 'seminar') P.bindSeminar(parts[1]);
    else if (r === 'viva') P.bindViva(parts[1]);
    else if (r === 'ical') P.bindICal();
  };

  function maybe() {
    var h = location.hash || '#/';
    if (h === '#/' || h === '' || h === '#') setTimeout(homeCard, 200);
  }
  window.addEventListener('hashchange', maybe);
  document.addEventListener('DOMContentLoaded', maybe);
  maybe();
})();
