/* Phoenix Academy \u2014 offline shell. Cache-first for the app shell, network-first for data. */
var CACHE='phoenix-v1';
var SHELL=['./','./index.html','./styles.css','./data.js','./app.js','./app2.js','./app3.js','./manifest.webmanifest','./img/hall.webp'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL).catch(function(){}); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);})); }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET' || u.origin!==location.origin) return;
  if(/\.pdf$/.test(u.pathname)) return; /* let PDFs go to the network */
  e.respondWith(
    caches.match(e.request).then(function(hit){
      var net=fetch(e.request).then(function(res){
        if(res && res.ok){ var cp=res.clone(); caches.open(CACHE).then(function(c){ c.put(e.request,cp); }); }
        return res;
      }).catch(function(){ return hit; });
      return hit || net;
    })
  );
});
