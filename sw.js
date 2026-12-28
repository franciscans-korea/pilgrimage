// 성지를 고르는 첫 화면만 맡는다. 각 성지 폴더(assisi/, porziuncola/ …)는 그 안의 sw.js 가 맡는다
const C='pilgrimage-home', D=new URL('./',self.location).href;
const F=['./','manifest.webmanifest','manifest-en.webmanifest','en.js','hero.jpg','hero-wide.jpg','assisi-tall.jpg','porziuncola-tall.jpg','logo.png','assisi.jpg','porziuncola.jpg','icon-assisi.png','icon-porziuncola.png','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// 인터넷을 먼저 쓰고, 끊겼거나 4초 넘게 걸리면 저장본을 쓴다
self.addEventListener('fetch',e=>{ const u=e.request.url.split(/[?#]/)[0]; if(e.request.method!=='GET'||!u.startsWith(D)||u.slice(D.length).includes('/')) return;
  const key=e.request.mode==='navigate'?'./':u, net=fetch(e.request).then(async r=>{ if(r.status===200){try{await (await caches.open(C)).put(key,r.clone());}catch{}} return r; });
  e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).catch(async()=>await (await caches.open(C)).match(key)||net)); });
