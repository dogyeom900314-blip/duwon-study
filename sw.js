const version='duwon-language-'+new URL(self.registration.scope).pathname+'-v51'
const paths=['./','./index.html','./words.html','./family.html','./join.html','./today.html','./wake.html','./manifest.webmanifest','./duwon-180.png','./duwon-192.png','./duwon-512.png','./install.js','./bridge.js']
const targets=paths.map(s=>new URL(s,self.registration.scope).href)
self.addEventListener('install',x=>x.waitUntil(caches.open(version).then(c=>Promise.allSettled(targets.map(t=>c.add(new Request(t,{cache:"reload"})))))))
self.addEventListener('activate',x=>x.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(version.split('-v51')[0]+'-v')&&k!==version)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!targets.includes(e.request.url))return
 e.respondWith((async()=>{
  let c=await caches.open(version)
  try{let r=await fetch(e.request,{cache:'no-cache'});if(r.ok&&!r.redirected&&r.type==='basic'&&!r.headers.get('cache-control')?.includes('no-store'))await c.put(e.request,r.clone());return r}
  catch{return (await c.match(e.request))||Response.error()}
 })())
})

self.addEventListener('install',()=>self.skipWaiting())