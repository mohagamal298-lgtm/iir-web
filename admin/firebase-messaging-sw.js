// Shows IIR pushes while the site is closed or in the background. A click
// opens the page the server set (fcm_options.link).
importScripts('firebase-config.js');
if (self.IIR_FIREBASE) {
  importScripts(
    'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
    'https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js',
  );
  firebase.initializeApp(self.IIR_FIREBASE);
  firebase.messaging();
}
