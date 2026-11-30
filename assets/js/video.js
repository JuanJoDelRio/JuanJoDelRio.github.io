/* Showreel de Home.
   HTML esperado: <figure data-reel> … <video muted loop playsinline preload="none"
   poster="…" data-src="…mp4"> … <button data-sound>. Acepta también src directo. */
(()=>{const f=document.querySelector('[data-reel]');if(!f)return;
const v=f.querySelector('video'),b=f.querySelector('[data-sound]');if(!v||!b)return;
const src=v.dataset.src||v.getAttribute('src');
if(!src){console.warn('[reel] El <video> no tiene data-src ni src.');return}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.connection&&navigator.connection.saveData);
let loaded=!!v.getAttribute('src'),tap=false;v.muted=true;
const load=()=>{if(!loaded){loaded=true;v.src=src}};
const label=()=>{b.textContent=v.muted?'Sound on':'Sound off';b.setAttribute('aria-pressed',String(!v.muted))};
const askTap=()=>{tap=true;b.textContent='Play reel';b.style.visibility='visible'};
v.addEventListener('playing',()=>f.classList.add('is-playing'),{once:true});
v.addEventListener('error',()=>console.warn('[reel] No se pudo cargar',src),{once:true});
b.addEventListener('click',()=>{
if(tap){tap=false;load();v.muted=false;b.style.visibility='';
v.play().then(label).catch(()=>{v.muted=true;askTap()});return}
v.muted=!v.muted;label()});
if(calm){askTap();return}
new IntersectionObserver(([e])=>{
if(e.isIntersecting){load();const p=v.play();if(p&&p.catch)p.catch(()=>{if(v.paused&&!tap)askTap()})}
else v.pause()},{threshold:.25}).observe(f);})();
