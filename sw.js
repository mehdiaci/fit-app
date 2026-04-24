/* FitTrack — service worker minimal cache-first */
const CACHE='fittrack-v2';
const FILES=[
  './','index.html','main.css','manifest.json','icon.png',
  'data-exercises.js','data-foods.js','data-program-part1.js','data-program-part2.js','data-program.js',
  'progress.js','ui.js','sessions.js','nutrition.js','body.js','dashboard.js',
  'program.js','exercises.js','settings.js','app.js'
];
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).catch(()=>{})));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>k!==CACHE&&caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  e.respondWith(
    caches.match(req).then(r=>r||fetch(req).then(resp=>{
      const copy=resp.clone();
      caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});
      return resp;
    }).catch(()=>caches.match('index.html')))
  );
});
