// เฮงเล้ง ลงเวลา: service worker
// ดึงจากเน็ตก่อนเสมอ (ได้เวอร์ชันล่าสุดทุกครั้งที่มีเน็ต) ใช้ของที่เก็บไว้เฉพาะตอนไม่มีเน็ต
// ไม่ยุ่งกับการส่งข้อมูลไปเซิร์ฟเวอร์ (Apps Script อยู่คนละโดเมน)
const CACHE = 'hl-shell-v2';
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, {cache: 'no-store'}).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
});
