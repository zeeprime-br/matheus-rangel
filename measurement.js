// Direct Google Ads measurement. Only the exact production hostname may load the tag.
(() => {
  'use strict';
  if (window.location.hostname !== 'drmatheusdomiciliar.com.br') return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
  });
  window.gtag('set', 'url_passthrough', true);
  window.gtag('set', 'ads_data_redaction', false);
  window.gtag('set', 'allow_ad_personalization_signals', false);
  window.gtag('js', new Date());
  window.gtag('config', 'AW-18426283976', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  // No contact URL, message, clinical information or visitor fields enter this API.
  window.trackWhatsappConversion = function (onComplete) {
    if (window.location.hostname !== 'drmatheusdomiciliar.com.br' || typeof window.gtag !== 'function') return false;
    window.gtag('event', 'conversion', {
      send_to: 'AW-18426283976/J4mkCPnOwPAcEMiPq9JE',
      event_callback: onComplete,
      event_timeout: 1200
    });
    return true;
  };

  // Failure to insert or load the remote tag must not prevent direct contact.
  try {
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18426283976';
    document.head.appendChild(tag);
  } catch (_) {
    // site.js owns an independent bounded navigation fallback.
  }
})();
