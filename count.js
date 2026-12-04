// GleeFree visit counter. No cookies, no storage, no IDs.
// Sends the page path, the referring site (host only), any utm_ tags and a device size class.
(() => {
  try {
    if (location.hostname !== 'gleefree.com' && location.hostname !== 'www.gleefree.com') return;
    if (navigator.webdriver || /bot|crawl|spider|slurp|preview/i.test(navigator.userAgent)) return;
    const q = new URLSearchParams(location.search);
    let ref = null;
    try { ref = document.referrer ? new URL(document.referrer).hostname : null; } catch {}
    const w = Math.min(screen.width, innerWidth || screen.width);
    fetch('https://ixiiarmnooncbxwizlyl.supabase.co/rest/v1/rpc/log_site_view', {
      method: 'POST',
      keepalive: true,
      headers: { apikey: 'sb_publishable_7oviAvHEFNDUSbemmdU3Tw_ubdSI09f', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        p_path: location.pathname,
        p_referrer_host: ref,
        p_utm_source: q.get('utm_source'),
        p_utm_medium: q.get('utm_medium'),
        p_utm_campaign: q.get('utm_campaign'),
        p_device: w < 768 ? 'mobile' : w < 1100 ? 'tablet' : 'desktop',
      }),
    }).catch(() => {});
  } catch {}
})();
