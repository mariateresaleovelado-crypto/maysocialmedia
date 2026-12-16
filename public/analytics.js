/* May Social Media · Google Analytics 4 + Microsoft Clarity con consentimiento RGPD */
(function () {
  var CFG = window.__MAY_CFG || {};
  var GA4_ID = (CFG.ga4 || '').trim();
  var CLARITY_ID = (CFG.clarity || '').trim();
  var HAS_TRACKERS = Boolean(GA4_ID || CLARITY_ID);
  var KEY = 'may-consent-v1';
  var gaLoaded = false;
  var clarityLoaded = false;

  function getConsent() {
    try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; }
  }
  function setConsent(val) {
    try { localStorage.setItem(KEY, val); } catch (e) {}
  }

  function loadGA4() {
    if (!GA4_ID || gaLoaded) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      page_path: location.pathname,
      page_title: document.title
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID);
    document.head.appendChild(s);
  }

  function loadClarity() {
    if (!CLARITY_ID || clarityLoaded) return;
    clarityLoaded = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }

  function activateTrackers() {
    loadGA4();
    loadClarity();
  }

  window.mayTrack = function (eventName, params) {
    if (getConsent() !== 'accepted') return;
    var p = params || {};
    try {
      if (typeof window.gtag === 'function') window.gtag('event', eventName, p);
      if (typeof window.clarity === 'function') window.clarity('event', eventName);
    } catch (e) {}
  };

  window.mayPageView = function (path, title) {
    if (getConsent() !== 'accepted') return;
    try {
      if (typeof window.gtag === 'function' && GA4_ID) {
        window.gtag('event', 'page_view', {
          page_path: path || location.pathname,
          page_title: title || document.title,
          page_location: location.href
        });
      }
      if (typeof window.clarity === 'function') {
        window.clarity('set', 'page', path || location.pathname);
      }
    } catch (e) {}
  };

  /* Eventos automáticos globales (WhatsApp, email y teléfono) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('wa.me') !== -1) {
      window.mayTrack('click_whatsapp', {
        page_path: location.pathname,
        link_text: (a.textContent || '').trim().slice(0, 60)
      });
    } else if (href.indexOf('mailto:') === 0) {
      window.mayTrack('click_email', { page_path: location.pathname });
    } else if (href.indexOf('tel:') === 0) {
      window.mayTrack('click_phone', { page_path: location.pathname });
    }
  }, true);

  /* Estilos aislados del aviso RGPD */
  function injectStyles() {
    if (document.getElementById('may-ck-css')) return;
    var st = document.createElement('style');
    st.id = 'may-ck-css';
    st.textContent =
      '.may-ck{position:fixed;left:18px;bottom:18px;z-index:95;width:min(420px,calc(100vw - 36px));background:var(--card,#fff);color:var(--ink,#35102c);border:1.5px solid var(--ink,#35102c);border-radius:18px;padding:18px 20px;box-shadow:7px 7px 0 var(--acc,#c2185b);font:14.5px/1.5 Figtree,system-ui,sans-serif;animation:mayCkIn .25s ease}' +
      '@keyframes mayCkIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}' +
      '.may-ck-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}' +
      '.may-ck-top b{font:600 17px/1.2 Fraunces,Georgia,serif;color:var(--ink,#35102c)}' +
      '.may-ck-x{width:30px;height:30px;border-radius:8px;border:1px solid var(--line,#ecc8d6);background:transparent;color:var(--soft,#7b5470);cursor:pointer;font-size:15px;line-height:1}' +
      '.may-ck p{margin:0 0 12px;color:var(--soft,#7b5470);font-size:13.8px}' +
      '.may-ck-st{display:inline-block;margin-bottom:12px;padding:4px 10px;border-radius:99px;background:var(--pk2,#fde6ee);color:var(--acc,#c2185b);font-size:12px;font-weight:700}' +
      '.may-ck-bt{display:flex;flex-wrap:wrap;gap:8px}' +
      '.may-ck-bt button{flex:1 1 135px;min-height:40px;padding:0 14px;border-radius:9px;border:1.5px solid var(--ink,#35102c);font:600 13.8px Figtree,system-ui,sans-serif;cursor:pointer;transition:transform .14s}' +
      '.may-ck-bt button:hover{transform:translateY(-1px)}' +
      '.may-ck-ok{background:var(--deep,#35102c);color:#fff}' +
      '.may-ck-no{background:var(--card,#fff);color:var(--ink,#35102c)}' +
      '@media(max-width:480px){.may-ck{left:12px;right:12px;bottom:12px;width:auto}}';
    document.head.appendChild(st);
  }

  function closeBanner() {
    var el = document.getElementById('may-ck-banner');
    if (el) el.remove();
  }

  function showBanner(manual) {
    injectStyles();
    closeBanner();
    var cur = getConsent();
    var statusText = cur === 'accepted'
      ? 'Estado actual: analíticas activadas'
      : cur === 'rejected'
        ? 'Estado actual: solo esenciales (analíticas desactivadas)'
        : 'Sin cookies publicitarias · Tú decides';

    var box = document.createElement('aside');
    box.id = 'may-ck-banner';
    box.className = 'may-ck';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Preferencias de cookies y analíticas');
    box.innerHTML =
      '<div class="may-ck-top"><b>Privacidad y cookies</b>' +
      (manual ? '<button type="button" class="may-ck-x" aria-label="Cerrar">✕</button>' : '') +
      '</div>' +
      '<span class="may-ck-st">' + statusText + '</span>' +
      '<p>Usamos analíticas anónimas (Google Analytics y Microsoft Clarity) solo si aceptas, para entender qué servicios interesan más y mejorar la web. Nunca vendemos tus datos.</p>' +
      '<div class="may-ck-bt">' +
      '<button type="button" class="may-ck-ok" data-ck="accept">Aceptar analíticas</button>' +
      '<button type="button" class="may-ck-no" data-ck="reject">Solo esenciales</button>' +
      '</div>';

    box.addEventListener('click', function (e) {
      if (e.target.closest('.may-ck-x')) { closeBanner(); return; }
      var b = e.target.closest('button[data-ck]');
      if (!b) return;
      if (b.dataset.ck === 'accept') {
        setConsent('accepted');
        activateTrackers();
      } else {
        setConsent('rejected');
      }
      closeBanner();
    });
    document.body.appendChild(box);
  }

  window.openCookiePrefs = function () { showBanner(true); };

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-open-cookies]')) {
      e.preventDefault();
      showBanner(true);
    }
  });

  /* Inicio */
  var saved = getConsent();
  if (saved === 'accepted' && HAS_TRACKERS) {
    activateTrackers();
  } else if (!saved && HAS_TRACKERS) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { setTimeout(function () { showBanner(false); }, 450); });
    } else {
      setTimeout(function () { showBanner(false); }, 450);
    }
  }
})();
