const V='ba-scan-v3.6',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>(x.startsWith('ba-scan-v')&&x!==V)||x==='ba-ocr-v1').map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
/* Network-first: always try the newest files when online (4 s limit), fall back to the saved copy when offline or the signal is weak. */
async function handle(req){
 const net=fetch(req.mode==='navigate'?req.url:req,{cache:'no-store'}).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(V).then(x=>x.put(req,c)).catch(()=>{});}return r;});
 net.catch(()=>{});
 try{return await Promise.race([net,new Promise((_,rej)=>setTimeout(rej,4000))]);}
 catch(e){
  const c=await caches.match(req,{ignoreSearch:true});if(c)return c;
  try{return await net;}catch(e2){return (await caches.match('index.html'))||Response.error();}
 }
}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(handle(e.request));});
