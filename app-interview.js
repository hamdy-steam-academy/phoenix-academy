/* Phoenix Academy — interview training views: 30-day plan, daily unit, question bank, full interview. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;
  var S = P.S, esc = P.esc;
  var IV = P.IV || { axes: [], plan: [], units: {}, bank: [] };

  function init() {
    if (!S.iv) S.iv = {};
    if (!S.iv.self) S.iv.self = {};
    if (!S.iv.answers) S.iv.answers = {};
    if (!S.iv.done) S.iv.done = {};
  }
  init();

  var SELF = [
    { id: 'clarity', ar: 'الوضوح: الإجابة مفهومة من أول مرة' },
    { id: 'evidence', ar: 'الدليل: فيها مثال أو رقم أو موقف' },
    { id: 'relevance', ar: 'الصلة: بترد على السؤال نفسه' },
    { id: 'language', ar: 'اللغة: جمل كاملة ومصطلح صح' },
    { id: 'length', ar: 'الطول: بين دقيقة ودقيقتين' }
  ];

  function dayOf(n) {
    for (var i = 0; i < IV.plan.length; i++) if (String(IV.plan[i].d) === String(n)) return IV.plan[i];
    return null;
  }
  function unitOf(n) { return IV.units[String(n)] || null; }
  function doneCount() { return Object.keys(S.iv.done).length; }
  function nextDay() {
    for (var i = 0; i < IV.plan.length; i++) if (!S.iv.done[String(IV.plan[i].d)]) return IV.plan[i].d;
    return 1;
  }
  function scoreOf(d) {
    var s = S.iv.self[String(d)] || {}; var n = 0;
    SELF.forEach(function (x) { if (s[x.id]) n++; });
    return n;
  }

  /* ---------- plan ---------- */
  P.viewInterview = function () {
    var nd = nextDay();
    var h = '<div class="kicker">Interview training</div><h1 class="title">تدريب المقابلات<span class="ar">Teacher interviews — 30 days</span></h1>';
    h += '<section class="card hero"><div class="meta"><span class="tag">' + doneCount() + ' من 30 يوم خلصوا</span><span class="tag">النهاردة: يوم ' + nd + '</span></div>';
    h += '<div class="progbar"><i style="width:' + Math.round(doneCount() / 30 * 100) + '%"></i></div>';
    h += '<div class="btnrow" style="margin-top:10px"><a class="btn primary" href="#/iv/' + nd + '">ابدأ يوم ' + nd + '</a><a class="btn ghost" href="#/ivbank">بنك الأسئلة</a><a class="btn ghost" href="#/ivfull">مقابلة كاملة</a></div></section>';

    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>خطة 30 يوم</h2><div class="en">One topic a day, 20 minutes</div></div></div>';
    IV.plan.forEach(function (p) {
      var ax = P.ivAxis(p.axis), done = S.iv.done[String(p.d)], sc = scoreOf(p.d);
      h += '<div class="row" style="justify-content:space-between;padding:6px 0;border-top:1px solid rgba(255,255,255,.06)">' +
        '<div><div class="small">' + (done ? '✓ ' : '') + 'يوم ' + p.d + ' · ' + esc(p.topic.ar) + '</div>' +
        '<div class="tiny muted">' + esc(ax ? ax.ar : '') + (done ? ' · self-check ' + sc + '/5' : '') + '</div></div>' +
        '<a class="btn ghost small" href="#/iv/' + p.d + '">' + (done ? 'راجع' : 'افتح') + '</a></div>';
    });
    h += '</section>';
    return h;
  };

  /* ---------- daily unit ---------- */
  P.viewIVDay = function (n) {
    var p = dayOf(n), u = unitOf(n);
    if (!p) return '<div class="card">مفيش اليوم ده.</div>';
    var ax = P.ivAxis(p.axis);
    var h = '<a class="backlink" href="#/interview">→ خطة المقابلات</a>';
    h += '<section class="card hero"><div class="kicker">يوم ' + p.d + ' من 30 · ' + esc(ax ? ax.en : '') + '</div>';
    h += '<h1 class="title" style="font-size:19px">' + esc(p.topic.ar) + '<span class="ar">' + esc(p.topic.en) + '</span></h1>';
    h += '<div class="meta"><span class="tag">٣ أسئلة</span><span class="tag">٢٠ دقيقة</span><span class="tag">self-check ٥ معايير</span></div></section>';

    if (!u) {
      h += '<section class="card"><p class="small muted">اليوم ده لسه بيتكتب — الخطة موجودة والأيام ١–٦ جاهزة بالكامل (أسئلة + إجابة STAR + مفردات).</p></section>';
      return h;
    }

    var ans = S.iv.answers[String(p.d)] || {};
    u.qs.forEach(function (q, i) {
      h += '<section class="card"><div class="kicker">سؤال ' + (i + 1) + '</div><h2 style="font-size:17px" class="ltr" >' + esc(q.q) + '</h2>';
      h += '<details style="margin-top:8px"><summary class="small" style="cursor:pointer;color:var(--gold)">شوف إجابة نموذجية بالـSTAR</summary>';
      h += '<div class="small" style="margin-top:8px;line-height:1.9">';
      h += '<div><b>S</b> — ' + esc(q.star.s) + '</div>';
      h += '<div><b>T</b> — ' + esc(q.star.t) + '</div>';
      h += '<div><b>A</b> — ' + esc(q.star.a) + '</div>';
      h += '<div><b>R</b> — ' + esc(q.star.r) + '</div></div>';
      h += '<div class="tiny muted" style="margin-top:6px">مش سكريبت تحفظه — خد الهيكل والمعنى وقوله بكلماتك.</div></details>';
      h += '<div class="tiny muted" style="margin-top:8px">سؤال متابعة محتمل: <span dir="ltr" style="display:inline-block;text-align:left">' + esc(q.follow) + '</span></div>';
      h += '<textarea class="ivans" data-d="' + p.d + '" data-i="' + i + '" placeholder="اكتب إجابتك هنا (هتتحفظ)…" style="width:100%;min-height:90px;margin-top:8px;background:rgba(255,255,255,.04);color:inherit;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:8px;font-size:14px">' + esc(ans[i] || '') + '</textarea>';
      h += '</section>';
    });

    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>مفردات اليوم</h2><div class="en">Say these out loud once</div></div></div>';
    (u.vocab || []).forEach(function (v) { h += '<div class="row small" style="justify-content:space-between"><span class="ltr">' + esc(v.en) + '</span><span class="muted">' + esc(v.ar) + '</span></div>'; });
    h += '</section>';

    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>مؤقت دقيقتين</h2><div class="en">Say the answer out loud</div></div></div>';
    h += '<div class="timer" id="ivClock" style="font-size:28px">02:00</div>';
    h += '<div class="btnrow" style="margin-top:8px"><button class="btn primary" id="ivStart">ابدأ</button><button class="btn ghost" id="ivReset">إعادة</button></div></section>';

    h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>تقييمك الذاتي</h2><div class="en">Five criteria</div></div></div>';
    var saved = S.iv.self[String(p.d)] || {};
    SELF.forEach(function (c) {
      h += '<label class="row small" style="gap:8px;padding:4px 0"><input type="checkbox" class="ivself" data-d="' + p.d + '" data-c="' + c.id + '"' + (saved[c.id] ? ' checked' : '') + '><span>' + esc(c.ar) + '</span></label>';
    });
    h += '<div class="btnrow" style="margin-top:8px"><button class="btn primary" id="ivSave">احفظ التقييم</button></div>';
    h += '<div class="tiny muted" style="margin-top:6px">الوحدة بتتحسب خلصت لما تحقق ٤ من ٥ معايير.</div></section>';
    return h;
  };

  P.bindIVDay = function (n) {
    Array.prototype.forEach.call(document.querySelectorAll('textarea.ivans'), function (t) {
      var pending = null;
      function stash() {
        var d = t.getAttribute('data-d'), i = t.getAttribute('data-i');
        if (!S.iv.answers[d]) S.iv.answers[d] = {};
        S.iv.answers[d][i] = t.value; P.save();
      }
      t.addEventListener('input', function () { clearTimeout(pending); pending = setTimeout(stash, 400); });
      t.addEventListener('change', stash);
      t.addEventListener('blur', stash);
      t.addEventListener('keyup', function (e) { if (e.key === 'Tab') stash(); });
    });
    var clock = document.getElementById('ivClock'), h = null, left = 120;
    function paint() { if (clock) clock.textContent = ('0' + Math.floor(left / 60)).slice(-2) + ':' + ('0' + (left % 60)).slice(-2); }
    var st = document.getElementById('ivStart');
    if (st) st.addEventListener('click', function () {
      if (h) return;
      h = setInterval(function () { left--; paint(); if (left <= 0) { clearInterval(h); h = null; if (P.toast) P.toast('خلصت الدقيقتين'); } }, 1000);
    });
    var rs = document.getElementById('ivReset');
    if (rs) rs.addEventListener('click', function () { clearInterval(h); h = null; left = 120; paint(); });
    var sv = document.getElementById('ivSave');
    if (sv) sv.addEventListener('click', function () {
      var sel = {}, n2 = 0;
      Array.prototype.forEach.call(document.querySelectorAll('input.ivself'), function (c) {
        sel[c.getAttribute('data-c')] = c.checked; if (c.checked) n2++;
      });
      S.iv.self[String(n)] = sel;
      if (n2 >= 4) S.iv.done[String(n)] = P.todayISO();
      else delete S.iv.done[String(n)];
      P.save();
      if (P.toast) P.toast(n2 >= 4 ? 'اليوم اتحسب ✓ (' + n2 + '/5)' : 'اتحفظ — محتاج ٤ من ٥');
      P.route();
    });
  };

  /* ---------- question bank ---------- */
  P.viewIVBank = function () {
    var h = '<a class="backlink" href="#/interview">→ خطة المقابلات</a>';
    h += '<div class="kicker">Question bank</div><h1 class="title">بنك الأسئلة<span class="ar">' + IV.bank.length + ' questions</span></h1>';
    h += '<section class="card"><div class="btnrow"><button class="btn primary" id="ivRand">سؤال عشوائي</button></div>';
    h += '<div id="ivQ" class="small" style="margin-top:10px"></div></section>';
    var by = {};
    IV.bank.forEach(function (q) { (by[q.cat] = by[q.cat] || []).push(q); });
    Object.keys(by).forEach(function (cat) {
      var ax = P.ivAxis(cat);
      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>' + esc(ax ? ax.ar : cat) + '</h2><div class="en">' + by[cat].length + ' questions</div></div></div>';
      by[cat].forEach(function (q) {
        h += '<div class="small" style="padding:5px 0;border-top:1px solid rgba(255,255,255,.05)"><span class="ltr">' + esc(q.q) + '</span><div class="tiny muted">' + esc(q.tip) + '</div></div>';
      });
      h += '</section>';
    });
    return h;
  };
  P.bindIVBank = function () {
    var b = document.getElementById('ivRand'); if (!b) return;
    b.addEventListener('click', function () {
      var q = IV.bank[Math.floor(Math.random() * IV.bank.length)];
      var ax = P.ivAxis(q.cat);
      document.getElementById('ivQ').innerHTML = '<div class="ltr" style="font-size:15px">' + esc(q.q) + '</div><div class="tiny muted" style="margin-top:6px">' + esc(ax ? ax.ar : '') + ' · ' + esc(q.tip) + '</div>';
    });
  };

  /* ---------- full interview ---------- */
  P.viewIVFull = function () {
    var h = '<a class="backlink" href="#/interview">→ خطة المقابلات</a>';
    h += '<div class="kicker">Full interview</div><h1 class="title">مقابلة كاملة<span class="ar">Five questions, five axes</span></h1>';
    h += '<section class="card"><p class="small muted">٥ أسئلة من محاور مختلفة، دقيقتين لكل سؤال، وتقييم نهائي من ١٠٠.</p>';
    h += '<div class="btnrow"><button class="btn primary" id="ivFullStart">ابدأ المقابلة</button></div>';
    h += '<div id="ivFullBox" style="margin-top:12px"></div></section>';
    return h;
  };
  P.bindIVFull = function () {
    var b = document.getElementById('ivFullStart'); if (!b) return;
    b.addEventListener('click', function () {
      var cats = {}; IV.bank.forEach(function (q) { cats[q.cat] = 1; });
      var keys = Object.keys(cats);
      for (var i = keys.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = keys[i]; keys[i] = keys[j]; keys[j] = t; }
      var picked = keys.slice(0, 5).map(function (c) {
        var pool = IV.bank.filter(function (q) { return q.cat === c; });
        return pool[Math.floor(Math.random() * pool.length)];
      });
      var box = document.getElementById('ivFullBox');
      var html = '<div class="row" style="justify-content:space-between;align-items:center"><b class="small">سؤال <span id="ivQi">1</span> من 5</b><div class="timer" id="ivFTimer" style="font-size:22px">02:00</div></div>';
      html += '<div id="ivQBox" style="margin-top:8px"></div>';
      html += '<div class="btnrow" style="margin-top:8px"><button class="btn ghost" id="ivNext">السؤال التالي</button></div>';
      html += '<div class="sechead" style="margin-top:12px"><span class="bar"></span><div><h2>تقييمك النهائي</h2><div class="en">Mark each criterion honestly</div></div></div>';
      SELF.forEach(function (c) {
        html += '<label class="row small" style="gap:8px;padding:4px 0"><input type="checkbox" class="ivfself" data-c="' + c.id + '"><span>' + esc(c.ar) + '</span></label>';
      });
      html += '<div class="btnrow" style="margin-top:8px"><button class="btn primary" id="ivFullScore">احسب التقييم</button></div><div id="ivFullOut" class="small" style="margin-top:8px"></div>';
      box.innerHTML = html;

      var idx = 0, left = 120, tick = null;
      function showQ() {
        var q = picked[idx], ax = P.ivAxis(q.cat);
        document.getElementById('ivQi').textContent = String(idx + 1);
        document.getElementById('ivQBox').innerHTML = '<div class="q" style="border-top:1px solid rgba(255,255,255,.08);padding:8px 0"><div class="qt ltr">' + esc(q.q) + '</div><div class="tiny muted">' + esc(ax ? ax.ar : '') + ' · ' + esc(q.tip) + '</div></div>';
        left = 120; paint();
      }
      function paint() {
        var el = document.getElementById('ivFTimer');
        if (el) el.textContent = ('0' + Math.floor(left / 60)).slice(-2) + ':' + ('0' + (left % 60)).slice(-2);
      }
      function run() { clearInterval(tick); tick = setInterval(function () { left--; paint(); if (left <= 0) { clearInterval(tick); if (P.toast) P.toast('خلصت دقيقتين — انتقل للسؤال اللي بعده'); } }, 1000); }
      showQ(); run();
      var nextBtn = document.getElementById('ivNext');
      function paintNext() {
        if (!nextBtn) return;
        var last = idx >= picked.length - 1;
        nextBtn.textContent = last ? 'دي آخر سؤال — قيّم نفسك تحت' : 'السؤال التالي';
        nextBtn.disabled = last;
      }
      paintNext();
      nextBtn.addEventListener('click', function () {
        if (idx < picked.length - 1) { idx++; showQ(); run(); paintNext(); }
      });
      document.getElementById('ivFullScore').addEventListener('click', function () {
        var n = 0;
        Array.prototype.forEach.call(document.querySelectorAll('input.ivfself'), function (c) { if (c.checked) n++; });
        var pct = Math.round(n / SELF.length * 100);
        document.getElementById('ivFullOut').innerHTML = 'التقييم: <b>' + pct + '%</b> · ' + (pct >= 80 ? 'جاهز' : pct >= 60 ? 'قريب — راجع المعيار الناقص' : 'محتاج جولة تانية');
        S.iv.lastFull = { at: P.todayISO(), pct: pct }; P.save();
        if (P.toast) P.toast('اتحسب');
      });
    });
  };

  /* ---------- home card ---------- */
  function homeCard() {
    if (P.hourHome) return;
    var app = document.getElementById('app'); if (!app) return;
    if (document.getElementById('ivCard')) return;
    var nd = nextDay(), p = dayOf(nd);
    if (!p) return;
    var box = document.createElement('section');
    box.className = 'card'; box.id = 'ivCard';
    box.innerHTML = '<div class="kicker">تدريب المقابلات · يوم ' + nd + ' من 30</div>' +
      '<div class="small">' + esc(p.topic.ar) + '</div>' +
      '<div class="meta"><span class="tag">' + doneCount() + '/30 خلصوا</span><span class="tag">٢٠ دقيقة</span></div>' +
      '<div class="btnrow" style="margin-top:8px"><a class="btn ghost small" href="#/iv/' + nd + '">افتح اليوم</a><a class="btn ghost small" href="#/ivfull">مقابلة كاملة</a></div>';
    var hero = app.querySelector('section.card.hero');
    if (hero && hero.parentNode === app) app.insertBefore(box, hero.nextSibling);
    else app.insertBefore(box, app.firstChild);
  }
  var _after = P.afterRender;
  P.afterRender = function (parts) {
    if (_after) { try { _after(parts); } catch (e) {} }
    var r = (parts && parts[0]) || '';
    if (r === 'iv') P.bindIVDay(parts[1]);
    else if (r === 'ivbank') P.bindIVBank();
    else if (r === 'ivfull') P.bindIVFull();
  };
  function maybe() {
    var h = location.hash || '#/';
    if (h === '#/' || h === '' || h === '#') setTimeout(homeCard, 220);
  }
  window.addEventListener('hashchange', maybe);
  document.addEventListener('DOMContentLoaded', maybe);
  maybe();
})();
