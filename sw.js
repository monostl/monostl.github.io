// Public application shell, product thumbnails and content-addressed weights.
// Never store a user's images, downloads, requests to other sites or query strings.
const root = new URL(self.registration.scope);
const prefix = 'mono-studio:' + root.pathname + ':';
const shell = prefix + '667509175d491165';
const weights = prefix + 'weights';
const demo = {"gear193-9dd63be1ee6976b0.webp":"9dd63be1ee6976b070f27d264a732edfc6d93554e6f2797ffe02016611747552","style192-47eb3272a6ba248c.webp":"47eb3272a6ba248c880bf8662794dbffb90cea1bfdcc2882957ea2629f3fed39","gear191-860403abeb7cbcef.webp":"860403abeb7cbcefa4e3ef78adeed5683e30b7ac3589c979bf1ea6e8f41a9458","look189x0-f7767d95f25f90b0.webp":"f7767d95f25f90b0d0e9b54c04083a966ca056c23711b8bb21fd9f70c49e3a7c","look189x1-05e043e15b6772e1.webp":"05e043e15b6772e1ad56f4a53dc280b18e905739d1868fbf1b31a2322f754763","look189x2-d6a3afce3c45a080.webp":"d6a3afce3c45a0807c16bf0448fe00df2045f7008b6cfa8ad9b3babd62d2afb7","look189x3-54c636228f6de660.webp":"54c636228f6de6602cb29d1f01fe9fbd4850eefc41121143ededb4d2ea793721","look189x4-4df53f2dd53e3387.webp":"4df53f2dd53e338765ff576e39d575064ed94a38672b067a6054b67f9a490987","look189x5-48a2a003431f2319.webp":"48a2a003431f2319e9ad53bdb43e9105f3673d2d1521399a1e7cbd1271655f5b","look189x6-078614a21dda7364.webp":"078614a21dda736478ba846bd75c92b51f2809c469c39d963d234462f2fac24b","look189x7-9567db31c595c06c.webp":"9567db31c595c06c3cc352abfb955f97e0725b17f878160d9ddb225f930f9acc","look189x8-c89c4fe161293a01.webp":"c89c4fe161293a0122e9742bc0482fb7446654668c708035a9420d42beaa920e","look189x9-3fc8a9e1d7897ef9.webp":"3fc8a9e1d7897ef92658ef14377e55837b7c82c385fe256897e9e1ab89e2add6","look189x10-be3ded84052421de.webp":"be3ded84052421de2f64828de8526125d601fe7c36230ff0692902a035445bf4","look189x11-c1e11b8af40b73c3.webp":"c1e11b8af40b73c32eae588aecb9196b1ebff359eb400aec2bdd753790ff3830","look189x12-44c9840b57b5abb3.webp":"44c9840b57b5abb333aaf8045f84d9c759fe3fc3f0c4db58c47c3148ca66d9b9","look189x13-b3d037a498065de8.webp":"b3d037a498065de84648db5516d36a4dfd27abf5ecbb48d3addecc1c63d543e5","look189x14-f501ce849bd31baa.webp":"f501ce849bd31baa4e2a87beb8ebcb8956e45cce17b51813a999721374c1812a","look189x15-915669fa405749a9.webp":"915669fa405749a96278d02a2be716619702b12d1c6a6fe9d56010a46059898e","look189x16-f2900406a6bd6219.webp":"f2900406a6bd6219d00a21b6470f0c94dcdd28958af82918b09505d25f6d5d8b","look189x17-48962b9954eda1c2.webp":"48962b9954eda1c2c17b449f3ceb4de8aee292c006660c9fc0928a90f2b876f0","look189x18-8b174a35bc41d3f0.webp":"8b174a35bc41d3f084845182f9e6b3d9ab398ea930631ebc7f78260888f97d80","look189x19-b7c5931580d9dcba.webp":"b7c5931580d9dcba214660f30467095e8ffa7cf747160e49f15714a069c36e06","look189x20-854e7990c4e6e835.webp":"854e7990c4e6e8354bc9664ca9639ca77f23f993719c21b321b944de1ec7ba72","look189x21-e31e4ca6edbb6440.webp":"e31e4ca6edbb6440b96e40ac2f5f79aea72af1f07263724e01b9d90bc5942b01","look189x22-5d1b7c95b82dbce5.webp":"5d1b7c95b82dbce5f5845c518d0e594a0c14f5242478483e964b613fee4a8b87","look189x23-77345c8b8ad7cd62.webp":"77345c8b8ad7cd620f9fabd80987a04b75915736c7b19db348c26882f7f14b83","look189x24-a31ec97f40875a69.webp":"a31ec97f40875a69499aa01b92a5aaa5a13d35eac0620da85c2504a55f9fb410","look189x25-efe30cbe3b4b9f3b.webp":"efe30cbe3b4b9f3b56f8adaedef337353ed2a172831330ac1784952b3e908f05","look189x26-675b8658e27f9262.webp":"675b8658e27f926250fce9d7f2746f5808c4e7418093b8ffa9a6eb3d4290acc5","look189x27-ada8ab151e7f4a1f.webp":"ada8ab151e7f4a1f5391847ad63a08f6768b82e0db5d5839f6f5ad67e4c67c12","look189x28-1000e70d85e1fb07.webp":"1000e70d85e1fb0797cf2f218f8c40ca62152919b1c35ba29c56164d59b93ce3","look189x29-dabf1b4fbc1b074e.webp":"dabf1b4fbc1b074e185034ecc205df1c31539c1d7d98d5aee25a4d715086b13f","look189x30-f40136807abb75ff.webp":"f40136807abb75ff74260b5852fba6146d449aecf41debe0974c4aea155ff8f7","look189x31-ec8ee7e60d6bfd17.webp":"ec8ee7e60d6bfd17d2e03163f63c98ea792bf858ecbf3d80923d69b3b338b059","look189x32-310bbc57e90ea7a8.webp":"310bbc57e90ea7a897c5e99c9b4bf8dea928f5776a1ca0071c3d6b9c57d19f34","look189x33-e9db08fc39d60a49.webp":"e9db08fc39d60a493a0b1c5f030ba259b8b1e8fa6356e9efb8b310c0c5fe08a2","face-swatches.webp":"4c55e1578a9d429ed57a8a4a683fae56fe92473f0ee049fb57815bcc2c238c84","bag.webp":"801d9f895b0de1a2275ec3d889d260884760272496dc871cfa5c8f892876c60b","jeans.webp":"c03bbf7d8519e6718bedcd298e7c525894d186e70602d4bbe03e2c89791a600f","keys.webp":"1e3090d8a544a47c5b5698f04aff02e7c02f6cb4bae3519401c7d8558bd4b69d","corgi.webp":"86086be09dbde73a3cdb251cae70b4b92f6a126d46e55c3ff88acf3f10740282","corgi.bin":"7206c5f48cba92a1f170baecaaef026bae4a0f83bef940ef8f31ab5cc4f59af2"};
const content = new Set(["blog/rubik.woff2","blog/style.css","blog/player.js","blog/index.html","blog/23.1.0/index.html","blog/business.webp","blog/business-detail.webp","blog/23.0.0/index.html","blog/facets.webp","blog/facets-detail.webp","blog/22.0.0/index.html","blog/dots.webp","blog/dots-detail.webp","blog/21.0.0/index.html","blog/atelier.webp","blog/atelier-detail.webp","blog/20.12.0/index.html","blog/tags.webp","blog/tags-detail.webp","blog/20.11.0/index.html","blog/footprint.webp","blog/footprint-detail.webp","blog/20.10.0/index.html","blog/samples.webp","blog/samples-detail.webp","blog/20.9.0/index.html","blog/beds.webp","blog/beds-detail.webp","blog/20.8.2/index.html","blog/manual.webp","blog/manual-detail.webp","blog/20.8.1/index.html","blog/inks.webp","blog/inks-detail.webp","blog/20.8.0/index.html","blog/portable.webp","blog/portable-detail.webp","blog/20.7.0/index.html","blog/autopause.webp","blog/autopause-detail.webp","blog/20.6.0/index.html","blog/autofit.webp","blog/autofit-detail.webp","blog/20.5.0/index.html","blog/glyph.webp","blog/glyph-detail.webp","blog/20.4.0/index.html","blog/letters.webp","blog/letters-detail.webp","blog/20.3.0/index.html","blog/faint.webp","blog/faint-detail.webp","blog/20.2.0/index.html","blog/autolayers.webp","blog/autolayers-detail.webp","blog/20.1.0/index.html","blog/eyelet.webp","blog/eyelet-detail.webp","blog/20.0.0/index.html","blog/workshop.webp","blog/workshop-detail.webp","blog/19.10.0/index.html","blog/series.webp","blog/series-detail.webp","blog/19.9.0/index.html","blog/batch.webp","blog/batch-detail.webp","blog/19.8.0/index.html","blog/plainlook.webp","blog/plainlook-detail.webp","blog/19.7.0/index.html","blog/ministyle.webp","blog/ministyle-detail.webp","blog/19.6.0/index.html","blog/popkicks.webp","blog/popkicks-detail.webp","blog/19.5.0/index.html","blog/poptab.webp","blog/poptab-detail.webp","blog/19.4.0/index.html","blog/poptear.webp","blog/poptear-detail.webp","blog/19.3.0/index.html","blog/popgift.webp","blog/popgift-detail.webp","blog/19.2.0/index.html","blog/popstyle.webp","blog/popstyle-detail.webp","blog/19.1.0/index.html","blog/popcloset.webp","blog/popcloset-detail.webp","blog/19.0.0/index.html","blog/faces.webp","blog/faces-detail.webp","blog/18.9.0/index.html","blog/looks.webp","blog/looks-detail.webp","blog/18.8.0/index.html","blog/wardrobe.webp","blog/wardrobe-detail.webp","blog/18.7.0/index.html","blog/strokeproof.webp","blog/strokeproof-detail.webp","blog/18.6.0/index.html","blog/pop.webp","blog/pop-detail.webp","blog/18.5.0/index.html","blog/people.webp","blog/people-detail.webp","blog/18.4.0/index.html","blog/detailstrip.webp","blog/detailstrip-detail.webp","blog/18.3.0/index.html","blog/toybox.webp","blog/toybox-detail.webp","blog/18.2.0/index.html","blog/layerstyle.webp","blog/layerstyle-detail.webp","blog/18.1.0/index.html","blog/facebrush.webp","blog/facebrush-detail.webp","blog/18.0.0/index.html","blog/quickstart.webp","blog/quickstart-detail.webp","blog/17.2.0/index.html","blog/stylestest.webp","blog/stylestest-detail.webp","blog/17.1.0/index.html","blog/facetile.webp","blog/facetile-detail.webp","blog/17.0.0/index.html","blog/printlive.webp","blog/printlive-detail.webp","blog/16.8.2/index.html","blog/snowphone.webp","blog/snowphone-detail.webp","blog/16.8.1/index.html","blog/paperbin.webp","blog/paperbin-detail.webp","blog/16.8.0/index.html","blog/mobile.webp","blog/mobile-detail.webp","blog/16.7.0/index.html","blog/spools.webp","blog/spools-detail.webp","blog/16.6.0/index.html","blog/cutlive.webp","blog/cutlive-detail.webp","blog/16.5.0/index.html","blog/feedbackthree.webp","blog/feedbackthree-detail.webp","blog/16.4.0/index.html","blog/strap.webp","blog/strap-detail.webp","blog/16.3.0/index.html","blog/paperpull.webp","blog/paperpull-detail.webp","blog/16.2.0/index.html","blog/fitting.webp","blog/fitting-detail.webp","blog/16.1.0/index.html","blog/bucket.webp","blog/bucket-detail.webp","blog/16.0.0/index.html","blog/birth.webp","blog/birth-detail.webp","blog/15.8.0/index.html","blog/tear.webp","blog/tear-detail.webp","blog/15.7.0/index.html","blog/gauge.webp","blog/gauge-detail.webp","blog/15.6.0/index.html","blog/receipts.webp","blog/receipts-detail.webp","blog/15.5.0/index.html","blog/shapes.webp","blog/shapes-detail.webp","blog/15.4.0/index.html","blog/pins.webp","blog/pins-detail.webp","blog/15.3.0/index.html","blog/motion.webp","blog/motion-detail.webp","blog/15.2.0/index.html","blog/attachments.webp","blog/attachments-detail.webp","blog/15.1.0/index.html","blog/feedback.webp","blog/feedback-detail.webp","blog/15.0.0/index.html","blog/welcome.webp","blog/welcome-detail.webp","blog/14.11.0/index.html","blog/colors.webp","blog/colors-detail.webp","blog/14.10.0/index.html","blog/versions.webp","blog/versions-detail.webp","blog/14.9.1/index.html","blog/palette.webp","blog/palette-detail.webp","blog/14.9.0/index.html","blog/paper.webp","blog/paper-detail.webp","blog/14.8.0/index.html","blog/shot.webp","blog/shot-detail.webp","blog/14.7.0/index.html","blog/projects.webp","blog/projects-detail.webp","blog/14.6.0/index.html","blog/print.webp","blog/print-detail.webp","blog/14.5.0/index.html","blog/base.webp","blog/base-detail.webp","blog/feed.xml","blog/move.js","sitemap.xml","guides/ridge.webp","guides/ridge-input.png","guides/corgi.webp","guides/dunes.webp","guides/dunes-input.png","guides/paw.webp","guides/paw-input.png","guides/balloon.webp","guides/balloon-input.png","guides/layers.webp","guides/beacon.webp","guides/beacon-input.png","guides/sail.webp","guides/sail-input.png","guides/style.css","robots.txt","ru/photo-to-stl/index.html","ru/keychain/index.html","ru/relief/index.html","ru/png-to-stl/index.html","en/photo-to-stl/index.html","en/keychain/index.html","es/foto-a-stl/index.html","pt/foto-para-stl/index.html"]);
const paths = ['mono.webmanifest','mono-192.png','mono-512.png','index.html',...Object.keys(demo),'mono.svg','licenses.txt'];
// Notify only editor windows that were already open when an upgrade began.
async function updateClients(){
  if(!self.registration.active)return [];
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const targets=windows.filter(client=>{
    const url=new URL(client.url);
    return url.pathname===root.pathname || url.pathname===root.pathname+'index.html';
  });
  for(const client of targets)client.postMessage({monoUpdate:{editor:'0759f6ab7b9e87a3',build:'667509175d491165'}});
  return targets;
}
async function verify(bytes,expected){
  const hash=await crypto.subtle.digest('SHA-256',bytes);
  const hex=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
  if(hex!==expected)throw Error('Mismatched release');
}
async function checkPage(response,targets){
  // Count decoded bytes so compressed responses need no Content-Length.
  const bytes=new Uint8Array(4607584),reader=response.body.getReader();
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
  await verify(bytes,'f049d7f7762c86bd87b5b7ea4692a757b1accab1944d5763d32f7031ff842027');
}
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache=await caches.open(shell);
  const targets=await updateClients();
  // A stale CDN edge must not replace the last known working offline copy.
  await Promise.all(paths.map(async name=>{
    const url=new URL(name,root);
    const response=demo[name] ? await fetch(url,{cache:'force-cache'}) :
      await fetch(url.href+'?release=667509175d491165',{cache:'no-store'});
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
  if(req.mode==='navigate' && u.origin===root.origin && u.search==='?mono-update=667509175d491165' &&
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
