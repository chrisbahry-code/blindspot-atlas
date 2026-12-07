/* Blindspot Atlas offline cache. The cache name changes with every release, so a new deploy replaces the old files. */
var CACHE = 'blindspot-0.15-b1f693a36a3a', FILES = ["./", "app.css", "app.js", "build.js", "data.js", "extras.js", "icon-192.png", "icon-512.png", "index.html", "lib/OrbitControls.js", "lib/fonts.css", "lib/fonts/dotgothic16-400.woff2", "lib/fonts/space-mono-400.woff2", "lib/fonts/space-mono-700.woff2", "lib/three.min.js", "manifest.webmanifest", "recall.js", "recall2.js", "recall3.js"];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || fetch(e.request); }));
});
