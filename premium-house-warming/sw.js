const C='uv-premium-house-warming-v1';
var CORE=['./index.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-icon.png'];
self.addEventListener('install',function(e){ e.waitUntil((async function(){
  var c=await caches.open(C);
  for(var i=0;i<CORE.length;i++){ try{ await c.add(CORE[i]); }catch(err){} }
  try{ var r=await fetch('./index.html'); await c.put('./',r); }catch(err){}
  await self.skipWaiting();
})()); });
self.addEventListener('activate',function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch',function(e){ e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){ return r||fetch(e.request); })); });
