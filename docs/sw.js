/* Teman Umrah service worker — dijana oleh build_pwa.py */
const BUILD='2.2.1.f8591b';
const CORE_CACHE='tu-core-'+BUILD, MEDIA_CACHE='tu-media';
const CORE=["./", "index.html", "fonts/DigitalKhattIndoPak.woff2", "fonts/IMFellEnglish-Regular.woff2", "fonts/IMFellEnglish-Italic.woff2", "manifest.webmanifest", "assets.json", "version.json", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CORE_CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{ for(const k of await caches.keys()) if(k.startsWith('tu-core-') && k!==CORE_CACHE) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('message',e=>{ if(e.data==='SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==location.origin) return;
  const p=url.pathname;
  if(/\/(assets|version)\.json$/.test(p)){ e.respondWith(fetch(req,{cache:'no-store'}).catch(()=>caches.match(req,{ignoreSearch:true}))); return; }
  if(/\/(foto|audio|img)\//.test(p)){
    e.respondWith((async()=>{ const c=await caches.open(MEDIA_CACHE); const hit=await c.match(req,{ignoreSearch:true,ignoreVary:true});
      const rng=req.headers.get('range');
      if(hit && rng){ const b=await hit.blob(); const m=/bytes=(\d+)-(\d*)/.exec(rng); const st=+m[1], en=m[2]?+m[2]:b.size-1;
        return new Response(b.slice(st,en+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${st}-${en}/${b.size}`,'Content-Length':String(en-st+1),'Accept-Ranges':'bytes'}}); }
      if(hit) return hit;
      try{ const r=await fetch(req); if(r.ok && r.status===200 && !req.headers.has('range')) c.put(new Request(url.pathname),r.clone()); return r; }catch(x){ return new Response('',{status:504}); } })()); return;
  }
  if(req.mode==='navigate'){ e.respondWith(caches.match('index.html',{cacheName:CORE_CACHE}).then(r=>r||fetch(req)).catch(()=>caches.match('./'))); return; }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req)));
});
