/* network-only worker: no fetch handler, so nothing is ever served from cache */
self.addEventListener('install',function(){self.skipWaiting();});
