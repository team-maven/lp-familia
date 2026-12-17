/*
  Rastreamento padrão Lucas Amodio (site principal + todas as LPs).
  Um GTM (GTM-PVJPVSSB) e um GA4 para tudo. Este arquivo é igual em todas as páginas;
  o que muda por página fica no bloco "Contexto da página" no <head> (page_type, site_area, lp_id...).

  Eventos enviados para o dataLayer:
  - whatsapp_click     → clique em qualquer link com data-wa (conversão principal)
  - phone_click        → clique em link tel:
  - faq_open           → abriu uma pergunta das Dúvidas
  - checklist_complete → marcou todas as caixas do "O que é útil ter em mãos"

  Parâmetros de clique: cta_id, cta_text, cta_area, cta_type, lead_channel, event_id.
  Para marcar a área de um botão, use data-track-area no próprio elemento ou num pai.
*/
(() => {
  const dl = (window.dataLayer = window.dataLayer || []);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim().slice(0, 100);
  const areaOf = (el) => {
    const a = el.closest('[data-track-area]');
    if (a) return a.dataset.trackArea;
    const s = el.closest('section[id], footer, header');
    return s ? (s.id || s.tagName.toLowerCase()) : 'outro';
  };
  const typeOf = (el) =>
    el.classList.contains('wa-fab') ? 'flutuante'
    : el.closest('.case, .svc') ? 'card'
    : el.matches('.btn, .flow-go, .docs-cta') ? 'botao'
    : 'link';

  // Envia um evento. Limpa os parâmetros de clique para não "vazarem" para o próximo evento.
  window.lpTrack = (event, params = {}) => {
    dl.push({
      cta_id: undefined, cta_text: undefined, cta_area: undefined, cta_type: undefined,
      lead_channel: undefined, faq_question: undefined, checklist_id: undefined, event_id: undefined,
    });
    dl.push(Object.assign({ event, event_id: uid() }, params));
  };

  document.addEventListener('click', (e) => {
    const wa = e.target.closest('[data-wa]');
    if (wa) {
      lpTrack('whatsapp_click', {
        lead_channel: 'whatsapp',
        cta_id: wa.dataset.wa,
        cta_text: clean(wa.getAttribute('aria-label') || wa.textContent),
        cta_area: areaOf(wa),
        cta_type: typeOf(wa),
      });
      return;
    }
    const tel = e.target.closest('a[href^="tel:"]');
    if (tel) {
      lpTrack('phone_click', { lead_channel: 'telefone', cta_text: clean(tel.textContent), cta_area: areaOf(tel), cta_type: 'link' });
      return;
    }
    const faq = e.target.closest('.faq2-q, .faq-q');
    if (faq) {
      // o script da página abre/fecha a pergunta no mesmo clique; conferimos depois
      setTimeout(() => {
        if (faq.getAttribute('aria-expanded') === 'true') lpTrack('faq_open', { faq_question: clean(faq.textContent), cta_area: areaOf(faq) });
      }, 0);
    }
  }, true);
})();
