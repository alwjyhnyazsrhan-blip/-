// Service Worker for Kings of the Deep (ملوك الأعماق)
// Lightweight static-asset caching + Web Push (VAPID) notifications
// Never intercepts /api/*, Supabase, Firebase Auth, or HTML navigation requests.
/* eslint-disable no-undef */

const CACHE_NAME = 'king-of-deep-static-v5';
const VIDEO_CACHE_NAME = 'king-of-deep-bg-video-v2';
const BG_VIDEO_URL = '/background_video.mp4?v=2';

const CORE_STATIC_ASSETS = [
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-512-maskable.png',
  '/apple-touch-icon.png',
];

const STATIC_PATH_PREFIXES = [
  '/assets/',
  '/backgrounds/',
  '/fish/',
  '/ships/',
  '/icons/',
  '/images/',
  '/audio/',
];

const STATIC_EXTENSIONS = /\.(?:js|css|png|jpg|jpeg|webp|svg|ico|woff2?|mp3|wav)$/i;

function isSameOriginStaticAsset(url) {
  if (url.origin !== self.location.origin) {
    return false;
  }
  const pathname = url.pathname;
  if (
    pathname.startsWith('/api/') ||
    pathname === '/api' ||
    pathname.startsWith('/admin') ||
    pathname === '/sw.js' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml'
  ) {
    return false;
  }
  if (CORE_STATIC_ASSETS.includes(pathname)) {
    return true;
  }
  if (STATIC_PATH_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return true;
  }
  return STATIC_EXTENSIONS.test(pathname);
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    Promise.allSettled([
      caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_STATIC_ASSETS)),
      caches.open(VIDEO_CACHE_NAME).then((cache) =>
        cache.match(BG_VIDEO_URL).then((existing) => {
          if (existing) return;
          return fetch(BG_VIDEO_URL)
            .then((res) => {
              if (res && res.ok && res.status === 200) {
                return cache.put(BG_VIDEO_URL, res.clone());
              }
            })
            .catch(() => {});
        })
      ),
    ])
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME && key !== VIDEO_CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function serveCachedVideo(request) {
  const cache = await caches.open(VIDEO_CACHE_NAME);
  let cachedResponse = await cache.match(BG_VIDEO_URL);

  if (!cachedResponse) {
    try {
      const fullRes = await fetch(BG_VIDEO_URL);
      if (fullRes && fullRes.ok && fullRes.status === 200) {
        await cache.put(BG_VIDEO_URL, fullRes.clone());
        cachedResponse = fullRes;
      }
    } catch {
      return fetch(request);
    }
  }

  if (!cachedResponse) {
    return fetch(request);
  }

  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) {
    return cachedResponse.clone();
  }

  const arrayBuffer = await cachedResponse.clone().arrayBuffer();
  const totalBytes = arrayBuffer.byteLength;
  const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
  if (!match) {
    return new Response(arrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'video/mp4',
        'Content-Length': String(totalBytes),
        'Accept-Ranges': 'bytes',
      },
    });
  }

  const start = Math.min(Number(match[1]) || 0, Math.max(0, totalBytes - 1));
  const end = match[2] ? Math.min(Number(match[2]), totalBytes - 1) : totalBytes - 1;
  const chunk = arrayBuffer.slice(start, end + 1);

  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': 'video/mp4',
      'Content-Range': `bytes ${start}-${end}/${totalBytes}`,
      'Content-Length': String(chunk.byteLength),
      'Accept-Ranges': 'bytes',
    },
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Never intercept non-GET, HTML navigations, /api/*, or external requests (Supabase, Firebase, Auth)
  if (request.method !== 'GET' || request.mode === 'navigate') {
    return;
  }

  let reqUrl;
  try {
    reqUrl = new URL(request.url);
  } catch {
    return;
  }

  if (reqUrl.protocol !== 'http:' && reqUrl.protocol !== 'https:') {
    return;
  }

  if (
    reqUrl.hostname.includes('supabase.co') ||
    reqUrl.hostname.includes('supabase.in') ||
    reqUrl.pathname.startsWith('/api/') ||
    reqUrl.pathname === '/api'
  ) {
    return;
  }

  if (reqUrl.origin === self.location.origin && reqUrl.pathname === '/background_video.mp4') {
    event.respondWith(serveCachedVideo(request));
    return;
  }

  if (!isSameOriginStaticAsset(reqUrl)) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request);
      if (cached) {
        // Revalidate in background for mutable static assets
        event.waitUntil(
          fetch(request)
            .then((networkRes) => {
              if (networkRes && networkRes.ok && networkRes.status === 200) {
                return cache.put(request, networkRes.clone());
              }
            })
            .catch(() => {})
        );
        return cached;
      }

      const networkRes = await fetch(request);
      if (networkRes && networkRes.ok && networkRes.status === 200) {
        cache.put(request, networkRes.clone()).catch(() => {});
      }
      return networkRes;
    })
  );
});

// ============================================================================
// Standard Web Push API (VAPID) — Works even when the game is closed/background
// ============================================================================

function resolveSafeTargetUrl(rawUrl) {
  try {
    if (typeof rawUrl === 'string' && rawUrl.startsWith('/') && !rawUrl.startsWith('//')) {
      return new URL(rawUrl, self.location.origin).href;
    }
    if (typeof rawUrl === 'string') {
      const parsed = new URL(rawUrl);
      if (parsed.origin === self.location.origin) {
        return parsed.href;
      }
    }
  } catch {
    // Fallback to app root
  }
  return self.location.origin + '/';
}

const DEFAULT_PUSH_ICON = '/icon-192.png';
const DEFAULT_PUSH_BADGE = '/icon-192.png';

self.addEventListener('push', (event) => {
  if (!event.data) {
    return;
  }

  let payload = {};
  try {
    payload = event.data.json();
  } catch {
    const textBody = event.data.text();
    payload = {
      title: 'قام أحدهم بمهاجمة سفينتك',
      body: textBody || 'من ملوك الأعماق',
    };
  }

  const title =
    (typeof payload.title === 'string' && payload.title.trim()) ||
    'قام أحدهم بمهاجمة سفينتك';
  const body =
    (typeof payload.body === 'string' && payload.body.trim()) ||
    'من ملوك الأعماق';
  const icon =
    typeof payload.icon === 'string' && (payload.icon.startsWith('/') || payload.icon.startsWith('https://'))
      ? payload.icon
      : DEFAULT_PUSH_ICON;
  const badge =
    typeof payload.badge === 'string' && (payload.badge.startsWith('/') || payload.badge.startsWith('https://'))
      ? payload.badge
      : DEFAULT_PUSH_BADGE;
  const tag =
    (typeof payload.tag === 'string' && payload.tag.trim()) ||
    `kod-attack-${(payload.data && payload.data.eventType) || 'alert'}`;

  const notificationOptions = {
    body,
    icon,
    badge,
    tag,
    renotify: true,
    requireInteraction: false,
    dir: 'rtl',
    lang: 'ar',
    vibrate: [200, 100, 200],
    data: {
      url: resolveSafeTargetUrl(payload.url || (payload.data && payload.data.url) || '/'),
      eventId: (payload.data && payload.data.eventId) || payload.eventId || '',
      eventType: (payload.data && payload.data.eventType) || payload.eventType || 'ATTACK',
      attackerId: (payload.data && payload.data.attackerId) || payload.attackerId || '',
      attackerName: (payload.data && payload.data.attackerName) || payload.attackerName || '',
      receivedAt: Date.now(),
    },
  };

  event.waitUntil(self.registration.showNotification(title, notificationOptions));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'dismiss') {
    return;
  }

  const notifData = event.notification.data || {};
  const targetUrl = resolveSafeTargetUrl(notifData.url || '/');

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.startsWith(self.location.origin) && 'focus' in client) {
          try {
            client.postMessage({
              type: 'NOTIFICATION_CLICKED',
              payload: notifData,
            });
          } catch {
            // Ignore postMessage failures
          }
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
