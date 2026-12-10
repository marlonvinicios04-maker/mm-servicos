// Copia o Firebase para www/libs, para o APK funcionar sem depender de CDN.
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '..', 'www', 'libs');
fs.mkdirSync(out, { recursive: true });
for (const f of ['firebase-app-compat.js', 'firebase-auth-compat.js', 'firebase-firestore-compat.js']) {
  try {
    fs.copyFileSync(path.join(__dirname, '..', 'node_modules', 'firebase', f), path.join(out, f));
    console.log('ok  ', f);
  } catch (e) {
    console.warn('AVISO: não encontrei', f, '- o app usará a CDN do Google');
  }
}
