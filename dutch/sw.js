// Offline cache for Woordjes. The version changes whenever any file changes.
const CACHE="woordjes-45c228cd69";
const FILES=["./", "exam.js", "fonts/Figtree-latin-7073ac.woff2", "fonts/Figtree-latin-ext-fd63b3.woff2", "fonts/YoungSerif-latin-e51b6d.woff2", "fonts/YoungSerif-latin-ext-efa207.woff2", "fonts/fonts.css", "grammar.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "index.html", "manifest.webmanifest", "read.js", "words.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==="basic")c.put(r,res.clone());return res}).catch(()=>hit||(r.mode==="navigate"?c.match("./"):undefined));
  return hit||net})))});
