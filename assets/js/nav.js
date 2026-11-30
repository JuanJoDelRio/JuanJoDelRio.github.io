(()=>{const h=document.querySelector('.hdr');if(!h)return;const b=h.querySelector('.menu-btn');
if(b){const t=o=>{h.classList.toggle('is-open',o);b.setAttribute('aria-expanded',String(o));b.textContent=o?'Close':'Index';document.body.style.overflow=o?'hidden':''};
b.addEventListener('click',()=>t(!h.classList.contains('is-open')));
h.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>t(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')t(false)})}
const s=()=>h.classList.toggle('is-stuck',scrollY>8);s();addEventListener('scroll',s,{passive:true});
const p=location.pathname.replace(/index\.html$/,'');
h.querySelectorAll('.nav a').forEach(a=>{const u=new URL(a.href,location).pathname;if(u.length>1&&p.startsWith(u))a.setAttribute('aria-current','page')});
if(/[?&]ph\b/.test(location.search))document.documentElement.classList.add('show-ph')})();
