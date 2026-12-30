// Each release is cached as an entire shell. A pending update is activated only
// after old clients close, or when the person taps "Atualizar agora": the app
// installed on an iPhone can stay open for weeks. Never activated on its own.
const PREFIX="monkey-gestao-"+encodeURIComponent(self.registration.scope)+"-";
const CACHE=PREFIX+"estoque-20261229";
const ASSETS=["./","./index.html","./style.css","./core.js","./vault.js","./ui.js","./manifest.json","./icon-180.png","./icon-192.png","./icon-512.png"];
const assetURLs=ASSETS.map(asset=>new URL(asset,self.registration.scope));
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(assetURLs.map(url=>new Request(url.href,{cache:"reload"})))));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("message",event=>{
  if(event.data==="SKIP_WAITING")self.skipWaiting();
});
// Safari refuses a navigation answered with a redirected response, which happens
// when the host rewrites /index.html to /. A clean copy has no redirect flag.
const clean=response=>response.redirected?new Response(response.body,{status:response.status,headers:response.headers}):response;
self.addEventListener("fetch",event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=="GET"||url.origin!==self.location.origin||url.pathname.includes("/api/"))return;
  const asset=assetURLs.find(a=>a.pathname===url.pathname);
  if(!asset)return;
  // Match the canonical asset, even with a query string. All files belong to
  // the same release; never consult network for already precached files.
  event.respondWith(caches.open(CACHE).then(async cache=>{
    const stored=await cache.match(asset.href);
    if(stored)return clean(stored);
    const response=await fetch(request);
    if(response.ok&&response.type==="basic")await cache.put(asset.href,response.clone());
    return response;
  }));
});
