// Página: siempre la más nueva si hay internet; la guardada si no. GitHub y Gemini no pasan por aquí.
const C='gastos-app-1',BASE=['./','app.webmanifest','icono-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('gastos-app-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const fuente=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(u.origin!==location.origin&&!fuente)return;
  const raiz=new URL('./',location).pathname,pag=u.origin===location.origin&&(u.pathname===raiz||u.pathname===raiz+'index.html'),clave=pag?'./':r;
  e.respondWith((async()=>{const c=await caches.open(C);
    if(fuente){const g=await c.match(clave);if(g)return g}
    try{const n=await fetch(r);if(n.ok)e.waitUntil(c.put(clave,n.clone()));return n}
    catch(x){const g=await c.match(clave);if(g)return g;throw x}})());
});
