/* 비서실 페이지 — 홈 화면 설치를 위한 최소 service worker.
   캐시하지 않고 모든 요청을 그대로 네트워크로 보낸다(항상 최신 화면). */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){ /* 기본 네트워크 처리 */ });
