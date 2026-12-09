/* ZAMIN ilovasi: oddiy xizmat ishchisi. Ma'lumotlarni (API) hech qachon keshlamaydi. Sahifa — avval tarmoq, internet yo'q bo'lsa eski nusxa. */
var C = "zamin-v1";
self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k !== C; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener("fetch", function(e){
  var r = e.request; if (r.method !== "GET") return;
  var u = new URL(r.url); if (u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(function(res){ if (res && res.ok){ var cp = res.clone(); caches.open(C).then(function(c){ c.put(r, cp); }); } return res; }).catch(function(){ return caches.match(r).then(function(m){ return m || caches.match("zamin.html"); }); }));
});
