// Exhibition photos: move the pointer (or drag, or use arrow keys) to change the picture
document.querySelectorAll('.scrub').forEach(box=>{
  const imgs=[...box.querySelectorAll('img')],cap=box.nextElementSibling;let now=0;
  const show=i=>{i=Math.max(0,Math.min(imgs.length-1,i));if(i===now)return;imgs[now].classList.remove('on');imgs[i].classList.add('on');cap.textContent=imgs[i].dataset.c;now=i};
  const load=()=>imgs.forEach(i=>i.loading='eager');
  box.addEventListener('pointerenter',load);box.addEventListener('focus',load);
  box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();show(Math.floor((e.clientX-r.left)/r.width*imgs.length))});
  box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(now+1);if(e.key==='ArrowLeft')show(now-1)});
});
// Enlarge pictures
const dlg=document.createElement('dialog');dlg.innerHTML='<img alt=""><button type="button" aria-label="Close">×</button>';document.body.append(dlg);
dlg.addEventListener('click',()=>dlg.close());
document.querySelectorAll('.zoom').forEach(b=>b.addEventListener('click',()=>{const s=b.querySelector('img'),d=dlg.querySelector('img');d.src=s.src;d.alt=s.alt;dlg.showModal()}));
// Play YouTube films in place on the live site; elsewhere the link opens YouTube
if(/(^|\.)atama\.works$|\.github\.io$/.test(location.hostname))document.querySelectorAll('.yt').forEach(a=>a.addEventListener('click',e=>{
  if(a.querySelector('iframe')||e.metaKey||e.ctrlKey)return;e.preventDefault();
  const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&start='+(a.dataset.t||0);f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=a.textContent;a.replaceChildren(f)}));
if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('video').forEach(v=>{v.autoplay=false;v.pause();v.controls=true});
