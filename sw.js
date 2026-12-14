// BringMe.Store service worker (index v23.1). The page has always registered /sw.js, but the file was missing, so every
// visit logged a 404. This one caches nothing on purpose: there is no fetch handler, so every request goes to the network
// as before and a new index.html shows up as soon as Cloudflare is purged. It is the place for push notifications later.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(event){ event.waitUntil(self.clients.claim()); });
