/* Barra de cookies (reutilizável no site e nas LPs).
   A escolha fica salva em localStorage 'cookie_consent' = 'granted' | 'denied'.
   O padrão (negado) é definido no <head>, antes do GTM. Aqui só mostramos a barra e atualizamos.
   Evento no dataLayer: consent_update, com consent_status. */
(() => {
  const bar = document.getElementById('cc-bar');
  if (!bar) return;
  const KEY = 'cookie_consent';
  const html = document.documentElement;
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const show = () => { bar.hidden = false; requestAnimationFrame(() => bar.classList.add('is-open')); html.classList.add('cc-open'); };
  const hide = () => { bar.classList.remove('is-open'); html.classList.remove('cc-open'); setTimeout(() => { bar.hidden = true; }, 300); };
  const set = (v) => {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    window.gtag && gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    (window.dataLayer = window.dataLayer || []).push({ event: 'consent_update', consent_status: v });
    hide();
  };
  bar.querySelector('.cc-accept').addEventListener('click', () => set('granted'));
  bar.querySelector('.cc-deny').addEventListener('click', () => set('denied'));
  const more = bar.querySelector('.cc-more');
  const priv = document.getElementById('privacy');
  if (more && priv) more.addEventListener('click', () => priv.showModal());
  document.querySelectorAll('.cc-reopen').forEach((b) => b.addEventListener('click', show));
  // Mostra a barra logo na entrada (assim a escolha acontece antes do primeiro clique).
  if (!get()) setTimeout(show, 600);
})();
