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

  /* Estilos del banner estándar de cookies (barra inferior limpia y coherente con la marca) */
  function injectStyles() {
    if (document.getElementById('may-ck-css')) return;
    var st = document.createElement('style');
    st.id = 'may-ck-css';
    st.textContent =
      '.may-ck{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:95;box-sizing:border-box;width:min(980px,calc(100vw - 28px));max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px - env(safe-area-inset-bottom,0px));overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:var(--card,#fff);color:var(--ink,#35102c);border:1.5px solid var(--ink,#35102c);border-radius:16px;padding:18px 22px;box-shadow:0 16px 40px -16px rgba(53,16,44,.28),6px 6px 0 var(--acc,#c2185b);font:14.5px/1.5 Figtree,system-ui,sans-serif;animation:mayCkIn .24s ease}' +
      '.may-ck *{box-sizing:border-box}' +
      '@keyframes mayCkIn{from{opacity:0;transform:translate(-50%,14px)}to{opacity:1;transform:translate(-50%,0)}}' +
      '.may-ck-row{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}' +
      '.may-ck-txt{flex:1 1 420px;min-width:0}' +
      '.may-ck-txt b{display:block;font:600 17px/1.2 Fraunces,Georgia,serif;color:var(--ink,#35102c);margin-bottom:4px}' +
      '.may-ck-txt p{margin:0;color:var(--soft,#7b5470);font-size:13.8px;line-height:1.45}' +
      '.may-ck-bt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;flex:none}' +
      '.may-ck-bt button,.may-ck-save button{min-height:40px;padding:0 16px;border-radius:9px;border:1.5px solid var(--ink,#35102c);font:600 13.8px Figtree,system-ui,sans-serif;cursor:pointer;white-space:nowrap;text-align:center;transition:transform .14s,background .14s}' +
      '.may-ck-bt button:hover,.may-ck-save button:hover{transform:translateY(-1px)}' +
      '.may-ck-ok{background:var(--deep,#35102c);color:#fff}' +
      '.may-ck-no{background:var(--card,#fff);color:var(--ink,#35102c)}' +
      '.may-ck-cfg{background:transparent!important;border-color:var(--line,#ecc8d6)!important;color:var(--soft,#7b5470)!important}' +
      '.may-ck-cfg:hover{color:var(--ink,#35102c)!important;border-color:var(--ink,#35102c)!important}' +
      '.may-ck-panel{margin-top:14px;padding-top:14px;border-top:1px solid var(--line,#ecc8d6);display:grid;grid-template-columns:minmax(0,1fr);gap:10px}' +
      '.may-ck-panel[hidden]{display:none!important}' +
      '.may-ck-opt{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 13px;border-radius:11px;background:var(--pk2,#fde6ee);border:1px solid var(--line,#ecc8d6);font-weight:400;font-size:14px;max-width:100%}' +
      '.may-ck-opt>div{min-width:0;flex:1}' +
      '.may-ck-opt strong{display:block;font-size:14px;line-height:1.3;font-weight:700;color:var(--ink,#35102c);margin-bottom:2px}' +
      '.may-ck-opt small{display:block;font-size:12.5px;line-height:1.4;font-weight:400;color:var(--soft,#7b5470);overflow-wrap:break-word}' +
      '.may-ck-opt input{width:20px;height:20px;margin:0;accent-color:var(--acc,#c2185b);flex:none;cursor:pointer}' +
      '.may-ck-lock{flex:none;display:inline-flex;align-items:center;font-size:11.5px;font-weight:700;line-height:1.2;color:var(--acc,#c2185b);background:var(--card,#fff);border:1px solid var(--line,#ecc8d6);border-radius:999px;padding:4px 10px;white-space:nowrap}' +
      '.may-ck-save{display:flex;justify-content:flex-end;gap:8px;margin-top:2px}' +
      '@media(max-width:640px){.may-ck{bottom:calc(12px + env(safe-area-inset-bottom,0px));width:calc(100vw - 24px);max-height:calc(100dvh - 32px - env(safe-area-inset-bottom,0px));padding:15px 14px;border-radius:14px;box-shadow:0 16px 40px -16px rgba(53,16,44,.28),4px 4px 0 var(--acc,#c2185b)}.may-ck-row{gap:14px}.may-ck-txt{flex:1 1 100%}.may-ck-bt{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.may-ck-bt button{width:100%;padding:0 12px;font-size:13.5px}.may-ck-bt .may-ck-ok{grid-column:1/-1}.may-ck-save button{width:100%;min-height:42px}}' +
      '@media(max-width:480px){.may-ck-opt{padding:11px 12px;gap:10px}.may-ck-opt-lock{flex-direction:column;align-items:flex-start;gap:8px}.may-ck-opt-lock>div{width:100%;flex:none}}';
    document.head.appendChild(st);
  }

  function closeBanner() {
    var el = document.getElementById('may-ck-banner');
    if (el) el.remove();
  }

  function showBanner(openPrefs) {
    injectStyles();
    closeBanner();
    var cur = getConsent();
    var analyticsOn = cur !== 'rejected';

    var box = document.createElement('aside');
    box.id = 'may-ck-banner';
    box.className = 'may-ck';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Aviso de cookies');
    box.innerHTML =
      '<div class="may-ck-row">' +
        '<div class="may-ck-txt">' +
          '<b>Utilizamos cookies</b>' +
          '<p>Utilizamos cookies propias y de terceros con fines analíticos para mejorar tu experiencia de navegación y conocer qué contenidos te resultan más útiles. Puedes aceptar todas las cookies, rechazar las no esenciales o configurar tus preferencias.</p>' +
        '</div>' +
        '<div class="may-ck-bt">' +
          '<button type="button" class="may-ck-cfg" data-ck="toggle" aria-expanded="' + (openPrefs ? 'true' : 'false') + '" aria-controls="may-ck-panel">Configurar</button>' +
          '<button type="button" class="may-ck-no" data-ck="reject">Rechazar</button>' +
          '<button type="button" class="may-ck-ok" data-ck="accept">Aceptar todas</button>' +
        '</div>' +
      '</div>' +
      '<div class="may-ck-panel" id="may-ck-panel"' + (openPrefs ? '' : ' hidden') + '>' +
        '<div class="may-ck-opt may-ck-opt-lock"><div><strong>Cookies técnicas o necesarias</strong><small>Imprescindibles para el funcionamiento básico de la web y recordar tu carrito.</small></div><span class="may-ck-lock">Siempre activas</span></div>' +
        '<label class="may-ck-opt" style="cursor:pointer"><div><strong>Cookies analíticas</strong><small>Nos permiten medir visitas y clics de forma anónima (Google Analytics y Microsoft Clarity) para mejorar la web.</small></div><input type="checkbox" id="may-ck-an"' + (analyticsOn ? ' checked' : '') + '></label>' +
        '<div class="may-ck-save"><button type="button" class="may-ck-ok" data-ck="save">Guardar preferencias</button></div>' +
      '</div>';

    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-ck]');
      if (!b) return;
      var act = b.dataset.ck;
      if (act === 'toggle') {
        var p = document.getElementById('may-ck-panel');
        if (p) {
          p.hidden = !p.hidden;
          b.setAttribute('aria-expanded', String(!p.hidden));
        }
        return;
      }
      if (act === 'accept') {
        setConsent('accepted');
        activateTrackers();
      } else if (act === 'reject') {
        setConsent('rejected');
      } else if (act === 'save') {
        var chk = document.getElementById('may-ck-an');
        if (chk && chk.checked) {
          setConsent('accepted');
          activateTrackers();
        } else {
          setConsent('rejected');
        }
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
