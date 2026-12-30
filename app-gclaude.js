/* Phoenix Academy - General Claude add-on: home card + wording tweak. */
(function () {
  'use strict';
  var P = window.PX; if (!P) return;
  var esc = P.esc;

  function units() { return (P.plan.units || []).filter(function (u) { return u.sub === 'gclaude'; }); }
  function done() { var n = 0; units().forEach(function (u) { if (P.S.done[u.id]) n++; }); return n; }
  function next() {
    var l = units();
    for (var i = 0; i < l.length; i++) { if (!P.S.done[l[i].id]) return l[i]; }
    return l[0] || null;
  }
  function titleOf(u) { var L = P.lectures && P.lectures[u.id]; return (L && L.t) || u.t || { en: u.id, ar: u.id }; }

  function card() {
    var u = next(); if (!u) return;
    var t = titleOf(u), n = units().length, d = done();
    var box = document.createElement('section');
    box.className = 'card hero accent-gclaude';
    box.innerHTML =
      '<div class="kicker">General Claude · وحدة النهاردة</div>' +
      '<h1 class="title ltr" style="font-size:19px">' + esc(t.en) + '<span class="ar">' + esc(t.ar) + '</span></h1>' +
      '<div class="meta"><span class="tag"><span class="ratio">' + d + ' / ' + n + '</span> وحدة</span><span class="tag">' + u.mins + ' دقيقة</span><span class="tag">من Claude Academy</span></div>' +
      '<div class="btnrow"><a class="btn primary" href="#/lecture/' + u.id + '">افتح وحدة النهاردة</a>' +
      '<a class="btn ghost" href="#/subject/gclaude">كل وحدات كلود</a></div>';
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
      var u = (P.plan.units || []).filter(function (x) { return x.id === parts[1]; })[0];
      if (!u || u.sub !== 'gclaude') return;
      Array.prototype.forEach.call(document.querySelectorAll('.card'), function (sec) {
        var h2 = sec.querySelector('h2');
        if (h2 && /Equations to know/i.test(h2.textContent)) {
          h2.textContent = 'Rules to apply';
          var en = sec.querySelector('.en');
          if (en) en.textContent = 'قواعد تحفظها';
        }
      });
    }
    /* home is the daily session screen; the General Claude card lives on #/subjects */
  };
})();
