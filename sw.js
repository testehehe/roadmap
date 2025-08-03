self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('ghost-hacker-v1').then((cache) => {
      return cache.addAll([
        '/index.html',
        '/manifest.json',
        'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
        'https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;700&display=swap',
        'https://via.placeholder.com/180x180.png?text=GH'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});