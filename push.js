// Web push for IIR (Firebase Cloud Messaging), called from Dart through
// window.iirPush. Works in Chrome/Edge/Firefox and, on iPhone, only when the
// site was added to the Home Screen.
(function () {
  var SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';
  var SCOPE = 'firebase-cloud-messaging-push-scope';
  var cfg = self.IIR_FIREBASE;
  var ready = null;

  function isIos() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function standalone() {
    return navigator.standalone === true ||
      window.matchMedia('(display-mode: standalone)').matches;
  }
  function supported() {
    return !!(cfg && cfg.apiKey && cfg.vapidKey && window.isSecureContext &&
      'serviceWorker' in navigator && 'Notification' in window && 'PushManager' in window);
  }
  function load(src) {
    return new Promise(function (ok, fail) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = ok;
      s.onerror = fail;
      document.head.appendChild(s);
    });
  }
  function messaging() {
    if (!ready) {
      ready = load(SDK + 'firebase-app-compat.js')
        .then(function () { return load(SDK + 'firebase-messaging-compat.js'); })
        .then(function () {
          var app = firebase.apps.length ? firebase.app() : firebase.initializeApp(cfg);
          return navigator.serviceWorker
            .register('firebase-messaging-sw.js', { scope: SCOPE })
            .then(function (reg) { return { m: firebase.messaging(app), reg: reg }; });
        });
      ready.catch(function () { ready = null; });
    }
    return ready;
  }
  function token() {
    if (!supported() || Notification.permission !== 'granted') return Promise.resolve('');
    return messaging()
      .then(function (x) {
        return x.m.getToken({ vapidKey: cfg.vapidKey, serviceWorkerRegistration: x.reg });
      })
      .then(function (t) { return t || ''; })
      .catch(function (e) { console.warn('web push:', e); return ''; });
  }

  window.iirPush = {
    state: function () {
      if (!cfg) return 'unsupported';
      if (isIos() && !standalone()) return 'home_screen';
      if (!supported()) return 'unsupported';
      if (Notification.permission === 'granted') return 'on';
      if (Notification.permission === 'denied') return 'denied';
      return 'off';
    },
    // Must run from a tap: Safari asks only then.
    enable: function () {
      if (!supported()) return Promise.resolve('');
      return Notification.requestPermission().then(token);
    },
    token: token,
    remove: function () {
      if (!supported() || Notification.permission !== 'granted') return Promise.resolve('');
      return messaging()
        .then(function (x) { return x.m.deleteToken(); })
        .then(function () { return ''; })
        .catch(function () { return ''; });
    },
  };
})();
