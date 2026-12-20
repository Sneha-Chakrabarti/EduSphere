/* YourEduSphere service worker.
   It only makes the site installable on the home screen.
   It never stores pages, PDFs, logins or payment data: every request goes straight to the network. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request));
});
