/* Cyber Heroes Academy — public single-file site service worker (v9.2.0). Caches only the files that exist in the public repo, so the app can install and open offline. It never contacts any other site (same-origin GET only). IMPORTANT: bump the CACHE name on every app update, or browsers keep serving the old cached copy. */
var CACHE = 'cyberheroes-public-v9.2.0';
var FILES = ['CyberHeroes_MOBILE.html', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-192-maskable.png', 'icon-512-maskable.png'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k.indexOf('cyberheroes-') === 0 && k !== CACHE; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(r, { ignoreSearch: true }).then(function(hit){
      return hit || fetch(r).then(function(res){ if (res && res.ok && res.type === 'basic') c.put(r, res.clone()); return res; });
    });
  }));
});
