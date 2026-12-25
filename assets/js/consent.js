// Google Tag Manager est chargé seulement après l'accord du visiteur.
(() => {
  const banner = document.querySelector('.consent');
  const KEY = 'consent';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const save = (choice) => { try { localStorage.setItem(KEY, choice); } catch (e) { /* stockage indisponible */ } };

  // Tout est refusé au départ. La publicité reste toujours refusée.
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });

  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(banner.dataset.gtm)}`;
    document.head.append(script);
  };

  // Efface les témoins de Google Analytics, sur ce domaine et ses domaines parents.
  const clearCookies = () => {
    const parts = location.hostname.split('.');
    const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];
    document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => /^_ga/.test(n)).forEach((name) => {
      domains.forEach((d) => { document.cookie = `${name}=; max-age=0; path=/${d}`; });
    });
  };

  const choice = read();
  if (choice === 'granted') load();
  else if (choice !== 'denied') banner.hidden = false;

  banner.querySelectorAll('[data-consent]').forEach((b) => b.addEventListener('click', () => {
    save(b.dataset.consent);
    banner.hidden = true;
    if (b.dataset.consent === 'granted') return load();
    clearCookies();
    if (loaded) location.reload(); // Arrête un Tag Manager déjà chargé.
  }));

  document.querySelector('.consent-open').addEventListener('click', () => {
    banner.hidden = false;
    banner.querySelector('button').focus();
  });
})();
