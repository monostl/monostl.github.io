// Public application shell, product thumbnails and content-addressed weights.
// Never store a user's images, downloads, requests to other sites or query strings.
const root = new URL(self.registration.scope);
const prefix = 'mono-studio:' + root.pathname + ':';
const shell = prefix + '4a2bb882ece81ee4';
const weights = prefix + 'weights';
const demo = {"gear193.webp":"d6480594314e82afd6e693404dc942ba7daad5ca7a0ec7d4aae3cd48557e50ea","style192.webp":"8fb04728af907ad7eb5f19a326133566245d595698e16041a3967df031d89d4e","gear191.webp":"89c62b68fb67a2e44bba13e1ff334276883d451b6af5e42f123d1894c0b6068d","look189x0.webp":"f0c430af559b977c70fc268c2ccbb73a4745de08745803e9d8d66704717e0066","look189x1.webp":"3a4e406385418197590eeb6bb4476ea69e1a68c702a54a2250f7650a5ebf9079","look189x2.webp":"f14d9f6ee17c3f15ac27fd89a95566a788f796f58ae7d8e281f03647d5a0cf86","look189x3.webp":"d55dbdf0a66471efca275f6b2a32b2e90fd4a9528a84d60fabc6c237133afa34","look189x4.webp":"c2fca275f037ec24c8c9a6cf2b572cf64f4b9e2fc0ced1a6950d9eddb6d5d1e4","look189x5.webp":"022c539824300b79936719666b5ed7f39b33f7c93b50ed2683ce33593109b899","look189x6.webp":"90b0d8fe9a8cbc821a29991dd78887ce11b6a83b258b0a63370a57fc092e91c8","look189x7.webp":"1b128ed8cb4487c35d74b660acd29933a01eec337474c2cac0d1d4a25264c332","look189x8.webp":"46d404fe03a205fc85eb97475ac8512d823cb282b9779941a9338f8ce419fb52","look189x9.webp":"babeb50c7f9a7d41155bb212e243b671fbc83667738069ded51457c2db4e5c6d","look189x10.webp":"ed7f510afc92e66c6ca4c89a72e9643edbae11eec87a677c39a7296fedbc74a0","look189x11.webp":"b380e6b70a13d6e01c9cfff6e504bb7e9132d25d104c95c2857383670f5fec91","look189x12.webp":"5aa20346633dcb335bf984166d8c1f15c39cd952075598189c539966da8f408b","look189x13.webp":"1c977853837bc9e484020e802b99fe3adac2c0c0a4f6b29699f183c9ca95e072","look189x14.webp":"78b478c84c872bd818b7523c0bd27862e87bbc05decdb3329c32ea1ac9354230","look189x15.webp":"04a34a259c11ab6d87264dbf306cb70fab4773c786365d52863fc47b714e93d7","look189x16.webp":"72dec8ac311b6bc13e75a5ddcbe103a173d01f482d8362066bb34f43f1f89b1d","look189x17.webp":"1be2a529e43016746cc63089bfe6f10d52e92e31aa93bf6222e3cce18288aaf8","look189x18.webp":"aaa6d847f35642d102ed107beecf46a9afab71c028a9b82e21d853d82b383735","look189x19.webp":"b4afb390245939e07aff8ceea58ef5a7350c460605e90214bc7776f0f575a770","look189x20.webp":"62ae3f98ff516ad34876afe21fac8d6dbb454e7b01e3596c80c46c0f861bf273","look189x21.webp":"e551ed644e84c9408423c1f3c0c779920a1b113a7aded55f9ec2b781fecf1488","look189x22.webp":"2df30db76cbb03029f3dd2bf8ac56c9df64e0eb5ad36966a20bea8033ed55efc","look189x23.webp":"90af324c0c47dd45364bcd5a41db3489dcd171edd78a81868b7651d2b03e834c","look189x24.webp":"c1a7a280066e13a2ecfd73c58281d93b1e1d0b66ed90fc16e2633d8c7737437f","look189x25.webp":"1758bc274589f6c3b20f2a2a4d8f98fc8e6cce76172ecfae6ef99cd2a30bb414","look189x26.webp":"a731fae3c1b82d02b3312845dfa9add55e96defb65cc0d972fc317c94c325eca","look189x27.webp":"ef01608f9435c000fa19b3ca85b87768e3bc5eca17b599382021c5a259df0810","look189x28.webp":"212af34498bb344567eda10e5414c01a264d7e8848d10c584b1bae081eb867b9","look189x29.webp":"ad9d765a3070f6ba314325e42277b4f9197e1789d64aec0f5ec8d491ad7a366f","look189x30.webp":"204d7d70975d10de08b90713f94332722297b673e1c9cf866e0dd26dd180b643","look189x31.webp":"bc1ee2f3af8dfaca8bd54409452786a88f5599522718087b2b0bec993feee4cb","look189x32.webp":"03d8903c40b7ceccce2bcd66f67427d61cc3c95e27f169b2949af315a5ad4c9e","look189x33.webp":"cf31c341e84ce57533a1c77598b04c45b52371900eaac4c3dc0b96a6d51de9fe","face-swatches.webp":"4c55e1578a9d429ed57a8a4a683fae56fe92473f0ee049fb57815bcc2c238c84","bag.webp":"801d9f895b0de1a2275ec3d889d260884760272496dc871cfa5c8f892876c60b","jeans.webp":"c03bbf7d8519e6718bedcd298e7c525894d186e70602d4bbe03e2c89791a600f","keys.webp":"1e3090d8a544a47c5b5698f04aff02e7c02f6cb4bae3519401c7d8558bd4b69d","corgi.webp":"86086be09dbde73a3cdb251cae70b4b92f6a126d46e55c3ff88acf3f10740282","corgi.bin":"7206c5f48cba92a1f170baecaaef026bae4a0f83bef940ef8f31ab5cc4f59af2"};
const content = new Set(["blog/rubik.woff2","blog/style.css","blog/player.js","blog/index.html","blog/19.6.0/index.html","blog/popkicks.webp","blog/popkicks-detail.webp","blog/19.5.0/index.html","blog/poptab.webp","blog/poptab-detail.webp","blog/19.4.0/index.html","blog/poptear.webp","blog/poptear-detail.webp","blog/19.3.0/index.html","blog/popgift.webp","blog/popgift-detail.webp","blog/19.2.0/index.html","blog/popstyle.webp","blog/popstyle-detail.webp","blog/19.1.0/index.html","blog/popcloset.webp","blog/popcloset-detail.webp","blog/19.0.0/index.html","blog/faces.webp","blog/faces-detail.webp","blog/18.9.0/index.html","blog/looks.webp","blog/looks-detail.webp","blog/18.8.0/index.html","blog/wardrobe.webp","blog/wardrobe-detail.webp","blog/18.7.0/index.html","blog/strokeproof.webp","blog/strokeproof-detail.webp","blog/18.6.0/index.html","blog/pop.webp","blog/pop-detail.webp","blog/18.5.0/index.html","blog/people.webp","blog/people-detail.webp","blog/18.4.0/index.html","blog/detailstrip.webp","blog/detailstrip-detail.webp","blog/18.3.0/index.html","blog/toybox.webp","blog/toybox-detail.webp","blog/18.2.0/index.html","blog/layerstyle.webp","blog/layerstyle-detail.webp","blog/18.1.0/index.html","blog/facebrush.webp","blog/facebrush-detail.webp","blog/18.0.0/index.html","blog/quickstart.webp","blog/quickstart-detail.webp","blog/17.2.0/index.html","blog/stylestest.webp","blog/stylestest-detail.webp","blog/17.1.0/index.html","blog/facetile.webp","blog/facetile-detail.webp","blog/17.0.0/index.html","blog/printlive.webp","blog/printlive-detail.webp","blog/16.8.2/index.html","blog/snowphone.webp","blog/snowphone-detail.webp","blog/16.8.1/index.html","blog/paperbin.webp","blog/paperbin-detail.webp","blog/16.8.0/index.html","blog/mobile.webp","blog/mobile-detail.webp","blog/16.7.0/index.html","blog/spools.webp","blog/spools-detail.webp","blog/16.6.0/index.html","blog/cutlive.webp","blog/cutlive-detail.webp","blog/16.5.0/index.html","blog/feedbackthree.webp","blog/feedbackthree-detail.webp","blog/16.4.0/index.html","blog/strap.webp","blog/strap-detail.webp","blog/16.3.0/index.html","blog/paperpull.webp","blog/paperpull-detail.webp","blog/16.2.0/index.html","blog/fitting.webp","blog/fitting-detail.webp","blog/16.1.0/index.html","blog/bucket.webp","blog/bucket-detail.webp","blog/16.0.0/index.html","blog/birth.webp","blog/birth-detail.webp","blog/15.8.0/index.html","blog/tear.webp","blog/tear-detail.webp","blog/15.7.0/index.html","blog/gauge.webp","blog/gauge-detail.webp","blog/15.6.0/index.html","blog/receipts.webp","blog/receipts-detail.webp","blog/15.5.0/index.html","blog/shapes.webp","blog/shapes-detail.webp","blog/15.4.0/index.html","blog/pins.webp","blog/pins-detail.webp","blog/15.3.0/index.html","blog/motion.webp","blog/motion-detail.webp","blog/15.2.0/index.html","blog/attachments.webp","blog/attachments-detail.webp","blog/15.1.0/index.html","blog/feedback.webp","blog/feedback-detail.webp","blog/15.0.0/index.html","blog/welcome.webp","blog/welcome-detail.webp","blog/14.11.0/index.html","blog/colors.webp","blog/colors-detail.webp","blog/14.10.0/index.html","blog/versions.webp","blog/versions-detail.webp","blog/14.9.1/index.html","blog/palette.webp","blog/palette-detail.webp","blog/14.9.0/index.html","blog/paper.webp","blog/paper-detail.webp","blog/14.8.0/index.html","blog/shot.webp","blog/shot-detail.webp","blog/14.7.0/index.html","blog/projects.webp","blog/projects-detail.webp","blog/14.6.0/index.html","blog/print.webp","blog/print-detail.webp","blog/14.5.0/index.html","blog/base.webp","blog/base-detail.webp","blog/feed.xml","blog/move.js","sitemap.xml","guides/ridge.webp","guides/ridge-input.png","guides/corgi.webp","guides/dunes.webp","guides/dunes-input.png","guides/paw.webp","guides/paw-input.png","guides/balloon.webp","guides/balloon-input.png","guides/layers.webp","guides/beacon.webp","guides/beacon-input.png","guides/sail.webp","guides/sail-input.png","guides/style.css","robots.txt","ru/photo-to-stl/index.html","ru/keychain/index.html","ru/relief/index.html","ru/png-to-stl/index.html","en/photo-to-stl/index.html","en/keychain/index.html","es/foto-a-stl/index.html","pt/foto-para-stl/index.html"]);
const paths = ['mono.webmanifest','mono-192.png','mono-512.png','index.html',...Object.keys(demo),'mono.svg','licenses.txt'];
// Notify only editor windows that were already open when an upgrade began.
async function updateClients(){
  if(!self.registration.active)return [];
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const targets=windows.filter(client=>{
    const url=new URL(client.url);
    return url.pathname===root.pathname || url.pathname===root.pathname+'index.html';
  });
  for(const client of targets)client.postMessage({monoUpdate:{editor:'2de7da70238af769',build:'4a2bb882ece81ee4'}});
  return targets;
}
async function verify(bytes,expected){
  const hash=await crypto.subtle.digest('SHA-256',bytes);
  const hex=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
  if(hex!==expected)throw Error('Mismatched release');
}
async function checkPage(response,targets){
  // Count decoded bytes so compressed responses need no Content-Length.
  const bytes=new Uint8Array(4151543),reader=response.body.getReader();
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
  await verify(bytes,'57f491c52ccfcb56119654c97a017f35fd10da138b5998f7d1d68bcda51ab532');
}
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache=await caches.open(shell);
  const targets=await updateClients();
  // A stale CDN edge must not replace the last known working offline copy.
  await Promise.all(paths.map(async name=>{
    const url=new URL(name,root);
    const response=demo[name] ? await fetch(url,{cache:'force-cache'}) :
      await fetch(url.href+'?release=4a2bb882ece81ee4',{cache:'no-store'});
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
  if(req.mode==='navigate' && u.origin===root.origin && u.search==='?mono-update=4a2bb882ece81ee4' &&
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
