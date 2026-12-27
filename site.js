/* SolvikDesk Free Tools — tiny shared bootstrapper.
   Applies CONFIG (config.js) to every CTA, price and promo code on the page.
   No cookies, no analytics, no network requests. */
(function () {
  'use strict';
  var C = window.CONFIG || {};
  var url = C.checkoutUrl || 'https://buy.polar.sh/polar_cl_715Qgvx0emaWNIWtZNILdkzhWgr2QflFcEjjM3fYRwB';

  if (C.promoAutoApply !== false && C.promoCode) {
    url += (url.indexOf('?') < 0 ? '?' : '&') + 'discount_code=' + encodeURIComponent(C.promoCode);
  }

  document.querySelectorAll('a[data-checkout], a[data-gumroad]').forEach(function (a) {
    a.setAttribute('href', url);
  });
  if (C.launchPrice != null) {
    document.querySelectorAll('[data-price-launch]').forEach(function (el) {
      el.textContent = '$' + C.launchPrice;
    });
  }
  if (C.regularPrice != null) {
    document.querySelectorAll('[data-price-regular]').forEach(function (el) {
      el.textContent = '$' + C.regularPrice;
    });
  }
  if (C.promoCode) {
    document.querySelectorAll('[data-promo]').forEach(function (el) {
      el.textContent = C.promoCode;
    });
  }
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
