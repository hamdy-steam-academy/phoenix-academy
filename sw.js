/* Phoenix Academy service worker - build-scoped cache, network-first for HTML and data. */
var BUILD = 'v208';
var CACHE = 'phoenix-' + BUILD;
var SHELL = ['./','./index.html','./styles.css','./app.js','./app2.js','./app3.js','./app4.js',
  './manifest.webmanifest','./img/icon-192.png','./img/icon-512.png','./img/chem.webp','./img/flame.webp',
  './img/chalk.webp','./img/galaxy.webp','./img/bio.webp','./img/hall.webp','./img/gsci.webp','./img/ai.webp'];
for (var i = 1; i <= 20; i++) SHELL.push('./data-' + ('0' + i).slice(-2) + '.js');
SHELL.push('./data-ai.js');
SHELL.push('./data-ielts.js');
SHELL.push('./data-gclaude.js');
SHELL.push('./data-teaching.js');
SHELL.push('./data-course.js');
SHELL.push('./app-course.js');
SHELL.push('./data-interview.js');
SHELL.push('./data-interview-2.js');
SHELL.push('./data-interview-3.js');
SHELL.push('./data-interview-bank.js');
SHELL.push('./app-interview.js');
SHELL.push('./app-hour.js');
SHELL.push('./app-plan.js');
SHELL.push('./app-ielts.js');
SHELL.push('./app-gclaude.js');
SHELL.push('./app-fix.js');
SHELL.push('./app-session.js');
SHELL.push('./app5.js');
SHELL.push('./app6.js');
SHELL.push('./bank2.js');
SHELL.push('./data-reading.js');

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) {
      return c.add(new Request(u, {cache: 'reload'})).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function netFirst(req, fallback) {
  return fetch(req, {cache: 'no-store'}).then(function (res) {
    if (res && res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); }
    return res;
  }).catch(function () { return fallback; });
}

self.addEventListener('fetch', function (e) {
  var req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.pdf$/.test(u.pathname)) return;
  var isHTML = req.mode === 'navigate' || /\/$|\/index\.html$/.test(u.pathname);
  var isData = /\/data-[a-z0-9-]+\.js$/.test(u.pathname) || /\/data\/.*\.js$/.test(u.pathname) || /\/app-[a-z0-9-]+\.js$/.test(u.pathname) || /\/app\d+\.js$/.test(u.pathname) || /\/bank\d+\.js$/.test(u.pathname);
  if (isHTML || isData) {
    e.respondWith(caches.match(req).then(function (hit) { return netFirst(req, hit); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (res && res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); }
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
