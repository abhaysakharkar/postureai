/**
 * PostureAI Service Worker
 * Scope: / (full origin)
 * This file is served at http://localhost:3333/sw.js
 *
 * Because it's served over http://localhost (not file://),
 * it registers successfully and can show OS-level notifications
 * that appear over any active application on the desktop.
 */

self.addEventListener('install', () => {
  console.log('[PostureAI SW] Installed');
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  console.log('[PostureAI SW] Activated');
  e.waitUntil(self.clients.claim());
});

// Main thread sends { type: 'NOTIFY', title, options } messages
self.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'NOTIFY') return;
  const { title, options } = e.data;
  e.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Handle notification clicks — focus the app tab
self.addEventListener('notificationclick', e => {
  e.notification.close();

  if (e.action === 'snooze') {
    // Snooze: just close, main thread handles cooldown
    return;
  }

  // Focus existing tab or open new one
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if (client.url.includes('localhost:3333') && 'focus' in client) {
          return client.focus();
        }
      }
      return clients.openWindow('http://localhost:3333');
    })
  );
});
