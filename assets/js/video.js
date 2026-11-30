(()=>{const f=document.querySelector('[data-reel]');if(!f)return;
const v=f.querySelector('video'),b=f.querySelector('[data-sound]'),src=v&&v.dataset.src;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.connection&&navigator.connection.saveData);
if(!v||!src||calm)return;let loaded=false;
const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!loaded){loaded=true;v.src=src;
v.addEventListener('error',()=>v.remove(),{once:true});v.addEventListener('playing',()=>f.classList.add('is-playing'),{once:true})}
v.play().catch(()=>{})}else v.pause()},{threshold:.25});io.observe(f);
if(b)b.addEventListener('click',()=>{v.muted=!v.muted;b.textContent=v.muted?'Sound on':'Sound off';b.setAttribute('aria-pressed',String(!v.muted))})})();
