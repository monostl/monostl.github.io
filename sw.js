// Public application shell, product thumbnails and content-addressed weights.
// Never store a user's images, downloads, requests to other sites or query strings.
const root = new URL(self.registration.scope);
const prefix = 'mono-studio:' + root.pathname + ':';
const shell = prefix + 'a4c0f08a0892e0cb';
const weights = prefix + 'weights';
const demo = {"face-swatches.webp":"4c55e1578a9d429ed57a8a4a683fae56fe92473f0ee049fb57815bcc2c238c84","look189x0.webp":"710e710b1e5c82a0c1d234e05d897bd259d0b3479e6ae7af66453d5ace1ea363","look189x1.webp":"ede773c1d6fee3e54687251e65a4db13199443bd0fc35b6d5bde4be0738d8a08","look189x2.webp":"92c6af4da2cccde36b3164543500a40089ca3109bada59e7b01d24a6b73c2f84","look189x3.webp":"c732c28c6b5d95a06157db66a0cfe1e9e1f1f5659bf7d1ac225ee3dd30c48f59","look189x4.webp":"ad7b7300c461b6cdf4e5dbdf4ee1c33d8335c08ff4a9b86f4a329bbe142568d2","look189x5.webp":"9282fa90bd82116e7ca72556342135aadbd8a8826a132061e4a30ec4145c2dff","look189x6.webp":"b03c0cd14179ca550ac1f0785b19893fa46819a9ea6021b6715eb46cb03ed938","look189x7.webp":"470264f9008b84f9a5f883ae3a2311090dbf13f3917e9991d36b71601946e51c","look189x8.webp":"d479314dacaf05caedb88f2f08eca4508fab7e1d0946a7eff8af10fa043b55b9","look189x9.webp":"4b6eb4320a66dbdedcbcb08169b37fc4e180cf7279830559adf2a805efb4f944","look189x10.webp":"6ccd504ceee4aac90250b068ebbe5c402b87c804171b1e73907443289a407970","look189x11.webp":"fe816cf5498113d47752c84319e8ae2d9bddc82d636b222889e10c2a061d781e","look189x12.webp":"6fa288dff9cb695020bf104239f9f95b73211545258b3b61f35a74192b0f2256","bag.webp":"801d9f895b0de1a2275ec3d889d260884760272496dc871cfa5c8f892876c60b","jeans.webp":"c03bbf7d8519e6718bedcd298e7c525894d186e70602d4bbe03e2c89791a600f","keys.webp":"1e3090d8a544a47c5b5698f04aff02e7c02f6cb4bae3519401c7d8558bd4b69d","corgi.webp":"86086be09dbde73a3cdb251cae70b4b92f6a126d46e55c3ff88acf3f10740282","corgi.bin":"7206c5f48cba92a1f170baecaaef026bae4a0f83bef940ef8f31ab5cc4f59af2"};
const content = new Set(["blog/rubik.woff2","blog/style.css","blog/player.js","blog/index.html","blog/19.0.0/index.html","blog/faces.webp","blog/faces-detail.webp","blog/18.9.0/index.html","blog/looks.webp","blog/looks-detail.webp","blog/18.8.0/index.html","blog/wardrobe.webp","blog/wardrobe-detail.webp","blog/18.7.0/index.html","blog/strokeproof.webp","blog/strokeproof-detail.webp","blog/18.6.0/index.html","blog/pop.webp","blog/pop-detail.webp","blog/18.5.0/index.html","blog/people.webp","blog/people-detail.webp","blog/18.4.0/index.html","blog/detailstrip.webp","blog/detailstrip-detail.webp","blog/18.3.0/index.html","blog/toybox.webp","blog/toybox-detail.webp","blog/18.2.0/index.html","blog/layerstyle.webp","blog/layerstyle-detail.webp","blog/18.1.0/index.html","blog/facebrush.webp","blog/facebrush-detail.webp","blog/18.0.0/index.html","blog/quickstart.webp","blog/quickstart-detail.webp","blog/17.2.0/index.html","blog/stylestest.webp","blog/stylestest-detail.webp","blog/17.1.0/index.html","blog/facetile.webp","blog/facetile-detail.webp","blog/17.0.0/index.html","blog/printlive.webp","blog/printlive-detail.webp","blog/16.8.2/index.html","blog/snowphone.webp","blog/snowphone-detail.webp","blog/16.8.1/index.html","blog/paperbin.webp","blog/paperbin-detail.webp","blog/16.8.0/index.html","blog/mobile.webp","blog/mobile-detail.webp","blog/16.7.0/index.html","blog/spools.webp","blog/spools-detail.webp","blog/16.6.0/index.html","blog/cutlive.webp","blog/cutlive-detail.webp","blog/16.5.0/index.html","blog/feedbackthree.webp","blog/feedbackthree-detail.webp","blog/16.4.0/index.html","blog/strap.webp","blog/strap-detail.webp","blog/16.3.0/index.html","blog/paperpull.webp","blog/paperpull-detail.webp","blog/16.2.0/index.html","blog/fitting.webp","blog/fitting-detail.webp","blog/16.1.0/index.html","blog/bucket.webp","blog/bucket-detail.webp","blog/16.0.0/index.html","blog/birth.webp","blog/birth-detail.webp","blog/15.8.0/index.html","blog/tear.webp","blog/tear-detail.webp","blog/15.7.0/index.html","blog/gauge.webp","blog/gauge-detail.webp","blog/15.6.0/index.html","blog/receipts.webp","blog/receipts-detail.webp","blog/15.5.0/index.html","blog/shapes.webp","blog/shapes-detail.webp","blog/15.4.0/index.html","blog/pins.webp","blog/pins-detail.webp","blog/15.3.0/index.html","blog/motion.webp","blog/motion-detail.webp","blog/15.2.0/index.html","blog/attachments.webp","blog/attachments-detail.webp","blog/15.1.0/index.html","blog/feedback.webp","blog/feedback-detail.webp","blog/15.0.0/index.html","blog/welcome.webp","blog/welcome-detail.webp","blog/14.11.0/index.html","blog/colors.webp","blog/colors-detail.webp","blog/14.10.0/index.html","blog/versions.webp","blog/versions-detail.webp","blog/14.9.1/index.html","blog/palette.webp","blog/palette-detail.webp","blog/14.9.0/index.html","blog/paper.webp","blog/paper-detail.webp","blog/14.8.0/index.html","blog/shot.webp","blog/shot-detail.webp","blog/14.7.0/index.html","blog/projects.webp","blog/projects-detail.webp","blog/14.6.0/index.html","blog/print.webp","blog/print-detail.webp","blog/14.5.0/index.html","blog/base.webp","blog/base-detail.webp","blog/feed.xml","blog/move.js","sitemap.xml","guides/ridge.webp","guides/ridge-input.png","guides/corgi.webp","guides/dunes.webp","guides/dunes-input.png","guides/paw.webp","guides/paw-input.png","guides/balloon.webp","guides/balloon-input.png","guides/layers.webp","guides/beacon.webp","guides/beacon-input.png","guides/sail.webp","guides/sail-input.png","guides/style.css","robots.txt","ru/photo-to-stl/index.html","ru/keychain/index.html","ru/relief/index.html","ru/png-to-stl/index.html","en/photo-to-stl/index.html","en/keychain/index.html","es/foto-a-stl/index.html","pt/foto-para-stl/index.html"]);
const paths = ['mono.webmanifest','mono-192.png','mono-512.png','index.html',...Object.keys(demo),'mono.svg','licenses.txt'];
// Notify only editor windows that were already open when an upgrade began.
async function updateClients(){
  if(!self.registration.active)return [];
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const targets=windows.filter(client=>{
    const url=new URL(client.url);
    return url.pathname===root.pathname || url.pathname===root.pathname+'index.html';
  });
  for(const client of targets)client.postMessage({monoUpdate:{editor:'dad5ea50bb88825a',build:'a4c0f08a0892e0cb'}});
  return targets;
}
async function verify(bytes,expected){
  const hash=await crypto.subtle.digest('SHA-256',bytes);
  const hex=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
  if(hex!==expected)throw Error('Mismatched release');
}
async function checkPage(response,targets){
  // Count decoded bytes so compressed responses need no Content-Length.
  const bytes=new Uint8Array(3949292),reader=response.body.getReader();
  let received=0,last=0;
  while(true){
    const {value,done}=await reader.read();
    if(done)break;
    bytes.set(value,received);
    received+=value.length;
    const now=performance.now();
    if(now-last<150 && received<bytes.length)continue;
    last=now;
    for(const client of targets)client.postMessage({monoProgress:received/bytes.length});
  }
  await verify(bytes,'22ad0c25b180e7ff8faaf154a84a7f3affc9d99ea6a220676759b6fc299ea494');
}
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache=await caches.open(shell);
  const targets=await updateClients();
  // A stale CDN edge must not replace the last known working offline copy.
  await Promise.all(paths.map(async name=>{
    const url=new URL(name,root);
    const response=demo[name] ? await fetch(url,{cache:'force-cache'}) :
      await fetch(url.href+'?release=a4c0f08a0892e0cb',{cache:'no-store'});
    if(!response.ok) throw Error('Incomplete release');
    if(name==='index.html')await checkPage(response.clone(),targets);
    if(demo[name])await verify(await response.clone().arrayBuffer(),demo[name]);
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
// The POST is consumed here. Only a single-use ticket travels to the editor.
// Keep the File in memory for the navigating client, never in the HTTP cache.
const incoming = new Map();
self.addEventListener('message', event=>{
  const id=event.data?.receive16, channel=event.ports[0];
  if(!id || !channel || !event.source?.url || new URL(event.source.url).origin!==root.origin)return;
  const entry=incoming.get(id);
  channel.postMessage(entry?.file || null);
  entry?.done();
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='POST' || req.url!==new URL('receive-photo',root).href)return;
  let finish;
  const lifetime=new Promise(ok=>{finish=ok});
  event.waitUntil(lifetime);
  event.respondWith((async()=>{
    let ticket='invalid';
    try{
      const data=await req.formData(), photos=data.getAll('photo'), file=photos[0];
      if(photos.length===1 && file instanceof File && file.size && file.size<=41943040 &&
          /^image\/(jpeg|png|webp|avif)$/i.test(file.type) && incoming.size<4){
        ticket=crypto.randomUUID();
        const done=()=>{clearTimeout(timer);incoming.delete(ticket);finish()};
        const timer=setTimeout(done,45000);
        incoming.set(ticket,{file,done});
      }
    }catch{}
    if(ticket==='invalid')finish();
    return Response.redirect(new URL('#receive='+ticket,root),303);
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request,u=new URL(req.url);
  // One navigation to the exact, verified shell, even on a stale CDN edge.
  if(req.mode==='navigate' && u.origin===root.origin && u.search==='?mono-update=a4c0f08a0892e0cb' &&
      (u.pathname===root.pathname || u.pathname===root.pathname+'index.html')){
    event.respondWith(caches.match(new URL('index.html',root).href,{cacheName:shell})
      .then(hit=>hit || fetch(req,{cache:'no-store'})));
    return;
  }
  if(req.method!=='GET'||u.search||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
  const path=u.pathname.slice(root.pathname.length);
  const name=path===''||path.endsWith('/')?path+'index.html':path;
  if(content.has(name)){
    // Cache visited guides, examples and articles. Leave MP4 ranges to the browser.
    event.respondWith((async()=>{
      const cache=await caches.open(shell),key=new URL(name,root).href;
      try{
        const response=await fetch(req,{cache:'no-cache'});
        if(response.ok)await cache.put(key,response.clone()).catch(()=>{});
        return response;
      }catch{return await cache.match(key)||Response.error()}
    })());
  } else if(paths.includes(name)){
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
    // Includes optional FaceMesh and Selfie Multiclass chunks. Cache only the verified model weights, never a detection result.
    // Current editors verify and persist each part directly. Keep previously
    // opened editors working with their cached, content-addressed weights.
    event.respondWith(caches.match(req,{cacheName:weights}).catch(()=>null)
      .then(hit=>hit || fetch(req)));
  }
});
