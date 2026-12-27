self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate")e.respondWith(fetch(e.request).catch(()=>new Response("<meta charset=utf-8><p>Offline. Check your internet and reload.",{headers:{"Content-Type":"text/html"}})))});
