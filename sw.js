const C='reader-v2',P='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const FILES=['./','manifest.json','icon-192.png','icon-512.png',P+'pdf.min.js',P+'pdf.worker.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.pathname.endsWith('/share-target')){
    e.respondWith((async()=>{
      const f=(await e.request.formData()).get('file');
      if(f)await(await caches.open('shared')).put('file',new Response(f,{headers:{'x-name':encodeURIComponent(f.name)}}));
      return Response.redirect('./?shared=1',303);
    })());
    return;
  }
  e.respondWith(caches.match(e.request,{cacheName:C,ignoreSearch:u.origin===location.origin}).then(r=>r||fetch(e.request)));
});
