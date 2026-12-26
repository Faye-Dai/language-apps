// Offline cache for Wordbench. The version changes whenever any file changes.
const CACHE="wordbench-0cc9813900";
const FILES=["./", "fonts/NotoSans-greek-3ed6a8.woff2", "fonts/NotoSans-latin-4251c4.woff2", "fonts/NotoSans-latin-ext-e6c7dd.woff2", "fonts/RedHatDisplay-latin-b9044c.woff2", "fonts/RedHatDisplay-latin-ext-98a7ad.woff2", "fonts/RedHatText-latin-26011f.woff2", "fonts/RedHatText-latin-ext-ac1dc6.woff2", "fonts/fonts.css", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "index.html", "manifest.webmanifest", "read.js", "usage.js", "words.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==="basic")c.put(r,res.clone());return res}).catch(()=>hit||(r.mode==="navigate"?c.match("./"):undefined));
  return hit||net})))});
