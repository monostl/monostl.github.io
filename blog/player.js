const movie = document.querySelector('.movie');
const find = selector => movie.querySelector(selector);
const video = find('video'), play = find('.play'), lengthTag = find('.length');
const bar = find('.bar'), toggle = find('.toggle'), seek = find('.seek');
const elapsed = find('.elapsed'), speed = find('.speed'), expand = find('.expand');
const fallback = find('.fallback');
let timer, frame;
const time = value => Math.floor(value/60)+':'+String(Math.floor(value%60)).padStart(2,'0');
function reveal(){
  clearTimeout(timer);
  movie.classList.remove('idle');
  if(!video.paused) timer=setTimeout(()=>movie.classList.add('idle'),1800);
}
function position(){
  const t=video.currentTime;
  seek.value=t;
  seek.style.setProperty('--played',(100*t/Number(seek.max))+'%');
  elapsed.textContent=time(t);
  seek.setAttribute('aria-valuetext',time(t)+' из '+time(seek.max));
}
function update(){
  position();
  if(!video.paused)frame=requestAnimationFrame(update);
}
function state(){
  cancelAnimationFrame(frame);
  movie.dataset.state=video.ended?'ended':video.paused?'paused':'playing';
  toggle.ariaLabel=video.ended?'Повторить':video.paused?'Продолжить':'Пауза';
  reveal();
  update();
}
async function switchPlayback(){
  if(!video.paused){video.pause();return}
  try {
    if(video.ended)video.currentTime=0;
    await video.play();
  } catch(error) {
    if(error.name==='AbortError')return;
    if(video.error)fallback.hidden=false;
    state();
  }
}
play.onclick=()=>{
  play.hidden=lengthTag.hidden=true;
  bar.hidden=false;
  toggle.focus({preventScroll:true});
  switchPlayback();
};
video.onclick=event=>{
  if(!play.hidden)return play.click();
  if(movie.classList.contains('idle') && event.pointerType==='touch')return reveal();
  switchPlayback();
};
toggle.onclick=switchPlayback;
video.onplay=video.onpause=video.onended=state;
video.onseeked=state;
video.onerror=()=>{fallback.hidden=false;play.hidden=lengthTag.hidden=bar.hidden=true};
video.onloadedmetadata=()=>{
  if(Number.isFinite(video.duration))seek.max=video.duration;
  position();
};
seek.oninput=()=>{video.currentTime=Number(seek.value);position();reveal()};
speed.onclick=()=>{
  const rates=[1,1.5,2,0.5];
  video.playbackRate=rates[(rates.indexOf(video.playbackRate)+1)%rates.length];
  speed.textContent=String(video.playbackRate).replace('.',',')+'×';
  speed.ariaLabel='Скорость воспроизведения '+speed.textContent;
  reveal();
};
function fullscreen(){
  const active=document.fullscreenElement===movie || movie.classList.contains('theater');
  expand.ariaLabel=active?'Свернуть':'На весь экран';
  expand.setAttribute('aria-pressed',String(active));
  reveal();
}
expand.onclick=async()=>{
  if(document.fullscreenElement===movie)return document.exitFullscreen();
  if(!movie.classList.contains('theater') && movie.requestFullscreen){
    try {await movie.requestFullscreen();return} catch {}
  }
  movie.classList.toggle('theater');
  fullscreen();
};
document.addEventListener('fullscreenchange',fullscreen);
movie.onpointermove=e=>{if(e.pointerType==='mouse')reveal()};
movie.onfocusin=reveal;
movie.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||bar.hidden)return;
  reveal();
  if(e.key==='Escape' && movie.classList.contains('theater'))expand.click();
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();
    video.currentTime=Math.max(0,Math.min(+seek.max,video.currentTime+(e.key==='ArrowRight'?1:-1)));
  }else if(e.key===' ' && e.target===seek){
    e.preventDefault();
    switchPlayback();
  }
};
video.controls=false;
play.hidden=lengthTag.hidden=false;
if('serviceWorker' in navigator)
  navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{});
