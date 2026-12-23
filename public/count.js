/* Visit counter for every site on askdevelopers.github.io (the agency site and each app site in public/<app>/).
   Cloudflare Web Analytics: free, no card, no cookies or local storage, no IP addresses kept. Counts appear in the
   Cloudflare dashboard (Analytics & Logs -> Web Analytics), filtered by path per site (/petpulse/, /layerwyn/, ...).
   Every page loads it with <script defer src="/count.js"></script>, and its CSP allows
   script-src https://static.cloudflareinsights.com and connect-src https://cloudflareinsights.com.
   TOKEN is the site token Cloudflare shows for askdevelopers.github.io. It is public by design (it ends up in every
   page anyway), not a secret. Empty = counter off. Only counts on the live domain, never on local previews. */
(function () {
  'use strict';
  var TOKEN = '';
  if (!TOKEN || location.hostname !== 'askdevelopers.github.io') return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN }));
  document.head.appendChild(s);
})();
