// SY Book Notes の通知係（ver1.6）
// 受け取り（GAS）→ Firebase から届いた知らせを、iPhoneの通知として出します。
// 通知を押すと、SY Book Notes アプリを開きます。
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  var p = {};
  try { p = e.data ? e.data.json() : {}; } catch (x) { p = { data: { body: e.data ? e.data.text() : '' } }; }
  var d = p.data || p.notification || {};
  var title = d.title || 'SY Book Notes';
  // iPhoneでは、知らせが届いたら必ず通知を出す（出さないと通知が止められるため）
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: 'sybn',
    data: { link: d.link || './' }
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var link = (e.notification.data && e.notification.data.link) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if ('focus' in list[i]) return list[i].focus();
    }
    return self.clients.openWindow(link);
  }));
});
