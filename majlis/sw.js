// من الإنترنت أولاً (ليوصل أي تعديل فوراً)، وإذا ما في إنترنت أو بطيء من النسخة المحفوظة
const C="majlis-9247b8daabee",F=["./","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("majlis-")&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{
  const r=e.request;if(r.method!="GET"||new URL(r.url).origin!=location.origin)return;
  const page=r.mode=="navigate",saved=()=>caches.open(C).then(c=>c.match(page?"./":r,{ignoreSearch:true}));
  if(!page){e.respondWith(saved().then(x=>x||fetch(r)));return}
  const net=fetch(r,{cache:"no-cache"}),slow=new Promise((_,no)=>setTimeout(no,3500));
  e.waitUntil(net.then(x=>{if(x.ok&&!x.redirected){const y=x.clone();return caches.open(C).then(c=>c.put("./",y))}}).catch(()=>{}));
  e.respondWith(Promise.race([net,slow]).then(x=>x.ok?x:saved().then(s=>s||x)).catch(()=>saved().then(s=>s||net)));
});
