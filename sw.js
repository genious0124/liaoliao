// 愛情小窩：負責推播通知，不會快取任何檔案（所以更新 App 會立刻生效）
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  const title = d.title || '愛情小窩';
  const tag = String(d.tag || 'msg'), base = tag.replace(/-\d+$/, '');
  // 同一通來電只留最新一則通知
  const clearOld = base.startsWith('call-') ? self.registration.getNotifications().then(ns => ns.forEach(n => { if (String(n.tag || '').replace(/-\d+$/, '') === base) n.close(); })).catch(() => {}) : Promise.resolve();
  e.waitUntil(clearOld.then(() => Promise.all([
    self.registration.showNotification(title, { body: d.body || '你有一則新訊息', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || 'msg', renotify: true, vibrate: String(d.tag || '').startsWith('call-') ? [500, 300, 500, 300, 500, 300, 500] : [200, 100, 200], requireInteraction: String(d.tag || '').startsWith('call-'), data: { url: d.url || './' } }),
    d.badge && self.navigator && self.navigator.setAppBadge ? self.navigator.setAppBadge(d.badge).catch(() => {}) : Promise.resolve(),
  ])));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    if (cs.length) { cs[0].postMessage({ open: url }); return cs[0].focus(); }
    return self.clients.openWindow(url);
  }));
});
