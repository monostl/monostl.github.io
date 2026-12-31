// Public application shell, product thumbnails and content-addressed weights.
// Never store a user's images, downloads, requests to other sites or query strings.
const root = new URL(self.registration.scope);
const prefix = 'mono-studio:' + root.pathname + ':';
const shell = prefix + 'ccb071b20e70327f';
const weights = prefix + 'weights';
const demo = {"gear193.webp":"edb2022eba238a5e1fb6388bb4c86c57ef38d72ad3b3d4a658e05857437c1340","style192.webp":"99ace6f4812604cdbfcd47cb1104e4ce9243805b43f5b699e69afa49b47b3da9","gear191.webp":"065f8596ea61e6aac4e291bc9ff5ce05fff91615720eb2a8d5c7f20b572a7652","look189x0.webp":"f7767d95f25f90b0d0e9b54c04083a966ca056c23711b8bb21fd9f70c49e3a7c","look189x1.webp":"75ac7e8c0b40544cd5ccde6a33e9bdd09fbbb9f7ca89d552c5892b3670e21d79","look189x2.webp":"d6a3afce3c45a0807c16bf0448fe00df2045f7008b6cfa8ad9b3babd62d2afb7","look189x3.webp":"1192c2776c843243c583558f2f7f37b1ee6f8da9976e97a6db499f62a7f95969","look189x4.webp":"6ec9ef627d74fbea6f8fc909999c2016be7c7127ef3c6514098422ca214aeb86","look189x5.webp":"d7609be33c6b1149bf6b51cc21a1975020446fac7321f6cb7c9d6a92129ad979","look189x6.webp":"719ac96502dc500b4c5860a2f0fe5a7180612248c542078b3621a428ef58e57d","look189x7.webp":"9567db31c595c06c3cc352abfb955f97e0725b17f878160d9ddb225f930f9acc","look189x8.webp":"52ea8bd590c641f0b650c56da75a5254cf6dfeda499d91c89f0badd0b7bf4bb3","look189x9.webp":"c3822baf80d47594bacc0f76f478573ac5789a47dc0aede13c93854cde722792","look189x10.webp":"3e06fb3ce9b00f40c73f42fb3fdbdf29d8dfcc1d8d579753b2a7ba85d2a52168","look189x11.webp":"59f889a235fe68b27f33ff1aaae2b5ea5551e6e1afdd808ff2d02ab1c1693f1a","look189x12.webp":"44c9840b57b5abb333aaf8045f84d9c759fe3fc3f0c4db58c47c3148ca66d9b9","look189x13.webp":"147354f86c3c2a793218afe19429ce7e17f88e9748b31078f603e53ae006321c","look189x14.webp":"f501ce849bd31baa4e2a87beb8ebcb8956e45cce17b51813a999721374c1812a","look189x15.webp":"660a46113f8c66375c9feae8a76b4a264ea045788bbf4863d94160a3b9b009ac","look189x16.webp":"aa1f96856c37230f9ed60c9059597ded8dc33f20184e36b5629caffdf7d9d6e5","look189x17.webp":"fc3a44e6f460b6b11f29d3d2b82985b4482c67e940ce07c22c97d31a73c00fe4","look189x18.webp":"25ed6fc7f738d2b3159fb0dd29e4bbf1f9777cab12d380f4273db166c39a376f","look189x19.webp":"54c892acc4a934eeb4c024a77b1756d5bcee38aa84e6c8ecae2d207f3774a3dd","look189x20.webp":"68408329a9d920453d7a38489b02eba76d66de1c7c66b2cf0454ad109dd3f793","look189x21.webp":"98692985c4a893c86b4950a374d9e7c6b2fdbc2ad2d8172d80e792099f628494","look189x22.webp":"274f779309a30d827d26d62dd52cf10d5c73fc5310d4dcb0d66a1079506fc2c6","look189x23.webp":"91e9743ad046d6e954a31b13d0142da3b0c169ce8e46ad430ce8272ce9ec7a18","look189x24.webp":"3091ecb845b5e589e62391a70dea783dfbd9936c769e67fb01a0a540106f19ba","look189x25.webp":"60e4517ccf589cb17bd7290dfb3d54222c5841b83110b3238def43ccdf75f3f7","look189x26.webp":"c8a7771ff36f0f600f49065193d102f2d5bbd533c65b4c28474ac00eff0bb646","look189x27.webp":"cfc26aa36e2bac9559f393d234599e701619a304b17d43a5f246f0c8d09108fa","look189x28.webp":"4a850e7940445b73d2039e322b961b7d787dd3940f85b7d8788840f987dd3d39","look189x29.webp":"e65082550135298d50fc09bdf1c09b4640761139fc0fb76dc9fa80cd973638cf","look189x30.webp":"c1ad1166d61d379a712da67536c76abbb9954e68bc8f897622a07720e63a0f57","look189x31.webp":"2d26558e0de33da6c2bebdc5316733d5a6d3e349add4dfbe5d54f3b1c2bf4b42","look189x32.webp":"f7bbcf1131e4c83ca2e8e971ed7ba84644798f2b0229b39c83ba6a69c04383c5","look189x33.webp":"1264b70e1750f5380d227e98dc822b4cbec6cb23d90c0adc7ec85e749c7cd58d","face-swatches.webp":"4c55e1578a9d429ed57a8a4a683fae56fe92473f0ee049fb57815bcc2c238c84","bag.webp":"801d9f895b0de1a2275ec3d889d260884760272496dc871cfa5c8f892876c60b","jeans.webp":"c03bbf7d8519e6718bedcd298e7c525894d186e70602d4bbe03e2c89791a600f","keys.webp":"1e3090d8a544a47c5b5698f04aff02e7c02f6cb4bae3519401c7d8558bd4b69d","corgi.webp":"86086be09dbde73a3cdb251cae70b4b92f6a126d46e55c3ff88acf3f10740282","corgi.bin":"7206c5f48cba92a1f170baecaaef026bae4a0f83bef940ef8f31ab5cc4f59af2"};
const content = new Set(["blog/rubik.woff2","blog/style.css","blog/player.js","blog/index.html","blog/19.7.0/index.html","blog/ministyle.webp","blog/ministyle-detail.webp","blog/19.6.0/index.html","blog/popkicks.webp","blog/popkicks-detail.webp","blog/19.5.0/index.html","blog/poptab.webp","blog/poptab-detail.webp","blog/19.4.0/index.html","blog/poptear.webp","blog/poptear-detail.webp","blog/19.3.0/index.html","blog/popgift.webp","blog/popgift-detail.webp","blog/19.2.0/index.html","blog/popstyle.webp","blog/popstyle-detail.webp","blog/19.1.0/index.html","blog/popcloset.webp","blog/popcloset-detail.webp","blog/19.0.0/index.html","blog/faces.webp","blog/faces-detail.webp","blog/18.9.0/index.html","blog/looks.webp","blog/looks-detail.webp","blog/18.8.0/index.html","blog/wardrobe.webp","blog/wardrobe-detail.webp","blog/18.7.0/index.html","blog/strokeproof.webp","blog/strokeproof-detail.webp","blog/18.6.0/index.html","blog/pop.webp","blog/pop-detail.webp","blog/18.5.0/index.html","blog/people.webp","blog/people-detail.webp","blog/18.4.0/index.html","blog/detailstrip.webp","blog/detailstrip-detail.webp","blog/18.3.0/index.html","blog/toybox.webp","blog/toybox-detail.webp","blog/18.2.0/index.html","blog/layerstyle.webp","blog/layerstyle-detail.webp","blog/18.1.0/index.html","blog/facebrush.webp","blog/facebrush-detail.webp","blog/18.0.0/index.html","blog/quickstart.webp","blog/quickstart-detail.webp","blog/17.2.0/index.html","blog/stylestest.webp","blog/stylestest-detail.webp","blog/17.1.0/index.html","blog/facetile.webp","blog/facetile-detail.webp","blog/17.0.0/index.html","blog/printlive.webp","blog/printlive-detail.webp","blog/16.8.2/index.html","blog/snowphone.webp","blog/snowphone-detail.webp","blog/16.8.1/index.html","blog/paperbin.webp","blog/paperbin-detail.webp","blog/16.8.0/index.html","blog/mobile.webp","blog/mobile-detail.webp","blog/16.7.0/index.html","blog/spools.webp","blog/spools-detail.webp","blog/16.6.0/index.html","blog/cutlive.webp","blog/cutlive-detail.webp","blog/16.5.0/index.html","blog/feedbackthree.webp","blog/feedbackthree-detail.webp","blog/16.4.0/index.html","blog/strap.webp","blog/strap-detail.webp","blog/16.3.0/index.html","blog/paperpull.webp","blog/paperpull-detail.webp","blog/16.2.0/index.html","blog/fitting.webp","blog/fitting-detail.webp","blog/16.1.0/index.html","blog/bucket.webp","blog/bucket-detail.webp","blog/16.0.0/index.html","blog/birth.webp","blog/birth-detail.webp","blog/15.8.0/index.html","blog/tear.webp","blog/tear-detail.webp","blog/15.7.0/index.html","blog/gauge.webp","blog/gauge-detail.webp","blog/15.6.0/index.html","blog/receipts.webp","blog/receipts-detail.webp","blog/15.5.0/index.html","blog/shapes.webp","blog/shapes-detail.webp","blog/15.4.0/index.html","blog/pins.webp","blog/pins-detail.webp","blog/15.3.0/index.html","blog/motion.webp","blog/motion-detail.webp","blog/15.2.0/index.html","blog/attachments.webp","blog/attachments-detail.webp","blog/15.1.0/index.html","blog/feedback.webp","blog/feedback-detail.webp","blog/15.0.0/index.html","blog/welcome.webp","blog/welcome-detail.webp","blog/14.11.0/index.html","blog/colors.webp","blog/colors-detail.webp","blog/14.10.0/index.html","blog/versions.webp","blog/versions-detail.webp","blog/14.9.1/index.html","blog/palette.webp","blog/palette-detail.webp","blog/14.9.0/index.html","blog/paper.webp","blog/paper-detail.webp","blog/14.8.0/index.html","blog/shot.webp","blog/shot-detail.webp","blog/14.7.0/index.html","blog/projects.webp","blog/projects-detail.webp","blog/14.6.0/index.html","blog/print.webp","blog/print-detail.webp","blog/14.5.0/index.html","blog/base.webp","blog/base-detail.webp","blog/feed.xml","blog/move.js","sitemap.xml","guides/ridge.webp","guides/ridge-input.png","guides/corgi.webp","guides/dunes.webp","guides/dunes-input.png","guides/paw.webp","guides/paw-input.png","guides/balloon.webp","guides/balloon-input.png","guides/layers.webp","guides/beacon.webp","guides/beacon-input.png","guides/sail.webp","guides/sail-input.png","guides/style.css","robots.txt","ru/photo-to-stl/index.html","ru/keychain/index.html","ru/relief/index.html","ru/png-to-stl/index.html","en/photo-to-stl/index.html","en/keychain/index.html","es/foto-a-stl/index.html","pt/foto-para-stl/index.html"]);
const paths = ['mono.webmanifest','mono-192.png','mono-512.png','index.html',...Object.keys(demo),'mono.svg','licenses.txt'];
// Notify only editor windows that were already open when an upgrade began.
async function updateClients(){
  if(!self.registration.active)return [];
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const targets=windows.filter(client=>{
    const url=new URL(client.url);
    return url.pathname===root.pathname || url.pathname===root.pathname+'index.html';
  });
  for(const client of targets)client.postMessage({monoUpdate:{editor:'c7e1bc764d8708b2',build:'ccb071b20e70327f'}});
  return targets;
}
async function verify(bytes,expected){
  const hash=await crypto.subtle.digest('SHA-256',bytes);
  const hex=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
  if(hex!==expected)throw Error('Mismatched release');
}
async function checkPage(response,targets){
  // Count decoded bytes so compressed responses need no Content-Length.
  const bytes=new Uint8Array(4090355),reader=response.body.getReader();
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
  await verify(bytes,'d9dca5cbc72a3e5d31b1269ec8eeb006c68dd80b752310220ce646d78011c6aa');
}
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache=await caches.open(shell);
  const targets=await updateClients();
  // A stale CDN edge must not replace the last known working offline copy.
  await Promise.all(paths.map(async name=>{
    const url=new URL(name,root);
    const response=demo[name] ? await fetch(url,{cache:'force-cache'}) :
      await fetch(url.href+'?release=ccb071b20e70327f',{cache:'no-store'});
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
  if(req.mode==='navigate' && u.origin===root.origin && u.search==='?mono-update=ccb071b20e70327f' &&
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
