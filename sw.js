'use strict';
const CACHE = 'thokimduong-v156';
const CORE = [
  './',
  'index.html',
  'luan-giai.html',
  'xin-xam.html',
  'the-tu-phu.html',
  'tkd-mobile-v60.css', 'tkd-mucluc.js',
  'tp-may.webp',
  'tkd-footer.css',
  'tkd-footer.js',
  'tkd-mobile-v59.css',
  'tkd-nam.js', 'tkd-battu.js', 'assets/trong-dong.svg',
  'tkd-engine-23.js',
  'tkd-loikhuyen.js', 'tkd-anh.js', 'img/tu-phu/08.jpg', 'img/tu-phu/23.jpg',
  'qr-donate-bidv.jpg',
  'phuoc-story.jpg',
  'logo-luc-ma-moi.png',
  'favicon.png',
  'tra-cuu.html',
  'og-image.jpg',
  '404.html'
];

self.addEventListener('install', e => {
  // tải thiếu file thì không nhận bản mới, giữ bản cũ đang chạy tốt
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('thokimduong-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;

  const isHtml = e.request.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('.html');

  // HTML: ưu tiên lấy bản mới từ mạng (Network-First) để không bị kẹt giao diện cũ
  if (isHtml) {
    e.respondWith(
      fetch(e.request, { cache: 'no-store' })
        .then(res => {
          if (res.ok && res.type === 'basic') {
            const clone = res.clone();
            caches.open(CACHE).then(c => c.put(e.request, clone));
          }
          return res;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }

  // CSS/JS/ảnh: trả nhanh từ cache nhưng vẫn cập nhật nền
  e.respondWith(
    caches.match(e.request).then(cached => {
      const fresh = fetch(e.request).then(res => {
        if (res.ok && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || fresh;
    })
  );
});
