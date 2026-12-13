const CACHE_NAME = 'hybrid-training-v6';
const APP_FILES = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest', './icon.svg', './images/ab_wheel.jpg', './images/bench_press.jpg', './images/bird_dog.jpg', './images/box_squat.jpg', './images/calf_raise.jpg', './images/captains_chair_knee_raise.svg', './images/chest_row.jpg', './images/chest_supported_row.jpg', './images/deadbug.jpg', './images/external_rotation.svg', './images/fly.jpg', './images/goblet_squat.jpg', './images/hammer_curl.jpg', './images/hip_thrust.jpg', './images/incline_curl.jpg', './images/incline_curl_extra.jpg', './images/incline_press.jpg', './images/lateral_raise.jpg', './images/leg_curl.jpg', './images/leg_raise.jpg', './images/overhead_extension.jpg', './images/pulldown.jpg', './images/pullup.jpg', './images/pullup_hang.jpg', './images/pullup_top.jpg', './images/rdl.jpg', './images/rdl_extra.jpg', './images/rear_delt_raise.jpg', './images/reverse_crunch.jpg', './images/row.jpg', './images/shoulder_press.jpg', './images/side_plank.jpg', './images/straight_leg_raise.jpg', './images/suitcase_carry.jpg', './images/weighted_crunch.jpg'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match('./index.html')))
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
    for (const client of clientList) {
      if ('focus' in client) return client.focus();
    }
    if (clients.openWindow) return clients.openWindow('./index.html');
  }));
});
