// Đổi số phiên bản mỗi khi sửa code để điện thoại tải bản mới
var CACHE = "ghep-van-mau-v10";
var FILES = ["./", "./index.html", "./templates.js", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

function save(req, res) {
  var copy = res.clone();
  caches.open(CACHE).then(function (c) { c.put(req, copy); });
}

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var isTemplates = new URL(e.request.url).pathname.endsWith("/templates.js");
  if (isTemplates) {
    // Văn mẫu: ưu tiên bản mới từ mạng, mất mạng thì dùng bản đã lưu
    e.respondWith(
      fetch(e.request).then(function (res) { save(e.request, res); return res; })
        .catch(function () { return caches.match(e.request); })
    );
    return;
  }
  // File còn lại: ưu tiên bản đã lưu (chạy offline), cập nhật ngầm
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      var net = fetch(e.request).then(function (res) { save(e.request, res); return res; })
        .catch(function () { return hit; });
      return hit || net;
    })
  );
});
