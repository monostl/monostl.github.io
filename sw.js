// Public application shell, product thumbnails and content-addressed weights.
// Never store a user's images, downloads, requests to other sites or query strings.
const root = new URL(self.registration.scope);
const prefix = 'mono-studio:' + root.pathname + ':';
const shell = prefix + '5ec92f7dff81f389';
const weights = prefix + 'weights';
const paths = ['index.html','mono.svg','licenses.txt'];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache=await caches.open(shell);
  // A stale CDN edge must not replace the last known working offline copy.
  await Promise.all(paths.map(async name=>{
    const url=new URL(name,root);
    const response=await fetch(url.href+'?release=5ec92f7dff81f389',{cache:'no-store'});
    if(!response.ok) throw Error('Incomplete release');
    if(name==='index.html' && !(await response.clone().text()).includes('name="mono-build" content="5ec92f7dff81f389"'))
      throw Error('Mismatched release');
    await cache.put(url,response);
  }));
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
    event.respondWith(fetch(req,{cache:'no-cache'}).then(r=>!r.ok?Promise.reject():r)
      .catch(async()=>await caches.match(key,{cacheName:shell})||Response.error()));
  } else if(/^reels\/(?:[A-Z]{2})?\d{5}\.avif$/.test(name)){
    event.respondWith((async()=>{
      const cache=await caches.open(shell);
      const hit=await cache.match(req);
      if(hit)return hit;
      const response=await fetch(req,{cache:'no-cache'});
      if(response.ok && response.headers.get('content-type')?.startsWith('image/'))
        await cache.put(req,response.clone()).catch(()=>{});
      return response;
    })());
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
