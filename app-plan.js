/* Phoenix Academy — daily plan: every unit in one queue, paced to a target end date.
   Loads after app-hour.js and wraps the home page so the plan card sits at the very top. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;
  var S = P.S;

  var DAY = 86400000;

  function arNum(n) {
    var d = '٠١٢٣٤٥٦٧٨٩';
    return String(n).replace(/[0-9]/g, function (x) { return d[+x]; });
  }
  function iso(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }
  function todayISO() { return (P.todayISO ? P.todayISO() : iso(new Date())); }
  function parseISO(s) { var p = String(s || '').split('-'); return new Date(+p[0], (+p[1]) - 1, +p[2]); }
  function daysBetween(aISO, bISO) { return Math.round((parseISO(bISO) - parseISO(aISO)) / DAY); }
  function fmtDate(s) {
    if (P.fmtDate) return P.fmtDate(s);
    var d = parseISO(s);
    return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  }

  function plan() {
    if (!S.plan) S.plan = {};
    if (!S.plan.startISO) S.plan.startISO = todayISO();
    if (!S.plan.endISO) {
      var d = parseISO(todayISO()); d.setDate(d.getDate() + 57);
      S.plan.endISO = iso(d);
      P.save();
    }
    return S.plan;
  }

  function units() { return (P.plan && P.plan.units) || []; }
  function isDone(id) { return !!(S.done && S.done[id]); }
  function titleOf(u) {
    var L = P.lectures && P.lectures[u.id];
    if (L && L.t) return L.t;
    return u.t || { ar: u.id, en: u.id };
  }
  function subName(sub) {
    var list = P.subjects || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === sub) return list[i].name;
    return { ar: sub, en: sub };
  }

  /* one queue, round-robin across subjects so a day is varied but nothing is skipped */
  function queue() {
    var by = {}, subs = [], all = units();
    all.forEach(function (u) {
      if (!by[u.sub]) { by[u.sub] = []; subs.push(u.sub); }
      by[u.sub].push(u);
    });
    var out = [], more = true, i = 0;
    while (more) {
      more = false;
      for (i = 0; i < subs.length; i++) {
        var arr = by[subs[i]];
        if (arr.length) { out.push(arr.shift()); more = true; }
      }
    }
    return out;
  }

  function state() {
    var p = plan(), all = units(), done = all.filter(function (u) { return isDone(u.id); }).length;
    var total = all.length || 1;
    var today = todayISO();
    var totalDays = Math.max(1, daysBetween(p.startISO, p.endISO) + 1);
    var elapsed = Math.min(totalDays, Math.max(0, daysBetween(p.startISO, today) + 1));
    var leftDays = Math.max(1, daysBetween(today, p.endISO) + 1);
    var remaining = Math.max(0, total - done);
    var quota = Math.ceil(remaining / leftDays);
    var completedDays = Math.max(0, elapsed - 1);
    var expected = Math.min(total, Math.ceil(total * completedDays / totalDays));
    var behind = Math.max(0, expected - done);
    var ahead = Math.max(0, done - expected);
    var perDay = elapsed > 0 ? done / elapsed : 0;
    var projDays = perDay > 0 ? Math.ceil(remaining / perDay) : null;
    var projISO = projDays == null ? null : iso(new Date(parseISO(today).getTime() + projDays * DAY));
    var todays = queue().filter(function (u) { return !isDone(u.id); }).slice(0, Math.min(remaining, quota + behind));
    return {
      p: p, total: all.length, done: done, remaining: remaining, leftDays: leftDays,
      quota: quota, behind: behind, ahead: ahead, expected: expected,
      projISO: projISO, todays: todays, perDay: perDay, today: today
    };
  }

  function markDone(id) {
    if (!S.done) S.done = {};
    if (S.done[id]) delete S.done[id]; else S.done[id] = new Date().toISOString();
    if (P.touchStreak && S.done[id]) P.touchStreak();
    P.save();
    if (P.route) P.route();
  }

  function card() {
    var st = state(), p = st.p;
    var pct = st.total ? Math.round(st.done / st.total * 100) : 0;
    var h = '<section class="card hero" id="planCard"><div class="kicker">' + 'خطة اليوم' + ' · ' + esc(fmtDate(st.today)) + '</div>';
    h += '<h1 class="title" style="font-size:20px">' + arNum(st.todays.length) + ' وحدة النهاردة<span class="ar">' + 'من ' + arNum(st.total) + ' · خلّصت ' + arNum(st.done) + ' (' + arNum(pct) + '%)' + '</span></h1>';
    h += '<div class="progbar" style="margin-top:8px"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="meta" style="margin-top:8px"><span class="tag">' + 'فاضل ' + arNum(st.leftDays) + ' يوم' + '</span>';
    if (st.behind > 0) h += '<span class="tag">' + 'متأخر ' + arNum(st.behind) + ' وحدة' + '</span>';
    else if (st.ahead > 0) h += '<span class="tag">' + 'متقدم ' + arNum(st.ahead) + ' وحدة' + '</span>';
    else h += '<span class="tag">' + 'ماشي على الخطة' + '</span>';
    var paceTag = 'لسه مفيش سرعة';
    if (st.projISO) {
      var gap = daysBetween(st.projISO, p.endISO);
      if (gap >= 0) paceTag = 'بالسرعة دي تخلص قبل نهاية الخطة بـ' + arNum(gap) + ' يوم';
      else paceTag = 'بالسرعة دي هتتأخر عن نهاية الخطة ' + arNum(-gap) + ' يوم';
    }
    h += '<span class="tag">' + paceTag + '</span></div>';
    if (st.behind > 0) {
      h += '<div class="small" style="margin-top:8px;color:var(--gold)">' + 'عشان تلحق: النهاردة محتاج ' + arNum(st.quota + st.behind) + ' وحدة (الحصة ' + arNum(st.quota) + ' + ' + arNum(st.behind) + ' تعويض)' + '</div>';
    }
    h += '<div class="tiny muted" style="margin-top:6px">' + 'الخطة بتقسم ' + arNum(st.total) + ' وحدة على ' + arNum(st.leftDays) + ' يوم متبقي، آخرها ' + esc(fmtDate(p.endISO)) + '.' + '</div>';

    /* per-subject progress, same 356-unit denominator */
    var bySub = {};
    units().forEach(function (u) {
      if (!bySub[u.sub]) bySub[u.sub] = { n: 0, d: 0 };
      bySub[u.sub].n++;
      if (isDone(u.id)) bySub[u.sub].d++;
    });
    h += '<div class="meta" style="margin-top:8px;flex-wrap:wrap">';
    Object.keys(bySub).forEach(function (k) {
      h += '<span class="tag">' + esc(subName(k).ar) + ' <span class="ratio">' + arNum(bySub[k].d) + '/' + arNum(bySub[k].n) + '</span></span>';
    });
    h += '</div>';

    if (st.todays.length) {
      h += '<div style="margin-top:10px">';
      st.todays.forEach(function (u) {
        var t = titleOf(u), sn = subName(u.sub);
        h += '<div class="row" style="justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid rgba(255,255,255,.07)">' +
          '<div class="grow" style="min-width:0"><div class="tiny muted">' + esc(sn.ar) + '</div>' +
          '<a class="small" href="#/lecture/' + esc(u.id) + '" style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(t.ar) + '</a></div>' +
          '<button class="btn ghost small planDone" data-id="' + esc(u.id) + '" style="width:auto;margin:0;flex:0 0 auto">' + 'خلّصتها' + '</button></div>';
      });
      h += '</div>';
    } else {
      h += '<div class="small ok" style="margin-top:10px">' + 'خلصت كل حاجة النهاردة ✓' + '</div>';
    }

    h += '<div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap;align-items:center">' +
      '<label class="tiny muted" for="planEnd">' + 'تاريخ النهاية' + '</label>' +
      '<input id="planEnd" type="date" value="' + esc(p.endISO) + '" style="background:rgba(255,255,255,.05);color:inherit;border:1px solid rgba(255,255,255,.15);border-radius:8px;padding:5px 8px">' +
      '<button class="btn ghost small" id="planExport" style="width:auto;margin:0">' + 'صدّر التقدم' + '</button>' +
      '<label class="btn ghost small" for="planImport" style="width:auto;margin:0;cursor:pointer">' + 'استورد' + '</label>' +
      '<input id="planImport" type="file" accept="application/json" style="display:none">' +
      '</div>';
    h += '</section>';
    return h;
  }

  function bind() {
    Array.prototype.forEach.call(document.querySelectorAll('button.planDone'), function (b) {
      b.addEventListener('click', function () { markDone(b.getAttribute('data-id')); });
    });
    var end = document.getElementById('planEnd');
    if (end) end.addEventListener('change', function () {
      var v = end.value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return;
      plan().endISO = v; P.save();
      if (P.toast) P.toast('اتحسبت الخطة من جديد');
      P.route();
    });
    var ex = document.getElementById('planExport');
    if (ex) ex.addEventListener('click', function () {
      var data = JSON.stringify(S, null, 1);
      var a = document.createElement('a');
      a.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(data);
      a.download = 'phoenix-progress-' + todayISO() + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      if (P.toast) P.toast('اتصدّر');
    });
    var im = document.getElementById('planImport');
    if (im) im.addEventListener('change', function () {
      var f = im.files && im.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var obj = JSON.parse(String(r.result));
          if (!obj || typeof obj !== 'object') throw new Error('bad file');
          Object.keys(obj).forEach(function (k) { S[k] = obj[k]; });
          P.save();
          if (P.toast) P.toast('اتستورد التقدم');
          P.route();
        } catch (e) { if (P.toast) P.toast('الملف مش صالح'); }
      };
      r.readAsText(f);
    });
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  /* ---------- مهمة اليوم: what is required today, in order, per subject ---------- */
  function nextPS(sub) {
    var A = P.ASSESS && P.ASSESS[sub]; if (!A) return null;
    var items = A.items.filter(function (it) { return it.kind === 'ps'; });
    var subs = (S.course && S.course.subs && S.course.subs[sub]) || {};
    var scores = (S.course && S.course.scores && S.course.scores[sub]) || {};
    for (var i = 0; i < items.length; i++) {
      var n = Number(String(items[i].id).replace('ps', ''));
      if (!subs[String(n)] && scores[items[i].id] == null) return { n: n, item: items[i] };
    }
    return null;
  }
  function psDone(sub, n) {
    var subs = (S.course && S.course.subs && S.course.subs[sub]) || {};
    var scores = (S.course && S.course.scores && S.course.scores[sub]) || {};
    return !!(subs[String(n)] || scores['ps' + n] != null);
  }
  function missionPanel() {
    var st = state();
    var todays = st.todays || [];
    var bySub = {}, order = [];
    todays.forEach(function (u) { if (!bySub[u.sub]) { bySub[u.sub] = []; order.push(u.sub); } bySub[u.sub].push(u); });
    var steps = [], totalMins = 0, doneMins = 0, doneSteps = 0;
    order.forEach(function (sub) {
      bySub[sub].forEach(function (u) {
        var L = (P.lectures && P.lectures[u.id]) || {};
        var outcome = (L.s && L.s[0] && L.s[0].h) || (u.t && u.t.en) || '';
        var lectMins = L.mins || u.mins || 12;
        var isDone = !!(S.done && S.done[u.id]);
        steps.push({ sub: sub, kind: 'lecture', label: 'محاضرة', item: (u.t && u.t.en) || u.id, out: outcome, mins: lectMins, done: isDone, href: '#/lecture/' + u.id });
        steps.push({ sub: sub, kind: 'summary', label: 'الملخص', item: (u.t && u.t.ar) || '', out: 'المصطلحات والمعادلات الأساسية في صفحة المحاضرة', mins: 5, done: isDone, href: '#/lecture/' + u.id });
        if (P.try && P.try[u.id]) {
          steps.push({ sub: sub, kind: 'try', label: 'جرّب بإيدك', item: (P.try[u.id].today && P.try[u.id].today.ar) || 'تمرين عملي', out: 'تشوف الفكرة شغالة بإيدك مش بالقراءة بس', mins: 10, done: !!(S.today && S.today[u.id]), href: '#/lecture/' + u.id });
        }
      });
      var nx = nextPS(sub);
      if (nx) {
        var pm = (P.PS && P.PS[sub] && P.PS[sub][nx.n - 1] && P.PS[sub][nx.n - 1].minutes) || 40;
        steps.push({ sub: sub, label: 'مسائل', item: 'مسألة ' + nx.n, out: 'تختبر فهمك بالحل، مش بالقراءة', mins: pm, done: psDone(sub, nx.n), href: '#/ps/' + sub + '/' + nx.n });
      }
    });
    steps.forEach(function (x) { totalMins += x.mins; if (x.done) { doneSteps++; doneMins += x.mins; } });
    /* the hour: take steps in order until the session budget is filled */
    var BUDGET = 60, SLACK = 12, hourMins = 0, inHour = [];
    for (var si = 0; si < steps.length; si++) {
      var sx = steps[si];
      if (hourMins >= BUDGET) break;
      if (hourMins + sx.mins > BUDGET + SLACK) break;  /* a long problem set starts the next block */
      inHour.push(sx); hourMins += sx.mins;
    }
    var laterMins = Math.max(0, totalMins - hourMins);
    var hourSteps = inHour.filter(function (x) { return x.done; }).length;
    var pc = inHour.length ? Math.round(100 * hourSteps / inHour.length) : 0;
    var h = '<section class="card hero" id="missionCard"><div class="kicker">مهمة اليوم · ' + esc(fmtDate(st.today)) + '</div>';
    h += '<h1 class="title" style="font-size:20px">مهمة الساعة · ' + arNum(hourMins) + ' دقيقة<span class="ar">' + arNum(hourSteps) + ' من ' + arNum(inHour.length) + ' خطوة خلصت · ' + arNum(pc) + '%</span></h1>';
    h += '<div class="progbar" style="margin-top:8px"><i style="width:' + pc + '%"></i></div>';
    h += '<div class="meta" style="margin-top:8px"><span class="tag">متبقي في الساعة ' + arNum(Math.max(0, hourMins - inHour.filter(function(x){return x.done;}).reduce(function(a,x){return a+x.mins;},0))) + ' دقيقة</span><span class="tag">' + arNum(order.length) + ' مواد فيها عمل</span>' + (laterMins ? '<span class="tag">بعد كده ' + arNum(laterMins) + ' دقيقة</span>' : '') + '</div>';
    var shown = {};
    order.forEach(function (sub) {
      var ss = inHour.filter(function (x) { return x.sub === sub; });
      if (!ss.length) return;
      ss.forEach(function (x) { shown[x.sub + '|' + x.item + '|' + x.label] = 1; });
      var d = ss.filter(function (x) { return x.done; }).length;
      h += '<div class="mrow"><div class="mhead"><b>' + esc(subLabel(sub)) + '</b><span class="small muted">' + arNum(d) + '/' + arNum(ss.length) + '</span></div>';
      ss.forEach(function (x) {
        h += '<a class="mstep' + (x.done ? ' on' : '') + '" href="' + esc(x.href) + '">' +
          '<span class="mck">' + (x.done ? '✓' : '○') + '</span>' +
          '<span class="mgrow"><b>' + esc(x.label) + ' — ' + esc(x.item) + '</b><span class="small muted">هتفهم بعدها: ' + esc(x.out) + '</span></span>' +
          '<span class="mmins">' + arNum(x.mins) + 'د</span></a>';
      });
      h += '</div>';
    });
    /* courses with nothing due today: say so instead of leaving them out silently */
    var idle = (P.courseList ? P.courseList() : []).filter(function (c) { return !bySub[c.sub]; });
    if (idle.length) {
      h += '<div class="mrow"><div class="mhead"><b>مفيش عمل النهاردة</b></div>';
      idle.forEach(function (c) { h += '<div class="mstep idle"><span class="mck">—</span><span class="mgrow"><b>' + esc(c.code) + '</b><span class="small muted">مفيش محاضرة أو مسألة مستحقة اليوم في المقرر ده</span></span></div>'; });
      h += '</div>';
    }
    h += '</section>';
    return h;
  }
  function subLabel(sub) {
    var s2 = (P.subjects || []).filter(function (x) { return x.id === sub; })[0];
    var c = P.courseOf ? P.courseOf(sub) : null;
    if (c) return c.code;
    return s2 ? s2.name.ar : sub;
  }

  /* streak rescue: if the last session was 2 days ago the streak is one day from zero.
     The card lives on the home page so the promised rescue is actually reachable. */
  function bridgeCard() {
    var st = S.streak || {};
    if (!st.last) return '';
    if (daysBetween(st.last, todayISO()) !== 2) return '';
    if (st.bridge && st.bridge.usedOn === todayISO()) return '';
    return '<section class="card hero" id="bridgeCard"><div class="kicker">' + 'السلسلة' + '</div>' +
      '<h1 class="title" style="font-size:19px">' + 'نجّي السلسلة' +
      '<span class="ar">' + 'فاضل يوم واحد وتنزل صفر · ٣ أسئلة بترجّعها' + '</span></h1>' +
      '<div class="meta"><span class="tag">' + 'السلسلة ' + arNum(st.n || 0) + '</span></div>' +
      '<div class="btnrow" style="margin-top:10px"><button class="btn primary" data-sess="bridge">' + 'نجّيها بـ٣ أسئلة' + '</button></div></section>';
  }

  /* wrap the home so the plan card is the first thing on the page */
  var baseHome = P.sessionHome;
  P.sessionHome = function () {
    var rest = baseHome ? baseHome() : '';
    return bridgeCard() + missionPanel() + card() + rest;
  };
  var baseAfter = P.afterRender;
  P.afterRender = function (parts) {
    if (baseAfter) baseAfter(parts);
    var r = (location.hash || '').replace('#/', '').split('/')[0];
    if (r === '' || r === 'home') bind();
  };

  /* expose for tests */
  P.__plan = { state: state, queue: queue, markDone: markDone, card: card };
})();
