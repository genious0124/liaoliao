// 愛情小窩：負責推播通知；打開 App 時先問伺服器有沒有新版（沒變就用手機裡的，有新版才下載；沒網路用上次的備份）
const SHELL = 'shell-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.mode !== 'navigate') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      /* 條件式請求：App 沒更新時伺服器只回「沒變」（幾百 bytes），直接用手機裡的那份；有更新才下載新版 */
      const res = await fetch(u.origin + u.pathname + u.search, { cache: 'no-cache', credentials: 'same-origin' });
      if (res.redirected) return fetch(r);
      if (res.ok) { const c = await caches.open(SHELL); c.put(u.origin + u.pathname, res.clone()).catch(() => {}); }
      return res;
    } catch {
      const c = await caches.open(SHELL); const hit = await c.match(u.origin + u.pathname);
      return hit || fetch(r);
    }
  })());
});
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
