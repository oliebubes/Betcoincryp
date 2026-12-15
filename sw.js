// BETCRYPTO web push helper. The browser runs this in the background to show a notification,
// even when the site is closed. It must sit in the same folder as index.html.
self.addEventListener('install', function (event) { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { body: event.data ? event.data.text() : '' }; }
  var title = data.title || 'BETCRYPTO';
  event.waitUntil(self.registration.showNotification(title, { body: data.body || '', tag: data.tag || 'betcrypto', data: { url: data.url || './' } }));
});
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if ('focus' in list[i]) return list[i].focus(); }
    return self.clients.openWindow(url);
  }));
});

self.addEventListener('fetch', function (event) { /* pass-through: the site always loads from the network */ });
