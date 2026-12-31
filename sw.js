self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('for-you').then(c=>c.add(new Request('./',{cache:'reload'}))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;e.respondWith((async()=>{const c=await caches.open('for-you'),had=await c.match('./');
 const net=fetch(e.request).then(r=>{if(r.ok)c.put('./',r.clone());return r});if(!had)return net;
 return Promise.race([net.catch(()=>had.clone()),new Promise(r=>setTimeout(()=>r(had.clone()),2500))])})())});
