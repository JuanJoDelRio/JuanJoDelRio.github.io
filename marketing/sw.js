const shell='jj-marketing-shell-1', videos='jj-marketing-videos-1';
const root=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(shell);
 await c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'].map(p=>new Request(root+p,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const key of await caches.keys())if(key.startsWith('jj-marketing-shell-')&&key!==shell)await caches.delete(key);
})()));
async function page(){
 const c=await caches.open(shell);
 try{
  const r=await fetch(root,{cache:'no-cache',signal:AbortSignal.timeout(6000)});
  if(r.ok && r.headers.get('content-type')?.includes('text/html')){
   await c.put(root,r.clone()).catch(()=>{});
   return r;
  }
 }catch{}
 return await c.match(root)||Response.error();
}
async function video(req){
 const r=await (await caches.open(videos)).match(req.url);
 if(!r)return fetch(req);
 const range=req.headers.get('Range');
 if(!range)return r;
 const b=await r.blob(), n=b.size, m=/^bytes=(\d*)-(\d*)$/i.exec(range);
 if(!m)return r;
 const start=m[1]?Number(m[1]):Math.max(0,n-Number(m[2]));
 const end=m[1]&&m[2]?Math.min(n-1,Number(m[2])):n-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(b.slice(start,end+1),{status:206,headers:{
  'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':String(end-start+1),
  'Content-Range':'bytes '+start+'-'+end+'/'+n
 }});
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!u.href.startsWith(root))return;
 u.search='';u.hash='';
 if(r.mode==='navigate' && (u.href===root||u.href===root+'index.html'))e.respondWith(page());
 else if(u.href.startsWith(root+'media/')&&u.pathname.endsWith('.mp4'))e.respondWith(video(r));
 else if(['manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'].includes(u.href.slice(root.length)))e.respondWith(caches.match(u.href,{cacheName:shell}).then(x=>x||fetch(r)));
});
