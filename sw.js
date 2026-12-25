/* Deja el juego disponible sin conexión */
const CAJA='otro-ojo-2';
const PIEZAS=['./','motor.js','personajes.js','fase1.js','fase2.js','fase3.js','fase4.js','cueva.js','fase5.js','fase6.js','fase7.js','fase8.js','historia.js','principal.js','manifest.webmanifest','iconos/icono-180.png','iconos/icono-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CAJA).then(c=>c.addAll(PIEZAS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('otro-ojo-')&&k!==CAJA).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
/* primero la red, para recibir las mejoras; si falla o tarda, lo guardado */
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{
  const caja=await caches.open(CAJA),clave=u.origin+u.pathname;
  const red=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)e.waitUntil(caja.put(clave,r.clone()));return r});
  const guardado=await caja.match(clave);
  if(!guardado)return red;
  return Promise.race([red.catch(()=>guardado),new Promise(s=>setTimeout(()=>s(guardado),3000))]);
 })());
});
