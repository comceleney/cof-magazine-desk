/* Special Edition Desk service worker. A copy of the main desk's, scoped to
   /special-edition/ so its cache never mixes with the main desk's.
   Network-first so an edit deployed to Pages lands on the next load, with a
   cache fallback so the page works with no connection at all. Everything the
   page needs is in index.html, fonts included, so the whole app is ~250KB.

   Network-first was not enough on its own. GitHub Pages serves the page
   with a ten minute max-age, and a plain fetch() is allowed to answer out
   of the browser's own HTTP cache, so a reload inside that window handed
   back the previous deploy and the page looked like it had not shipped.
   The page and the manifest are therefore fetched with cache:'no-store',
   which skips that cache entirely. Fonts and icons still go through it,
   because they are the bytes worth reusing and they change with a name. */
var V = 'cof-desk-se26-v48';
function isShell(req){
  if(req.mode === 'navigate') return true;
  var p = new URL(req.url).pathname;
  return /\/(index\.html|site\.webmanifest)$/.test(p) || /\/$/.test(p);
}
var ASSETS = ['./','./index.html','./site.webmanifest','./favicon-cf.svg','./favicon-cf-32.png',
  './favicon-cf-192.png','./favicon-cf-512.png','./favicon-cf-maskable-512.png','./apple-touch-icon-cf.png','../lumi.png'];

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
    fetch(req, isShell(req) ? {cache:'no-store'} : {}).then(function(res){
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
