/* App nhân viên đã chuyển sang https://staff.yumebeautyspa.com – service worker cũ tự gỡ (bản 33). */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return /^yume-staff/.test(k); }).map(function (k) { return caches.delete(k); })); })
  .then(function () { return self.registration.unregister(); }).then(function () { return self.clients.matchAll(); })
  .then(function (cs) { cs.forEach(function (c) { try { c.navigate(c.url); } catch (x) {} }); })); });
