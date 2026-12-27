// Only the public application shell and on-demand, content-addressed weights.
// Never store a user's images, downloads, requests to other sites or query strings.
const root = new URL(self.registration.scope);
const prefix = 'mono-studio:' + root.pathname + ':';
const shell = prefix + '4dbe43313e3a';
const weights = prefix + 'weights';
const paths = ['index.html','mono.svg','licenses.txt'];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache=await caches.open(shell);
  await cache.addAll(paths.map(name=>new Request(new URL(name,root),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for (const key of await caches.keys()) {
    if(key.startsWith(prefix) && key!==weights && key!==shell) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request,u=new URL(req.url);
  if(req.method!=='GET'||u.search||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
  const name=u.pathname.slice(root.pathname.length)||'index.html';
  if(paths.includes(name)){
    const key=new URL(name,root).href;
    event.respondWith(fetch(req).then(r=>r.status>=500?Promise.reject():r)
      .catch(async()=>await caches.match(key,{cacheName:shell})||Response.error()));
  } else if(/^models\/[0-9a-f]{64}\.bin$/.test(name)){
    event.respondWith((async()=>{
      const cache=await caches.open(weights).catch(()=>null);
      const hit=await cache?.match(req);
      if(hit)return hit;
      const response=await fetch(req);
      if(cache && response.status===200) await cache.put(req,response.clone()).catch(()=>{});
      return response;
    })());
  }
});
