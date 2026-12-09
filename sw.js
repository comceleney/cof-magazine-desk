/* COF Production Desk service worker.
   Network-first so an edit deployed to Pages lands on the next load, with a
   cache fallback so the page works with no connection at all. Everything the
   page needs is in index.html, fonts included, so the whole app is ~250KB. */
var V = 'cof-desk-v15';
var ASSETS = ['./','./index.html','./favicon.svg','./favicon-32.png',
  './favicon-192.png','./favicon-512.png','./apple-touch-icon.png','./site.webmanifest'];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(V).then(function(c){ return c.addAll(ASSETS); })
      .catch(function(){})
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){ return k===V ? null : caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(function(res){
      var copy = res.clone();
      caches.open(V).then(function(c){ c.put(req, copy); }).catch(function(){});
      return res;
    }).catch(function(){
      return caches.match(req).then(function(hit){
        return hit || caches.match('./index.html');
      });
    })
  );
});
