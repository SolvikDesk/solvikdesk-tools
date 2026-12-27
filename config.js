/* ══════════════════════════════════════════════════════════════════════
   SolvikDesk Free Tools — THE ONE CONFIG BLOCK TO EDIT
   ──────────────────────────────────────────────────────────────────────
   Store: Polar (polar.sh) — SolvikDesk organization, LIVE checkout.
   Replace CONFIG.checkoutUrl if the checkout link ever changes. Every
   CTA link, price and promo code across all pages is populated from
   this single block at runtime — nothing else in the HTML needs to change.

   LIVE Polar checkout link (regular $39 · LAUNCH24 = $24):
     https://buy.polar.sh/polar_cl_715Qgvx0emaWNIWtZNILdkzhWgr2QflFcEjjM3fYRwB
   ══════════════════════════════════════════════════════════════════════ */
window.CONFIG = {
  checkoutUrl: 'https://buy.polar.sh/polar_cl_715Qgvx0emaWNIWtZNILdkzhWgr2QflFcEjjM3fYRwB', // Polar LIVE checkout link
  promoCode: 'LAUNCH24',
  promoAutoApply: true, // appends ?discount_code=LAUNCH24 so the $24 launch price shows on checkout
  launchPrice: 24,
  regularPrice: 39,
  productName: 'FreelanceOS 2027',
  siteUrl: 'https://solvikdesk.github.io/solvikdesk-tools/'
};
