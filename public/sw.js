// NuLekol service worker: makes the site installable, opens saved lessons when there is no
// connection, and shows alerts. Pages with personal data are never cached here. Saved lessons
// are in the browser's database, put there by the learner (src/components/offline).
const CACHE = "nulekol-v3";
const SHELL = ["/offline.html", "/offline.js", "/icons/icon-192.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (SHELL.includes(url.pathname)) {
    // The newest copy when online, the kept one when not.
    event.respondWith(
      fetch(request).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          event.waitUntil(caches.open(CACHE).then((c) => c.put(url.pathname, copy)));
        }
        return res;
      }).catch(() => caches.match(url.pathname)),
    );
  } else if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match("/offline.html")));
  }
});

self.addEventListener("push", (event) => {
  let a = {};
  try {
    a = event.data.json();
  } catch {
    // Shown with the app's name below: browsers require every push to show something.
  }
  event.waitUntil(
    self.registration.showNotification(a.title || "NuLekol", {
      body: a.body || "", tag: a.tag, icon: "/icons/icon-192.png", badge: "/icons/badge-96.png", data: { url: a.url || "/notifications" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  // Only pages of this site.
  const url = new URL(event.notification.data?.url || "/notifications", self.location.origin);
  const to = url.origin === self.location.origin ? url.href : self.location.origin;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async (open) => {
      const w = open.find((c) => c.url === to);
      return w ? w.focus() : self.clients.openWindow(to);
    }),
  );
});
