// Public application shell, product thumbnails and content-addressed weights.
// Never store a user's images, downloads, requests to other sites or query strings.
const root = new URL(self.registration.scope);
const prefix = 'mono-studio:' + root.pathname + ':';
const shell = prefix + 'f0220af6c9b21533';
const weights = prefix + 'weights';
const demo = {"bag.webp":"801d9f895b0de1a2275ec3d889d260884760272496dc871cfa5c8f892876c60b","jeans.webp":"c03bbf7d8519e6718bedcd298e7c525894d186e70602d4bbe03e2c89791a600f","keys.webp":"1e3090d8a544a47c5b5698f04aff02e7c02f6cb4bae3519401c7d8558bd4b69d","corgi.webp":"86086be09dbde73a3cdb251cae70b4b92f6a126d46e55c3ff88acf3f10740282","corgi.bin":"7206c5f48cba92a1f170baecaaef026bae4a0f83bef940ef8f31ab5cc4f59af2"};
const paths = ['index.html','benchmarks.html',...Object.keys(demo),'mono.svg','licenses.txt'];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache=await caches.open(shell);
  // A stale CDN edge must not replace the last known working offline copy.
  await Promise.all(paths.map(async name=>{
    const url=new URL(name,root);
    const response=demo[name] ? await fetch(url,{cache:'force-cache'}) :
      await fetch(url.href+'?release=f0220af6c9b21533',{cache:'no-store'});
    if(!response.ok) throw Error('Incomplete release');
    if(name==='index.html' && !(await response.clone().text()).includes('name="mono-build" content="f0220af6c9b21533"'))
      throw Error('Mismatched release');
    if(demo[name] || name==='benchmarks.html'){
      const hash=await crypto.subtle.digest("SHA-256",await response.clone().arrayBuffer());
      const hex=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
      if(hex!==(demo[name] || '5ca3a440194fd7ce049b783c266c104a19c56b3f867a3aaac3d79749c8bc0389'))throw Error('Mismatched asset');
    }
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
    if(demo[name]){
      event.respondWith(caches.match(key,{cacheName:shell}).then(hit=>hit || fetch(req)));
      return;
    }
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
    // Stream the first response straight to the editor. Waiting for the
    // entire cache write hides network progress on slow connections.
    let write;
    const model=(async()=>{
      const cache=await caches.open(weights).catch(()=>null);
      const hit=await cache?.match(req).catch(()=>null);
      if(hit)return hit;
      const response=await fetch(req);
      if(cache && response.status===200) write=cache.put(req,response.clone()).catch(()=>{});
      return response;
    })();
    event.respondWith(model);
    event.waitUntil(model.then(()=>write,()=>{}));
  }
});
