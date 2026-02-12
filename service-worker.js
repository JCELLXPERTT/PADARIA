self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("padaria-cache").then(cache => {
      return cache.addAll([
        "index.html",
        "manifest.json"
      ]);
    })
  );
});
