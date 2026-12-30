/* Phoenix Academy — "جلسة اليوم": mastery from answers, daily session, spaced review, streak. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;
  var S = P.S, esc = P.esc;
  var W = 3; /* schema version */

  /* ---------- state ---------- */
  if (!S.unit) S.unit = {};
  if (!S.q) S.q = {};
  if (!S.events) S.events = [];
  if (!S.think) S.think = {};
  if (!S.sess) S.sess = {};
  if (!S.streak) S.streak = { last: '', n: 0 };
  if (!S.wk) S.wk = { last: '' };
  if (!S.thinkRub) S.thinkRub = {};
  if (S.streak.best == null) S.streak.best = S.streak.n || 0;
  if (!S.streak.bridge) S.streak.bridge = { usedOn: null, day: null };
  if (S.v !== W) {
    Object.keys(S.done || {}).forEach(function (id) {
      if (!S.unit[id]) S.unit[id] = { st: 'watched', seen: S.done[id] };
    });
    S.v = W;
  }

  function today() { return P.todayISO(); }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }
  function u(id) { if (!S.unit[id]) S.unit[id] = { st: 'new' }; return S.unit[id]; }
  /* mastery regression: mastery earned once is not permanent. A mastered unit that has
     not been reviewed for DECAY_DAYS drops to 'stale' (needs review) and leaves the
     mastered count until it is earned again. */
  var DECAY_DAYS = 14;
  function daysSince(iso) {
    if (!iso) return 9999;
    var d = new Date(String(iso).slice(0, 10));
    if (isNaN(d.getTime())) return 9999;
    return Math.round((new Date(today()) - d) / 86400000);
  }
  function eff(id) {
    var m = S.unit[id];
    if (!m) return 'new';
    if (m.st !== 'mastered') return m.st;
    return daysSince(m.at || m.seen) > DECAY_DAYS ? 'stale' : 'mastered';
  }
  function ev(type, extra) {
    var e = { t: type, at: new Date().toISOString() };
    if (extra) Object.keys(extra).forEach(function (k) { e[k] = extra[k]; });
    S.events.push(e);
    if (S.events.length > 300) S.events = S.events.slice(-300);
  }
  function byId(id) { return (P.plan.units || []).filter(function (x) { return x.id === id; })[0] || null; }
  function titleOf(id) { var x = byId(id); var L = P.lectures[id]; return (L && L.t) || (x && x.t) || { en: id, ar: id }; }
  function subName(id) {
    var x = byId(id); if (!x) return '';
    var s = (P.subjects || []).filter(function (z) { return z.id === x.sub; })[0];
    return s ? s.name.ar : '';
  }
  function subUnits(sub) { return (P.plan.units || []).filter(function (x) { return x.sub === sub; }); }
  function masteredIn(sub) { return subUnits(sub).filter(function (x) { return eff(x.id) === 'mastered'; }).length; }
  function masteredAll() { return (P.plan.units || []).filter(function (x) { return eff(x.id) === 'mastered'; }).length; }

  /* ---------- questions ---------- */
  function bankQ(id) { return ((P.bank2 && P.bank2[id]) || []).filter(function (q) { return q && q.t === 'mcq'; }); }
  function pracQ(id) { var L = P.lectures && P.lectures[id]; return (L && L.pr) || []; }
  function qList(id) {
    var out = pracQ(id).map(function (q, i) { return { key: id + ':p' + i, q: q, unit: id, bank: false }; });
    bankQ(id).forEach(function (q, i) { out.push({ key: id + ':b' + i, q: q, unit: id, bank: true }); });
    return out;
  }
  function need(n) { return Math.ceil(0.8 * n); }
  /* the idea a question tests: its own concept label, else the unit's first summary section */
  function conceptOf(it) {
    if (!it) return '';
    if (it.q && it.q.c) return it.q.c;
    var L = P.lectures && P.lectures[it.unit];
    var sec = L && L.s && L.s.en && L.s.en[0];
    return sec ? sec.h : '';
  }
  /* is the question's concept one of the lecture's summary sections? */
  function conceptIsSection(it, c) {
    var L = P.lectures && P.lectures[it.unit];
    var secs = (L && L.s && L.s.en) || [];
    var want = String(c || '').trim().toLowerCase();
    return secs.some(function (x) { return String(x.h || '').trim().toLowerCase() === want; });
  }
  function unitSections(it) {
    var L = P.lectures && P.lectures[it.unit];
    var secs = (L && L.s && L.s.en) || [];
    return secs.map(function (x) { return String(x.h || '').trim(); }).filter(Boolean);
  }
  function sessionQs(id) {
    var list = pracQ(id).map(function (q, i) { return id + ':p' + i; });
    var b = bankQ(id).map(function (q, i) { return id + ':b' + i; });
    var all = list.concat(b);
    return all.slice(0, 5);
  }
  function qByKey(k) {
    var p = k.split(':'); var id = p[0], rest = p[1] || '';
    var idx = parseInt(rest.slice(1), 10);
    if (rest.charAt(0) === 'p') { var q = pracQ(id)[idx]; return q ? { key: k, q: q, unit: id } : null; }
    var q2 = bankQ(id)[idx]; return q2 ? { key: k, q: q2, unit: id } : null;
  }


  /* ---------- study priority (user, 29 Dec): ielts > chem > phys > lab > the rest ---------- */
  var PRIORITY = ['ielts', 'chem', 'phys', 'lab', 'ai', 'gclaude', 'teaching'];
  /* only the owner's own material appears in his daily session; student-stage subjects stay on the platform */
  var OWN = ['ielts', 'chem', 'phys', 'lab', 'ai', 'gclaude', 'teaching'];
  function isOwn(sub) { return OWN.indexOf(sub) >= 0; }
  function dayNum() { return Math.floor(new Date(today() + 'T00:00:00').getTime() / 86400000); }
  function orderedSubjects() {
    var rest = PRIORITY.slice();
    return (P.subjects || []).slice().sort(function (a, b) {
      var ia = rest.indexOf(a.id), ib = rest.indexOf(b.id);
      if (ia < 0) ia = 99; if (ib < 0) ib = 99;
      return ia - ib;
    });
  }
  /* his own level first: chemistry starts at MIT 5.111 (cm*), physics at MIT 22.01 (nu*), basics after */
  var PREFIX_ORDER = { chem: ['cm', 'ch'], phys: ['nu', 'f'] };
  function idPrefix(id) { return String(id).replace(/[0-9]+$/, ''); }
  function nextInSubject(sub) {
    if (!isOwn(sub)) return null;
    var list = subUnits(sub);
    var pref = PREFIX_ORDER[sub];
    if (pref) {
      list = list.slice().sort(function (a, b) {
        var ia = pref.indexOf(idPrefix(a.id)), ib = pref.indexOf(idPrefix(b.id));
        if (ia < 0) ia = 90; if (ib < 0) ib = 90;
        return ia - ib;
      });
    }
    for (var i = 0; i < list.length; i++) {
      if (eff(list[i].id) !== 'mastered') return list[i];
    }
    return null;
  }
  function todaySubject() {
    if (nextInSubject('ielts')) return 'ielts';
    for (var i = 0; i < PRIORITY.length; i++) if (nextInSubject(PRIORITY[i])) return PRIORITY[i];
    return 'ielts';
  }
  function weekPlan() {
    var out = [], rest = ['chem', 'phys', 'lab', 'ai', 'gclaude', 'teaching'];
    var wd = new Date(today() + 'T00:00:00').getDay();
    for (var i = 0; i < rest.length; i++) {
      var sub = rest[(wd + i) % rest.length];
      if (!nextInSubject(sub)) continue;
      out.push(subName(sub));
      if (out.length >= 4) break;
    }
    return out.join(' ← ');
  }

  /* ---------- day unit ---------- */
  function pickUnit() {
    if (S.sess && S.sess.date === today() && S.sess.unit && byId(S.sess.unit)) {
      if (isOwn(byId(S.sess.unit).sub)) return S.sess.unit;
      S.sess = {};
    }
    var sub = todaySubject();
    var u1 = nextInSubject(sub);
    if (u1) return u1.id;
    for (var i = 0; i < PRIORITY.length; i++) {
      var u2 = nextInSubject(PRIORITY[i]);
      if (u2) return u2.id;
    }
    var all = (P.plan.units || []).filter(function (x) { return isOwn(x.sub); });
    return all.length ? all[0].id : null;
  }

  /* ---------- streak ---------- */
  function dayDiff(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000); }
  function streakLine() {
    var n = S.streak.n || 0, best = S.streak.best || 0;
    return (n ? '🔥 ' + ar(n) + ' ' + (n === 1 ? 'يوم' : 'أيام') + ' متتابعة' : '🔥 ابدأ سلسلتك النهاردة') +
      (best ? ' · أطول سلسلة ' + ar(best) : '');
  }
  function bumpStreak() {
    var t = today(), last = S.streak.last;
    if (last === t) { /* already counted today */ }
    else if (last && dayDiff(last, t) === 1) S.streak.n = (S.streak.n || 0) + 1;
    else S.streak.n = 1;
    S.streak.last = t;
    S.streak.best = Math.max(S.streak.best || 0, S.streak.n);
  }

  /* ---------- home card ---------- */
  P.sessionHome = function () {
    var id = pickUnit();
    if (!id) return '<section class="card hero"><div class="kicker">جلسة اليوم</div><h1 class="title">كل حاجة خلصت<span class="ar">مبروك</span></h1></section>';
    var t = titleOf(id), nq = sessionQs(id).length, st = S.unit[id] && S.unit[id].st;
    var sess = S.sess && S.sess.date === today() ? S.sess : null;
    var doneToday = sess && sess.step === 'done';
    var running = sess && sess.step && sess.step !== 'done';
    var bridge = false;
    var last = S.streak.last;
    if (last && dayDiff(last, today()) === 2 && S.streak.bridge.usedOn !== today()) bridge = true;

    var title, btn, sub, cls = '';
    if (doneToday) { title = 'خلصت جلسة النهاردة ✓'; btn = 'مراجعة سريعة (٣ أسئلة)'; sub = 'السلسلة ' + ar(S.streak.n || 0) + ' · أطول سلسلة ' + ar(S.streak.best || 0); cls = 'donecard'; }
    else if (running) { title = 'كمّل جلسة اليوم'; btn = 'كمّل جلسة اليوم'; sub = 'وقفت عند ' + stepName(sess.step) + (sess.ans ? ' — ' + ar(Object.keys(sess.ans).length) + ' من ' + ar(nq) : ''); }
    else { title = '٢٠ دقيقة وخلاص'; btn = 'ابدأ جلسة اليوم'; sub = 'خطوة واحدة في اليوم، ٢٠ دقيقة'; }
    if (bridge) { title = 'نجّي السلسلة'; btn = 'نجّيها بـ٣ أسئلة'; sub = 'السلسلة ' + ar(S.streak.n || 0) + ' · لو سبتها ترجع صفر'; }

    var h = '<section class="card hero sesscard ' + cls + '">';
    h += '<div class="kicker">جلسة اليوم · ' + esc(P.fmtDate(today())) + '</div>';
    h += '<h1 class="title">' + esc(title) + '<span class="ar">محاضرة النهاردة: ' + esc(t.ar) + ' · ' + esc(subName(id)) + '</span></h1>';
    h += '<div class="sess-steps">';
    h += '<div class="srow"><span class="sn">①</span><span>محاضرة</span><span class="sm">١٠ دقايق</span></div>';
    h += '<div class="srow"><span class="sn">②</span><span>أسئلة</span><span class="sm">' + ar(nq) + ' أسئلة · ٥ دقايق</span></div>';
    h += '<div class="srow"><span class="sn">③</span><span>سؤال فكّر</span><span class="sm">٢ دقايق</span></div>';
    h += '<div class="srow"><span class="sn">④</span><span>مراجعة</span><span class="sm">٣ أسئلة · ٣ دقايق</span></div>';
    h += '</div>';
    if (bridge) h += '<button class="btn primary" data-sess="bridge">' + esc(btn) + '</button>';
    else h += '<a class="btn ' + (doneToday ? 'ghost' : 'primary') + '" href="#/session">' + esc(btn) + '</a>';
    h += '<div class="small muted" style="margin-top:8px">' + esc(sub) + ' · <a href="#/session?pick=1" style="color:var(--gold2)">تغيير المحاضرة</a></div>';
    h += '<div class="small muted" style="margin-top:10px">' + esc(streakLine()) + '</div>';
    h += '<div class="small muted" style="margin-top:6px">الأولوية: آيلتس ← كيمياء ← فيزياء ← معمل ← الباقي · النهاردة: ' + esc(subName(id)) + '</div>';
    h += '<div class="small muted" style="margin-top:4px">بعد الآيلتس في الأسبوع: ' + esc(weekPlan()) + '</div>';
    h += '<div class="small muted" style="margin-top:6px">متقن ' + ar(masteredAll()) + ' من ' + ar(P.unitTotal()) + '</div>';
    h += '<div class="btnrow" style="margin-top:10px"><a class="btn ghost" href="#/subjects">المواد →</a></div>';
    h += '</section>';
    return h;
  };
  function stepName(s) { return ({ lecture: '① المحاضرة', quiz: '② الأسئلة', think: '③ سؤال فكّر', review: '④ المراجعة' })[s] || ''; }

  /* ---------- session screen ---------- */
  function ensureSess() {
    var t = today();
    if (!S.sess || S.sess.date !== t) {
      S.sess = { date: t, step: 'lecture', unit: pickUnit(), qs: null, rev: null, ans: {}, revAns: {}, think: '', i: 0, revI: 0, startedAt: new Date().toISOString() };
      ev('session_start', { unit: S.sess.unit });
      P.save();
    }
    if (!S.sess.qs) S.sess.qs = sessionQs(S.sess.unit);
    if (S.sess.i == null) S.sess.i = Object.keys(S.sess.ans || {}).length;
    if (S.sess.revI == null) S.sess.revI = Object.keys(S.sess.revAns || {}).length;
    return S.sess;
  }


  function picker() {
    var s = S.sess && S.sess.date === today() ? S.sess : null;
    var cur = s ? s.unit : null;
    var h = '<section class="card hero"><div class="kicker">جلسة اليوم</div><h1 class="title" style="font-size:20px">اختار محاضرة النهاردة<span class="ar">الجلسة بتبدأ بمحاضرة واحدة بس</span></h1></section>';
    var bySub = {};
    (P.plan.units || []).forEach(function (x) { (bySub[x.sub] = bySub[x.sub] || []).push(x); });
    (P.subjects || []).forEach(function (sj) {
      if (!isOwn(sj.id)) return;
      var list = bySub[sj.id] || [];
      if (!list.length) return;
      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>' + esc(sj.name.ar) + '</h2><div class="en">' + esc(sj.name.en) + '</div></div></div>';
      list.forEach(function (x) {
        var m = S.unit[x.id] || {};
        var tag = eff(x.id) === 'mastered' ? 'متقن ✓' : (m.st === 'mastered' ? 'محتاج مراجعة' : (m.st === 'practiced' ? 'اتدرّب' : (m.st === 'watched' ? 'اتفرّج' : 'جديد')));
        h += '<button class="opt" dir="auto" data-pick="' + x.id + '"' + (x.id === cur ? ' disabled' : '') + '>' + esc(x.t.ar) + ' <span class="small muted">· ' + tag + '</span></button>';
      });
      h += '</section>';
    });
    return h;
  }

  P.viewSession = function () {
    if (String(location.hash).indexOf('pick=1') >= 0) return picker();
    var s = ensureSess(), id = s.unit, t = titleOf(id), L = P.lectures[id] || {};
    var h = '<section class="card hero"><div class="kicker">جلسة اليوم · خطوة ' + stepNo(s.step) + ' من ٤</div>';
    h += '<h1 class="title" style="font-size:20px">' + esc(t.ar) + '<span class="ar">' + esc(t.en) + '</span></h1>';
    h += '<div class="progbar"><i style="width:' + (stepNo(s.step) * 25) + '%"></i></div>';
    if (s.step === 'review' && s.wk) h += '<div class="small muted" style="margin-top:6px">مراجعة الأسبوع — ' + ((s.rev || []).length) + ' أسئلة من كل المواد اللي ذاكرتها</div>';
    h += '</section>';

    if (s.step === 'lecture') {
      var vid = videoId(L.yt);
      if (vid) h += '<section class="card"><div class="vid" id="vidBox" data-vid="' + vid + '"><button class="btn ghost" data-loadvid="1">\u25b6 \u0634\u063a\u0651\u0644 \u0627\u0644\u0641\u064a\u062f\u064a\u0648</button></div></section>';
      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>Summary</h2><div class="en">English first</div></div></div>';
      (L.s && L.s.en || []).forEach(function (b) { h += '<div class="sumh ltr" style="text-align:left">' + esc(b.h) + '</div><p class="ltr" style="text-align:left">' + esc(b.p) + '</p>'; });
      h += '</section>';
      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>الملخص بالعربي</h2><div class="en">شرح مبسّط، مش ترجمة</div></div></div>';
      (L.s && L.s.ar || []).forEach(function (b) { h += '<div class="sumh">' + esc(b.h) + '</div><p>' + esc(b.p) + '</p>'; });
      h += '</section>';
      h += '<section class="card"><div class="btnrow"><button class="btn primary" data-sess="toquiz">كمّل للأسئلة</button>';
      h += '<button class="btn ghost" data-sess="watch">شفتها قبل كده؟ سجّلها</button></div>';
      var lhref = id ? '#/lecture/' + encodeURIComponent(id) : '#/course';
      h += '<div class="small muted" style="margin-top:8px"><a href="' + lhref + '">افتح الدرس كامل بالبنك والـPDF</a></div></section>';
      return h;
    }
    if (s.step === 'quiz' || s.step === 'review') {
      var list = s.step === 'quiz' ? (s.qs || []) : (s.rev || pickReview());
      var ansMap = s.step === 'quiz' ? s.ans : s.revAns;
      var doneN = s.step === 'quiz' ? (s.i || 0) : (s.revI || 0);
      if (!list.length) {
        h += '<section class="card"><p class="small muted">مفيش أسئلة لهذه المحاضرة لسه — المحاضرة بتتحسب «مقروءة» ومش بتدي إتقان.</p>';
        h += '<button class="btn primary" data-sess="tothink">سؤال فكّر</button></section>';
        return h;
      }
      if (doneN >= list.length) {
        h += '<section class="card"><p class="small muted">خلّصت الأسئلة.</p><button class="btn primary" data-sess="' + (s.step === 'quiz' ? 'tothink' : 'finish') + '">' + (s.step === 'quiz' ? 'سؤال فكّر' : 'شوف نتيجتك') + '</button></section>';
        return h;
      }
      var key = list[doneN], item = qByKey(key);
      if (!item) { h += '<section class="card"><button class="btn primary" data-sess="' + (s.step === 'quiz' ? 'tothink' : 'finish') + '">كمّل</button></section>'; return h; }
      var q = item.q, picked = ansMap[key];
      if (s.step === 'review') h += '<div class="small muted" style="margin:0 0 6px">من محاضرة أقدم · <a href="#/lecture/' + item.unit + '">' + esc(titleOf(item.unit).ar) + '</a></div>';
      h += '<section class="card" id="qcard"><div class="meta"><span class="tag">سؤال ' + (doneN + 1) + ' من ' + list.length + '</span><span class="tag">' + esc(subName(item.unit)) + '</span></div>';
      h += '<div class="qt" dir="auto">' + esc(q.q) + '</div>';
      q.o.forEach(function (o, j) {
        var cls2 = '';
        if (picked != null) { if (j === q.a) cls2 = ' correct'; else if (j === picked) cls2 = ' wrong'; }
        h += '<button class="opt' + cls2 + '" dir="auto" data-opt="' + j + '"' + (picked != null ? ' disabled' : '') + '>' + String.fromCharCode(65 + j) + '. ' + esc(o) + '</button>';
      });
      var cnc = conceptOf(item);
      if (picked == null && cnc) {
        h += '<div class="btnrow" style="margin-top:8px"><button class="btn ghost small" data-qhint="1">تلميح</button></div>';
        var isSec = conceptIsSection(item, cnc), secsTxt = unitSections(item).join(' · ');
        h += '<div class="hint" id="qHint" style="display:none">السؤال ده على فكرة «' + esc(cnc) + '» — ' +
          (isSec ? ('شوف قسم «' + esc(cnc) + '» في ملخص المحاضرة قبل ما تختار.')
                 : ('ملخص المحاضرة فيه: ' + esc(secsTxt) + ' — راجع الجزء اللي بيغطي الفكرة دي قبل ما تختار.')) + '</div>';
      }
      if (picked != null) {
        var ok = picked === q.a;
        h += '<div class="fb show ' + (ok ? 'ok' : 'no') + '" aria-live="polite"><b>' + (ok ? 'صح ✓' : 'مش صح') + '</b> — ' + esc(q.x || '') + '</div>';
        if (!ok) {
          h += '<div class="small muted" style="margin-top:6px">ليه ده غلط: الإجابة الصح ' + String.fromCharCode(65 + q.a) + ') ' + esc(q.o[q.a]) + (cnc ? ' · الفكرة: «' + esc(cnc) + '»' : '');
          h += ' · <a href="#/lecture/' + encodeURIComponent(item.unit) + '">' + (conceptIsSection(item, cnc) ? 'ارجع للجزء ده في المحاضرة' : 'ارجع لملخص المحاضرة') + '</a></div>';
        }
        h += '<button class="btn primary" data-sess="next">' + (doneN + 1 >= list.length ? (s.step === 'quiz' ? 'سؤال فكّر' : 'شوف نتيجتك') : 'السؤال اللي بعده') + '</button>';
      }
      h += '</section>';
      return h;
    }
    if (s.step === 'think') {
      var th = (P.think && P.think[id]) || null;
      h += '<section class="card"><div class="sechead"><span class="bar"></span><div><h2>سؤال فكّر</h2><div class="en">٢ دقايق</div></div></div>';
      if (th) { h += '<p class="ar">' + esc(th.ar) + '</p><p class="small muted ltr">' + esc(th.en) + '</p>'; }
      else { var alt = ((P.bank2 && P.bank2[id]) || []).filter(function (x) { return x.t === 'short'; })[0]; h += '<p>' + esc(alt ? alt.q : 'اكتب أهم حاجة فهمتها من المحاضرة.') + '</p>'; }
      h += '<textarea id="sessThink" rows="6" placeholder="اكتب إجابتك...">' + esc(s.think || S.think[id] || '') + '</textarea>';
      var rub = S.thinkRub[id] || {};
      h += '<div class="small" style="margin-top:12px"><b>قيّم إجابتك بنفسك بعد ما تكتبها</b></div>';
      [['idea', 'فهمت الفكرة الأساسية؟'], ['ex', 'استخدمت مثال من عندي؟'], ['clean', 'قريتها تاني ومفيش تناقض؟']].forEach(function (r) {
        h += '<label class="small" style="display:block;margin:5px 0"><input type="checkbox" data-rub="' + r[0] + '"' + (rub[r[0]] ? ' checked' : '') + '> ' + r[1] + '</label>';
      });
      h += '<div class="small muted" style="margin-top:6px">التقييم ده لنفسك، وبيتحفظ في ملف الإنجاز مع إجابتك.</div>';
      h += '<div class="btnrow" style="margin-top:8px"><button class="btn ghost small" data-sess="model">شوف نموذج الإجابة</button><button class="btn primary" data-sess="toreview">كمّل للمراجعة</button></div>';
      h += '<div id="modelBox"></div></section>';
      return h;
    }
    /* done */
    return celebration();
  };
  function stepNo(s) { return ({ lecture: 1, quiz: 2, think: 3, review: 4, done: 4 })[s] || 1; }
  function videoId(url) { var m = String(url || '').match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : null; }

  /* Weekly comprehensive review: once every 7 days the review step pulls 10 questions
     across every subject studied so far (max 3 per subject). Other days it stays the
     usual 3-question spaced review. */
  function pickReview() {
    var s = S.sess, pool = [];
    var weekly = !(S.wk && S.wk.last) || daysSince(S.wk.last) >= 7;
    var want = weekly ? 10 : 3, perSub = weekly ? 3 : 99;
    (P.plan.units || []).forEach(function (x, ui) {
      if (x.id === s.unit) return;
      if (!isOwn(x.sub)) return;
      var m = S.unit[x.id];
      if (!m || m.st === 'new') return;
      var st8 = eff(x.id);
      qList(x.id).forEach(function (it) {
        var st = S.q[it.key] || {};
        var d = st.last ? Math.round((new Date(today()) - new Date(st.last)) / 86400000) : 99;
        var score = 3 * (st.bad || 0) + (st.last ? 0 : 2) + Math.min(d, 21) / 7
          + ((st8 === 'mastered' && d >= 7) ? 1 : 0) + (st8 === 'stale' ? 2 : 0)
          - ((st.ok >= 1 && d <= 2) ? 4 : 0);
        pool.push({ key: it.key, score: score, ui: ui, sub: x.sub });
      });
    });
    pool.sort(function (a, b) { return b.score - a.score || a.ui - b.ui; });
    var seen = {}, subCount = {}, out = [];
    pool.forEach(function (p) {
      if (out.length >= want) return;
      var un = p.key.split(':')[0];
      if (seen[un]) return;
      var sc = subCount[p.sub] || 0;
      if (sc >= perSub) return;
      seen[un] = 1; subCount[p.sub] = sc + 1; out.push(p.key);
    });
    s.rev = out; s.wk = weekly && out.length > 0;
    if (s.wk) S.wk = { last: today() };
    P.save();
    return out;
  }

  function celebration() {
    var s = S.sess, id = s.unit, m = u(id);
    var okQ = (s.qs || []).filter(function (k) { var it = qByKey(k); return it && s.ans[k] === it.q.a; }).length;
    var nq = (s.qs || []).length;
    var okR = (s.rev || []).filter(function (k) { var it = qByKey(k); return it && s.revAns[k] === it.q.a; }).length;
    var h = '<section class="card hero celebrate" aria-live="polite"><div class="kicker">جلسة اليوم</div>';
    h += '<h1 class="title" style="color:var(--ok)">خلصت جلسة اليوم ✓<span class="ar">٢٠ دقيقة وخلاص. بكرة نكمل.</span></h1>';
    if (!nq) h += '<p class="small muted">المحاضرة دي مفيش أسئلة لها لسه — اتحسبت «مقروءة».</p>';
    else h += '<p>' + okQ + ' من ' + nq + ' صح' + ((s.rev || []).length ? ' · المراجعة ' + okR + ' من ' + (s.rev || []).length : '') + '</p>';
    if (eff(id) === 'mastered') h += '<p class="ok">المحاضرة بقت متقنة ✓ · ' + esc(subName(id)) + ': ' + masteredIn(byId(id).sub) + ' متقن من ' + subUnits(byId(id).sub).length + '</p>';
    else if (nq) h += '<p class="small muted">ناقصك ' + Math.max(0, need(nq) - okQ) + ' سؤال للإتقان — عيد الأسئلة؟</p>';
    h += '<p>' + (S.streak.n > 1 ? 'السلسلة بقت ' + S.streak.n + ' 🔥' : 'أول يوم في سلسلة جديدة 🔥') + ' · أطول سلسلة: ' + (S.streak.best || 0) + '</p>';
    h += '<div class="btnrow"><a class="btn primary" href="#/">تمام</a><button class="btn ghost" data-sess="retry">عيد الأسئلة</button><a class="btn ghost" href="#/lecture/' + id + '">شوف اللي كسبته</a></div></section>';
    return h;
  }

  /* ---------- events ---------- */
  var orig = P.afterRender;
  P.afterRender = function (parts) {
    if (orig) orig(parts);
    var app = document.getElementById('app');
    if (!parts[0] || parts[0] === 'home') {
      var bb = app.querySelector('[data-sess="bridge"]');
      if (bb) bb.addEventListener('click', function () {
        var t = today(), uid = pickUnit();
        S.sess = { date: t, step: 'review', unit: uid, qs: [], rev: null, ans: {}, revAns: {}, think: '', i: 0, revI: 0, bridge: true };
        S.sess.rev = pickReview();
        P.save(); location.hash = '#/session'; P.route();
      });
      return;
    }
    if (parts[0] !== 'session') return;
    var s = ensureSess();
    function rerender() { P.route(); }
    function on(sel, fn) { var b = app.querySelector(sel); if (b) b.addEventListener('click', fn); }
    Array.prototype.forEach.call(app.querySelectorAll('[data-opt]'), function (b) {
      b.addEventListener('click', function () {
        var j = +b.getAttribute('data-opt');
        var list = s.step === 'quiz' ? s.qs : s.rev;
        var ptr = s.step === 'quiz' ? (s.i || 0) : (s.revI || 0);
        var key = list[ptr];
        var it = qByKey(key); if (!it) return;
        var map = s.step === 'quiz' ? s.ans : s.revAns;
        map[key] = j;
        var ok = j === it.q.a;
        var st = S.q[key] || { ok: 0, bad: 0 };
        if (ok) st.ok = (st.ok || 0) + 1; else st.bad = (st.bad || 0) + 1;
        st.last = today(); S.q[key] = st;
        ev('answer', { ok: ok, unit: it.unit });
        P.save(); rerender();
      });
    });
    on('[data-sess="toquiz"]', function () {
      var m = u(s.unit); if (m.st === 'new') m.st = 'watched';
      if (!m.seen) m.seen = today();
      s.step = 'quiz'; ev('step_done', { step: 'lecture' }); P.save(); rerender();
    });
    on('[data-sess="watch"]', function () {
      var m = u(s.unit); m.st = m.st === 'mastered' ? 'mastered' : 'watched'; m.seen = today(); S.done[s.unit] = today();
      s.step = 'quiz'; ev('step_done', { step: 'lecture' }); P.save(); rerender();
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-qhint]'), function (b) {
      b.addEventListener('click', function () {
        var d = document.getElementById('qHint');
        if (d) d.style.display = 'block';
        b.style.display = 'none';
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-rub]'), function (cb) {
      cb.addEventListener('change', function () {
        var rr = S.thinkRub[s.unit] || (S.thinkRub[s.unit] = {});
        rr[cb.getAttribute('data-rub')] = !!cb.checked;
        rr.at = new Date().toISOString();
        P.save();
      });
    });
    on('[data-sess="next"]', function () {
      var list = s.step === 'quiz' ? s.qs : s.rev;
      if (s.step === 'quiz') {
        s.i = (s.i || 0) + 1;
        if (s.i >= (list || []).length) { finishQuiz(); s.step = 'think'; }
      } else {
        s.revI = (s.revI || 0) + 1;
        if (s.revI >= (list || []).length) { complete(); }
      }
      P.save(); rerender();
    });
    on('[data-sess="bridge"]', function () {
      var t = today(), uid = pickUnit();
      S.sess = { date: t, step: 'review', unit: uid, qs: [], rev: null, ans: {}, revAns: {}, think: '', i: 0, revI: 0, bridge: true };
      S.sess.rev = pickReview();
      P.save(); location.hash = '#/session'; P.route();
    });
    on('[data-sess="retry"]', function () {
      s.ans = {}; s.i = 0; s.step = 'quiz'; s.qs = sessionQs(s.unit); P.save(); rerender();
    });
    on('[data-sess="tothink"]', function () { finishQuiz(); s.step = 'think'; P.save(); rerender(); });
    on('[data-sess="toreview"]', function () { s.step = 'review'; ev('step_done', { step: 'think' }); P.save(); rerender(); });
    on('[data-loadvid]', function () {
      var box = document.getElementById('vidBox'); if (!box) return;
      var v = box.getAttribute('data-vid');
      box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v + '?rel=0&autoplay=1" title="" allowfullscreen></iframe>';
    });
    on('[data-sess="finish"]', function () { finishQuiz(); complete(); rerender(); });
    on('[data-sess="model"]', function () {
      var box = document.getElementById('modelBox'); if (!box) return;
      var alt = ((P.bank2 && P.bank2[s.unit]) || []).filter(function (x) { return x.t === 'short'; })[0];
      var body = '';
      if (alt) { body = '<p class="small">' + esc(alt.model || '') + '</p><ul>' + (alt.ms || []).map(function (m) { return '<li class="small">' + esc(m) + '</li>'; }).join('') + '</ul>'; }
      else { var L = P.lectures[s.unit] || {}; body = '<p class="small muted">قارن بملخص المحاضرة:</p><ul>' + ((L.s && L.s.ar) || []).map(function (b) { return '<li class="small">' + esc(b.h) + '</li>'; }).join('') + '</ul>'; }
      box.innerHTML = '<div class="card tight">' + body + '</div>';
    });
    Array.prototype.forEach.call(app.querySelectorAll('[data-pick]'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-pick');
        var t = today();
        S.sess = { date: t, step: 'lecture', unit: id, qs: sessionQs(id), rev: null, ans: {}, revAns: {}, think: '', startedAt: new Date().toISOString() };
        ev('session_start', { unit: id });
        P.save();
        location.hash = '#/session';
        P.route();
      });
    });
    var ta = document.getElementById('sessThink');
    if (ta) {
      var tmr = null;
      ta.addEventListener('input', function () {
        clearTimeout(tmr);
        tmr = setTimeout(function () { s.think = ta.value; S.think[s.unit] = ta.value; P.save(); }, 800);
      });
    }
  };

  function finishQuiz() {
    var s = S.sess, id = s.unit, n = (s.qs || []).length;
    if (!n) { var m0 = u(id); if (m0.st !== 'mastered') m0.st = 'read'; if (!m0.seen) m0.seen = today(); P.save(); return; }
    var ok = (s.qs || []).filter(function (k) { var it = qByKey(k); return it && s.ans[k] === it.q.a; }).length;
    var m = u(id);
    m.last = ok; m.n = n; m.tries = (m.tries || 0) + 1;
    m.best = Math.max(m.best || 0, ok);
    if (m.best >= need(n)) { m.st = 'mastered'; m.at = new Date().toISOString(); }
    else if (m.st !== 'mastered') m.st = 'practiced';
    if (!m.seen) m.seen = today();
    P.save();
  }
  function complete() {
    var s = S.sess;
    if (s.step === 'done') return;
    var nq = (s.qs || []).length;
    s.step = 'done'; s.doneAt = new Date().toISOString();
    if (!nq && !s.bridge) { P.save(); return; }   /* a lecture with no questions earns no streak */
    if (s.bridge) {
      S.streak.n = (S.streak.n || 0) + 1;
      S.streak.last = today();
      S.streak.best = Math.max(S.streak.best || 0, S.streak.n);
      S.streak.bridge = { usedOn: today(), day: today() };
      P.save();
      ev('bridge_used', {});
      return;
    }
    bumpStreak();
    ev('session_done', { unit: s.unit });
    P.save();
  }

  /* internal hooks for the 4C protection tests */
  P.__t = { bumpStreak: bumpStreak, complete: complete, pickUnit: pickUnit, todaySubject: todaySubject, weekPlan: weekPlan, finishQuiz: finishQuiz, qList: qList };

  try {
    if (P.subjects && P.subjects.length) {
      var ordered = orderedSubjects();
      P.subjects.length = 0;
      ordered.forEach(function (x) { P.subjects.push(x); });
    }
  } catch (e) {}

  /* expose for tests */
  P.effMastered = eff; P.decayDays = DECAY_DAYS;
  P.session = { need: need, sessionQs: sessionQs, pickReview: pickReview, masteredAll: masteredAll, masteredIn: masteredIn, eff: eff };
})();
