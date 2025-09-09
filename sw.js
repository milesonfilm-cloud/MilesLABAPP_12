// sw.js

const CACHE_NAME = 'mileslab-offline-v49'; // Incremented version
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/index.tsx',
  '/manifest.json',
  '/logo.svg',
];

// On install, pre-cache the app shell
self.addEventListener('install', event => {
  console.log('Service Worker: Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Service Worker: Caching app shell');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// On activate, clean up old caches
self.addEventListener('activate', event => {
  console.log('Service Worker: Activating...');
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Service Worker: Deleting old cache', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

// On fetch, use a cache-first strategy
self.addEventListener('fetch', event => {
  // We only want to cache GET requests.
  if (event.request.method !== 'GET') {
    return;
  }
  
  event.respondWith(
    caches.open(CACHE_NAME).then(cache => {
      return cache.match(event.request)
        .then(response => {
          // Return cached response if found
          if (response) {
            // console.log('Service Worker: Serving from cache', event.request.url);
            return response;
          }

          // Otherwise, fetch from network
          // console.log('Service Worker: Fetching from network', event.request.url);
          return fetch(event.request).then(networkResponse => {
            // Check for a valid response to cache
            if (networkResponse && networkResponse.status === 200 && !event.request.url.startsWith('chrome-extension://')) {
              // console.log('Service Worker: Caching new resource', event.request.url);
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          }).catch(error => {
             console.error('Service Worker: Fetch failed.', error);
             // Optionally, return a fallback offline page here
          });
        });
    })
  );
});