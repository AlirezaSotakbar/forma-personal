const CACHE_NAME = 'forma-shell-v12';
const CORE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './assets/exercises/biceps_curl.webp',
  './assets/exercises/dumbbell_bench_press.webp',
  './assets/exercises/glute_bridge.webp',
  './assets/exercises/goblet_squat.webp',
  './assets/exercises/lat_pulldown.webp',
  './assets/exercises/one_arm_dumbbell_row.webp',
  './assets/exercises/overhead_triceps_extension.webp',
  './assets/exercises/paired/biceps_curl_photo_anatomy.webp',
  './assets/exercises/paired/chin_tuck_photo_anatomy.webp',
  './assets/exercises/paired/dead_bug_photo_anatomy.webp',
  './assets/exercises/paired/dumbbell_bench_press_photo_anatomy.webp',
  './assets/exercises/paired/glute_bridge_corrective_photo_anatomy.webp',
  './assets/exercises/paired/goblet_squat_photo_anatomy.webp',
  './assets/exercises/paired/hip_flexor_stretch_photo_anatomy.webp',
  './assets/exercises/paired/lat_pulldown_photo_anatomy.webp',
  './assets/exercises/paired/pelvic_tilt_photo_anatomy.webp',
  './assets/exercises/paired/reverse_lunge_photo_anatomy.webp',
  './assets/exercises/paired/romanian_deadlift_photo_anatomy.webp',
  './assets/exercises/paired/seated_row_photo_anatomy.webp',
  './assets/exercises/paired/shoulder_press_photo_anatomy.webp',
  './assets/exercises/paired/squat_photo_anatomy.webp',
  './assets/exercises/paired/wall_slide_photo_anatomy.webp',
  './assets/exercises/pike_pushup.webp',
  './assets/exercises/plank.webp',
  './assets/exercises/prone_y_raise.webp',
  './assets/exercises/pushup.webp',
  './assets/exercises/reverse_lunge.webp',
  './assets/exercises/romanian_deadlift.webp',
  './assets/exercises/seated_row.webp',
  './assets/exercises/shoulder_press.webp',
  './assets/exercises/squat.webp',
  './assets/exercises/treadmill_walk.webp',
  './assets/exercises/triceps_pushdown.webp',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon.svg'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('forma-shell-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
