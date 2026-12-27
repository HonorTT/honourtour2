import Script from "next/script";

/* =========================================================
   GOOGLE TAG MANAGER
   Container GTM-5V98JT39 (the HONOR TOUR AND TRAVELS account),
   loaded on every page from the root
   layout. Tags, Analytics and conversion tracking are managed
   in the GTM dashboard, not in this code.

   The script runs after the page becomes interactive, so it
   does not slow down the first paint; the <noscript> iframe
   covers visitors with JavaScript switched off.
========================================================= */

export const GTM_ID = "GTM-5V98JT39";

export function GoogleTagManagerScript() {
  return (
    // lazyOnload: analytics waits until the page has finished loading, so it
    // never competes with the page's own scripts and pictures on a phone.
    <Script id="gtm-init" strategy="lazyOnload">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}

export function GoogleTagManagerNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
