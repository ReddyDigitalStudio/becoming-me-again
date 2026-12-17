const CACHE='bma-v7-20261217';
const FILES=['./','index.html','dreams.js','design.js','v6.js','daily-content.js','v7-reminders.js','glass.css','manifest.webmanifest','icon-192.png','icon-512.png','elegant-regular.woff','elegant-bold.woff','body-regular.woff','body-bold.woff','MEDIA-CREDITS.txt','bg-ocean.jpg','bg-underwater.jpg','bg-night.jpg','bg-forest.jpg','bg-modern.jpg','bg-professional.jpg','bg-rose.jpg','bg-desert.jpg','bg-zen.jpg','waves.mp4','audio-ocean.mp3','audio-jazz.mp3','audio-meditation.mp3','audio-rain.mp3','audio-thunder.mp3','audio-crickets.mp3','audio-waterfall.mp3','audio-bowl.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bma-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
 e.respondWith((async()=>{
 const cache=await caches.open(CACHE);
 if(req.mode==='navigate'){try{let r=await fetch(req);if(r.ok)await cache.put('index.html',r.clone());return r}catch{return await cache.match('index.html')||Response.error()}}
 const range=req.headers.get('range'),cached=await cache.match(req,{ignoreVary:true});
 if(range&&cached){const b=await cached.blob(),m=/^bytes=(\d*)-(\d*)$/.exec(range);if(!m)return fetch(req);let start=m[1]?Number(m[1]):Math.max(0,b.size-Number(m[2])),end=m[1]?(m[2]?Math.min(Number(m[2]),b.size-1):b.size-1):b.size-1;if(start>end||start>=b.size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}});return new Response(b.slice(start,end+1),{status:206,headers:{'Content-Type':b.type||cached.headers.get('Content-Type')||'application/octet-stream','Content-Range':'bytes '+start+'-'+end+'/'+b.size,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}})}
 if(cached)return cached;let r=await fetch(req);if(r.ok&&r.status===200&&!range&&FILES.some(f=>new URL(f,self.registration.scope).href===req.url))await cache.put(req,r.clone());return r;
 })());
});

