// Service worker de notificaciones web (iPhone con la app en inicio, y navegadores).
// Firebase muestra solo la notificación y, al tocarla, abre el enlace que manda el bot (…/coach-app/?tab=hoy).
// La configuración pública la inserta tools/build-miniapp.mjs desde app/miniapp/firebase-web.json
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
const WEB_PUSH = /*FIREBASE_WEB*/{"config":{"apiKey":"AIzaSyAPSqRRYC6tzOh8vVrzxcPoHVjtoD8dg-0","authDomain":"coach-fitness-app-598ca.firebaseapp.com","projectId":"coach-fitness-app-598ca","storageBucket":"coach-fitness-app-598ca.firebasestorage.app","messagingSenderId":"211444006793","appId":"1:211444006793:web:fa71a9239d2a9039482b58"},"vapidKey":"BBD1vLIw6nLQmvU6uezLo0_JuBO152UdoxO2NOKwH3ae-Btqxd3C5eVVxLjZBNdmHjP5Pf_Cx66vVzjg2d0kKSw"}/*FIN*/;
if (WEB_PUSH.config) {
  firebase.initializeApp(WEB_PUSH.config);
  firebase.messaging();
}
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
