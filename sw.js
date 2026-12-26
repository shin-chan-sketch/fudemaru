/* 電波がなくても開けるようにする。中身を直したら V の番号を上げる */
const V='fudemaru-1',F=['./','index.html','kanji.json','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fudemaru-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* 新しいものを先に取りに行き、だめなら控えを出す */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V),hit=()=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?c.match('./'):undefined));
  try{const r=await Promise.race([fetch(e.request),new Promise((_,x)=>setTimeout(()=>x(0),4000))]);if(r.ok){e.waitUntil(c.put(e.request,r.clone()));return r}return await hit()||r}catch(x){return await hit()||Response.error()}})())});
