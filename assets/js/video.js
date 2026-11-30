/* Showreel de Home. Dos modos, según el HTML:
   · <figure data-reel data-youtube="ID_DE_11_CARACTERES">  → YouTube (iframe en youtube-nocookie)
   · <video data-src="…mp4"> (o src)                          → MP4 propio
   Ambos: bucle silenciado al entrar en pantalla, pausa al salir, botón [data-sound]. */
(()=>{const f=document.querySelector('[data-reel]');if(!f)return;
const frame=f.querySelector('.reel__frame'),b=f.querySelector('[data-sound]');if(!frame||!b)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.connection&&navigator.connection.saveData);
const id=(f.dataset.youtube||'').trim();
let tap=false;
const askTap=()=>{tap=true;b.textContent='Play reel';b.style.visibility='visible'};
const label=m=>{b.textContent=m?'Sound on':'Sound off';b.setAttribute('aria-pressed',String(!m))};
const watch=(onIn,onOut)=>new IntersectionObserver(([e])=>e.isIntersecting?onIn():onOut(),{threshold:.25}).observe(f);

if(id){ /* ---- YouTube ---- */
if(!/^[\w-]{11}$/.test(id)){console.warn('[reel] data-youtube debe ser el ID de 11 caracteres del video.');return}
let ifr=null,muted=true;
const cmd=(fn,args=[])=>{if(ifr&&ifr.contentWindow)ifr.contentWindow.postMessage(JSON.stringify({event:'command',func:fn,args}),'*')};
const load=sound=>{if(ifr)return;muted=!sound;ifr=document.createElement('iframe');
ifr.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&mute='+(sound?0:1)+'&controls=0&loop=1&playlist='+id+'&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&enablejsapi=1&origin='+encodeURIComponent(location.origin);
ifr.title='Showreel';ifr.allow='autoplay; encrypted-media; picture-in-picture';ifr.referrerPolicy='strict-origin-when-cross-origin';
ifr.addEventListener('load',()=>f.classList.add('is-playing'),{once:true});frame.appendChild(ifr);label(muted)};
b.addEventListener('click',()=>{
if(tap){tap=false;b.style.visibility='';load(true);return}
if(!ifr)return;muted=!muted;cmd(muted?'mute':'unMute');label(muted)});
if(calm){askTap();return}
watch(()=>{if(ifr)cmd('playVideo');else load(false)},()=>cmd('pauseVideo'));return}

/* ---- MP4 propio ---- */
const v=f.querySelector('video');if(!v)return;
const src=v.dataset.src||v.getAttribute('src');
if(!src){console.warn('[reel] El <video> no tiene data-src ni src, y la figura no tiene data-youtube.');return}
let loaded=!!v.getAttribute('src');v.muted=true;
const load=()=>{if(!loaded){loaded=true;v.src=src}};
v.addEventListener('playing',()=>f.classList.add('is-playing'),{once:true});
v.addEventListener('error',()=>console.warn('[reel] No se pudo cargar',src),{once:true});
b.addEventListener('click',()=>{
if(tap){tap=false;load();v.muted=false;b.style.visibility='';v.play().then(()=>label(false)).catch(()=>{v.muted=true;askTap()});return}
v.muted=!v.muted;label(v.muted)});
if(calm){askTap();return}
watch(()=>{load();const p=v.play();if(p&&p.catch)p.catch(()=>{if(v.paused&&!tap)askTap()})},()=>v.pause())})();
