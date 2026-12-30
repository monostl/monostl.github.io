const video = document.querySelector('video');
const play = document.querySelector('.play');
play.hidden = false;
video.controls = false;
play.onclick = async () => {
  play.hidden = true;
  video.controls = true;
  video.focus({preventScroll:true});
  try { await video.play(); }
  catch {
    // Keep native controls available, including on browsers with autoplay restrictions.
    if (video.error) {
      const link = document.createElement('a');
      link.href = video.src;
      link.textContent = 'Открыть видео MP4';
      video.parentElement.after(link);
    }
  }
};
if ('serviceWorker' in navigator)
  navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{});
