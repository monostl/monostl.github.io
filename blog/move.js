// The legacy host is also an offline fallback. Never interrupt a reader.
if(location.hostname==='monostl.github.io'){
  const target=new URL(document.querySelector('link[rel=canonical]').href);
  const controller=new AbortController();
  const cancel=()=>controller.abort();
  for(const type of ['pointerdown','keydown','wheel','touchstart'])
    addEventListener(type,cancel,{once:true,passive:true,signal:controller.signal});
  setTimeout(cancel,2400);
  fetch(target,{cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal})
    .then(async response=>{
      if(!response.ok)return;
      const html=await response.text();
      const version=document.querySelector('[data-version]').dataset.version;
      if(!controller.signal.aborted && html.includes('data-version="'+version+'"')){
        target.hash=location.hash;
        location.replace(target.href);
      }
    }).catch(()=>{});
}
