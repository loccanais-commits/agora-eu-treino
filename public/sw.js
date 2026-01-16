// Service Worker básico para PWA
// Este arquivo pode ser expandido para cache offline no futuro

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Por enquanto, apenas passa todas as requisições adiante
  event.respondWith(fetch(event.request));
});
