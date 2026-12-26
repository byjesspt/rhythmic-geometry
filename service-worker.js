// Atualizar CACHE a cada nova edição publicada.
const scope = self.registration.scope;
const CACHE = "rhythmic-geometry:" + scope + ":v2-visual-v5";
const shell = new URL("index.html",scope).href;
const paths = ["index.html","canvas-runtime.js","sketch.js?v=visual-v5","app.js","manifest.webmanifest",
  "icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png"];
const assets = new Set(paths.map(path=>new URL(path,scope).href));
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll([...assets].map(url=>new Request(url,{cache:"reload"})));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()){
      if(key.startsWith("rhythmic-geometry:"+scope+":")&&key!==CACHE)await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  const req=event.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  // Não intercepta rotas de autenticação ou outros sites.
  const navigation=req.mode==="navigate"&&(url.pathname===new URL(scope).pathname||url.pathname===new URL(shell).pathname);
  if(navigation){
    event.respondWith((async()=>{
      try { return await fetch(req); }
      catch(error) {
        const cache=await caches.open(CACHE);
        return (await cache.match(shell))||Response.error();
      }
    })());
  }else if(assets.has(url.href)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      return (await cache.match(url.href))||fetch(req);
    })());
  }
});
