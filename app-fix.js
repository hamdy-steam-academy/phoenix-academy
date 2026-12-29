/* Phoenix Academy — option shuffle for every practice and bank MCQ.
   Deterministic per unit + question, so the order is stable across reloads and
   saved answers keep pointing at the same option. Fixes answer keys that were
   all "A" in some subjects. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleQ(q, seed) {
    if (!q || !q.o || !q.o.length || q.a == null) return;
    var n = q.o.length;
    if (n < 2) return;
    var r = rng(seed), idx = [], i;
    for (i = 0; i < n; i++) idx.push(i);
    for (i = n - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var t = idx[i]; idx[i] = idx[j]; idx[j] = t;
    }
    var opts = [], newA = 0;
    for (i = 0; i < n; i++) {
      opts.push(q.o[idx[i]]);
      if (idx[i] === q.a) newA = i;
    }
    q.o = opts; q.a = newA;
  }

  if (P.viewBank) {
    var ob = P.viewBank;
    P.viewBank = function (id) {
      if (!id) {
        return '<section class="card"><div class="kicker">Question bank</div><h1 class="title">\u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629<span class="ar">\u0627\u062e\u062a\u0627\u0631 \u0648\u062d\u062f\u0629 \u0645\u0646 \u0627\u0644\u0645\u0627\u062f\u0629</span></h1><p class="small muted">\u0627\u0641\u062a\u062d \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629 \u0648\u0645\u0646\u0647\u0627 \u0632\u0631 \u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629.</p><a class="btn primary" href="#/">\u0627\u0644\u0645\u0648\u0627\u062f</a></section>';
      }
      return ob(id);
    };
  }

  var units = (P.plan && P.plan.units) || [];
  var changed = 0;
  units.forEach(function (u, ui) {
    var L = P.lectures && P.lectures[u.id];
    if (L && L.pr) {
      L.pr.forEach(function (q, i) { shuffleQ(q, hash(u.id + '|pr|' + i)); changed++; });
    }
    var B = P.bank2 && P.bank2[u.id];
    if (B) {
      B.forEach(function (q, i) {
        if (q && q.t === 'mcq') { shuffleQ(q, hash(u.id + '|bank|' + i)); changed++; }
      });
    }
  });

  /* ---------- round-3 fixes ---------- */
  var orig = P.afterRender;
  P.afterRender = function (parts) {
    if (orig) orig(parts);
    var k = parts[0];
    /* watch button also counts as done */
    if (k === 'lecture') {
      var id = parts[1], btn = document.getElementById('watchBtn');
      if (btn) btn.addEventListener('click', function () {
        if (!P.S.done[id]) { P.S.done[id] = P.todayISO(); P.save(); P.touchStreak(); }
        var d = document.getElementById('markDone');
        if (d) d.textContent = '\u2713 \u062e\u0644\u0651\u0635\u062a';
      });
    }
    /* hide empty "coming soon" subject cards */
    if (k === 'home') {
      Array.prototype.forEach.call(document.querySelectorAll('.subcard.soon'), function (c) {
        if (/0 \u0645\u062d\u0627\u0636\u0631\u0629/.test(c.textContent)) c.style.display = 'none';
      });
    }
  };

  P.shuffleReport = { questions: changed };
})();
