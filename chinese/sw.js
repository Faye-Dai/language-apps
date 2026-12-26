// Offline cache for Hànyǔ. The version changes whenever any file changes.
const CACHE="hanyu-671aac640c";
const FILES=["./", "drills.js", "fonts/Literata-latin-a7ad7a.woff2", "fonts/Literata-latin-ext-03de30.woff2", "fonts/SourceSans3-latin-114a0e.woff2", "fonts/SourceSans3-latin-ext-ea449c.woff2", "fonts/fonts.css", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "index.html", "manifest.webmanifest", "pinyin.js", "read.js", "words.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==="basic")c.put(r,res.clone());return res}).catch(()=>hit||(r.mode==="navigate"?c.match("./"):undefined));
  return hit||net})))});
