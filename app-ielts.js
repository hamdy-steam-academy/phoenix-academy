/* Phoenix Academy - IELTS add-on: timed writing pad, daily IELTS card, wording tweaks. */
(function () {
  'use strict';
  var P = window.PX;
  if (!P) return;
  var esc = P.esc;

  function isIelts(id) {
    var u = (P.plan.units || []).filter(function (x) { return x.id === id; })[0];
    return !!(u && u.sub === 'ielts');
  }
  function ieltsUnits() {
    return (P.plan.units || []).filter(function (u) { return u.sub === 'ielts'; });
  }
  function doneCount() {
    var n = 0;
    ieltsUnits().forEach(function (u) { if (P.S.done[u.id]) n++; });
    return n;
  }
  function nextUnit() {
    var list = ieltsUnits();
    for (var i = 0; i < list.length; i++) { if (!P.S.done[list[i].id]) return list[i]; }
    return list[0] || null;
  }
  function titleOf(u) {
    var L = P.lectures && P.lectures[u.id];
    return (L && L.t) || u.t || { en: u.id, ar: u.id };
  }

  /* ---------- timed writing pad ---------- */
  function padHTML(id, w) {
    var saved = (P.S.ieltsW && P.S.ieltsW[id]) || null;
    var official = w.mins >= 40 ? 250 : 150;
    var h = '';
    h += '<section class="card wp" id="writePad">';
    h += '<div class="sechead"><span class="bar"></span><div><h2>Writing pad</h2><div class="en">مؤقت وعدّاد كلمات ومعايير التقييم</div></div></div>';
    h += '<div class="wp-task"><div class="wp-k">TASK · ' + w.mins + ' min · ' + w.words + ' words</div>';
    h += '<div class="ltr wp-en">' + esc(w.prompt.en) + '</div>';
    h += '<div class="small muted wp-ar">' + esc(w.prompt.ar) + '</div></div>';
    h += '<div class="wp-bar"><div class="wp-clock" id="wpClock">' + pad2(w.mins * 60) + '</div>';
    h += '<button class="btn small primary" id="wpStart">ابدأ</button>';
    h += '<button class="btn small ghost" id="wpReset">تصفير</button>';
    h += '<div class="wp-count" id="wpCount"><span class="ratio">0 / ' + official + '</span> كلمة</div><span class="small muted">الهدف ' + w.words + '</span></div>';
    h += '<textarea id="wpText" rows="12" dir="ltr" placeholder="Write here...">' + esc(saved ? saved.text : '') + '</textarea>';
    h += '<div class="btnrow"><button class="btn small" id="wpSave">حفظ</button><span class="small muted" id="wpSaved">' + (saved ? 'محفوظ · ' + (saved.words || 0) + ' كلمة' : 'لسه مش محفوظ') + '</span></div>';
    h += '<div class="wp-crit"><b>معايير التقييم</b><ul>';
    (w.crit || []).forEach(function (c, i) {
      h += '<li><label><input type="checkbox" class="wpc" data-i="' + i + '"> <span class="ltr">' + esc(c.en) + '</span><span class="ar small">' + esc(c.ar) + '</span></label></li>';
    });
    h += '</ul></div></section>';
    return h;
  }
  function pad2(n) { n = Math.max(0, n | 0); return (n < 10 ? '0' : '') + n; }
  function clock(sec) { return pad2(Math.floor(sec / 60)) + ':' + pad2(sec % 60); }
  function words(s) { return (String(s || '').trim().match(/[^\s]+/g) || []).length; }

  function wirePad(id, w) {
    var box = document.getElementById('writePad'); if (!box) return;
    var clockEl = document.getElementById('wpClock'), countEl = document.getElementById('wpCount');
    var ta = document.getElementById('wpText'), startBtn = document.getElementById('wpStart');
    var official = w.mins >= 40 ? 250 : 150;
    var saved = (P.S.ieltsW && P.S.ieltsW[id]) || null;
    var used = saved && saved.used ? Math.min(saved.used, w.mins * 60) : 0;
    var left = w.mins * 60 - used, timer = null, running = false;

    function paint() {
      clockEl.textContent = clock(left);
      clockEl.className = 'wp-clock' + (left <= 60 ? ' low' : '');
      var n = words(ta.value);
      countEl.textContent = '\u2066' + n + ' / ' + official + '\u2069 كلمة';
      countEl.className = 'wp-count' + (n >= official ? ' ok' : '');
    }
    function tick() {
      left--;
      if (left <= 0) { left = 0; stop(); P.toast('الوقت خلص — سجّل اللي كتبته'); }
      paint();
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } running = false; startBtn.textContent = 'ابدأ'; }
    startBtn.addEventListener('click', function () {
      if (running) { stop(); return; }
      if (left <= 0) left = w.mins * 60;
      running = true; startBtn.textContent = 'وقّف';
      timer = setInterval(tick, 1000); paint();
    });
    document.getElementById('wpReset').addEventListener('click', function () {
      if (ta.value.trim() && !confirm('تصفير المؤقت والنص مع بعض؟')) return;
      stop(); left = w.mins * 60; ta.value = ''; paint();
      if (P.S.ieltsW) delete P.S.ieltsW[id]; P.save();
    });
    ta.addEventListener('input', paint);
    document.getElementById('wpSave').addEventListener('click', function () {
      if (!P.S.ieltsW) P.S.ieltsW = {};
      var n = words(ta.value);
      P.S.ieltsW[id] = { text: ta.value, words: n, at: P.todayISO(), used: w.mins * 60 - left };
      P.save();
      document.getElementById('wpSaved').textContent = 'محفوظ · ' + n + ' كلمة';
      P.toast(n >= official ? 'محفوظ ✓ (' + n + ' كلمة)' : 'محفوظ — الحد الرسمي ' + official + ' كلمة، وانت كتبت ' + n);
      if (n >= official) P.touchStreak();
    });
    paint();
  }

  /* ---------- home: IELTS unit of the day ---------- */
  function homeCard() {
    var u = nextUnit(); if (!u) return;
    var t = titleOf(u), list = ieltsUnits(), dn = doneCount();
    var box = document.createElement('section');
    box.className = 'card hero accent-ielts ielts-today';
    box.innerHTML =
      '<div class="kicker">IELTS · وحدة النهاردة</div>' +
      '<h1 class="title ltr" style="font-size:19px">' + esc(t.en) + '<span class="ar">' + esc(t.ar) + '</span></h1>' +
      '<div class="meta"><span class="tag"><span class="ratio">' + dn + ' / ' + list.length + '</span> وحدة</span><span class="tag">' + u.mins + ' دقيقة</span><span class="tag">30 دقيقة/يوم</span></div>' +
      '<div class="btnrow"><a class="btn primary" href="#/lecture/' + u.id + '">افتح وحدة النهاردة</a>' +
      '<a class="btn ghost" href="#/subject/ielts">كل وحدات الآيلتس</a></div>';
    var app = document.getElementById('app');
    var hero = app.querySelector('section.card.hero');
    if (hero && hero.parentNode === app) app.insertBefore(box, hero.nextSibling);
    else app.insertBefore(box, app.firstChild);
  }

  var orig = P.afterRender;
  P.afterRender = function (parts) {
    if (orig) orig(parts);
    var k = parts[0];
    if (k === 'lecture') {
      var id = parts[1];
      if (!isIelts(id)) return;
      var tr = (P.try && P.try[id]) || null;
      /* wording: this subject has rules, not equations */
      Array.prototype.forEach.call(document.querySelectorAll('.card'), function (sec) {
        var h2 = sec.querySelector('h2');
        if (h2 && /Equations to know/i.test(h2.textContent)) {
          h2.textContent = 'Rules to apply';
          var en = sec.querySelector('.en');
          if (en) en.textContent = 'قواعد تحفظها';
        }
      });
      if (tr && tr.write) {
        var app = document.getElementById('app');
        var wrap = document.createElement('div');
        wrap.innerHTML = padHTML(id, tr.write);
        var node = wrap.firstChild;
        var anchor = null;
        Array.prototype.forEach.call(app.querySelectorAll('.card'), function (sec) {
          var h2 = sec.querySelector('h2');
          if (h2 && /المصدر/.test(h2.textContent)) anchor = sec;
        });
        if (anchor) app.insertBefore(node, anchor); else app.appendChild(node);
        wirePad(id, tr.write);
      }
    }
    /* home is the daily session screen now; the IELTS card is reachable from #/subjects */
  };
})();
