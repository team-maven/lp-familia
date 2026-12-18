/*
  Rastreamento padrão Lucas Amodio (todas as LPs) — v2, 18/12/2026.
  Um GTM (GTM-PVJPVSSB) e um GA4 para tudo. Este arquivo é IGUAL em todas as páginas;
  o que muda por página fica no bloco "Contexto da página" no <head> (page_type, site_area, lp_id...).

  Eventos enviados para o dataLayer:
  - whatsapp_click → clique em qualquer link com data-wa (conversão principal), com detalhes:
      cta_id, cta_text, cta_area, cta_type, cta_position, service_name, wa_message,
      scroll_percent, max_scroll_percent, time_on_page_sec, wa_click_count,
      faq_open_count, sections_viewed, device_type, viewport, event_id
  - faq_open     → abriu uma pergunta das Dúvidas (faq_question, cta_area)
  - section_view → a seção apareceu na tela (section_name, section_index, section_total), 1x por seção
  A rolagem em % (25/50/75/90/100) é medida pelo próprio GTM (acionador de rolagem).

  Para marcar a área de um botão, use data-track-area no próprio elemento ou num pai.
*/
(() => {
  const dl = (window.dataLayer = window.dataLayer || []);
  const t0 = Date.now();
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim().slice(0, 100);
  const KEYS = ['cta_id', 'cta_text', 'cta_area', 'cta_type', 'cta_position', 'service_name', 'wa_message',
    'scroll_percent', 'max_scroll_percent', 'time_on_page_sec', 'wa_click_count', 'faq_open_count',
    'sections_viewed', 'device_type', 'viewport', 'lead_channel', 'faq_question',
    'section_name', 'section_index', 'section_total', 'event_id'];

  const state = { maxScroll: 0, waClicks: 0, faqOpens: 0, seen: new Set() };

  const scrollPct = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    return h > 0 ? Math.min(100, Math.round((scrollY / h) * 100)) : 100;
  };
  addEventListener('scroll', () => { state.maxScroll = Math.max(state.maxScroll, scrollPct()); }, { passive: true });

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
  const deviceOf = () => (innerWidth < 768 ? 'celular' : innerWidth < 1100 ? 'tablet' : 'computador');
  const serviceOf = (el) => {
    const card = el.closest('.case, .svc');
    const h = card && card.querySelector('h3');
    return h ? clean(h.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')) : '(nenhum)';
  };
  const messageOf = (el) => {
    try { return clean(new URL(el.href).searchParams.get('text')) || '(sem mensagem)'; }
    catch (e) { return '(sem mensagem)'; }
  };

  // Envia um evento. Limpa os parâmetros anteriores para não "vazarem" para o próximo evento.
  window.lpTrack = (event, params = {}) => {
    const reset = {};
    KEYS.forEach((k) => { reset[k] = undefined; });
    dl.push(reset);
    dl.push(Object.assign({ event, event_id: uid() }, params));
  };

  document.addEventListener('click', (e) => {
    const wa = e.target.closest('[data-wa]');
    if (wa) {
      state.waClicks += 1;
      const all = Array.from(document.querySelectorAll('[data-wa]'));
      lpTrack('whatsapp_click', {
        lead_channel: 'whatsapp',
        cta_id: wa.dataset.wa,
        cta_text: clean(wa.getAttribute('aria-label') || wa.textContent),
        cta_area: areaOf(wa),
        cta_type: typeOf(wa),
        cta_position: all.indexOf(wa) + 1,
        service_name: serviceOf(wa),
        wa_message: messageOf(wa),
        scroll_percent: scrollPct(),
        max_scroll_percent: Math.max(state.maxScroll, scrollPct()),
        time_on_page_sec: Math.round((Date.now() - t0) / 1000),
        wa_click_count: state.waClicks,
        faq_open_count: state.faqOpens,
        sections_viewed: state.seen.size,
        device_type: deviceOf(),
        viewport: innerWidth + 'x' + innerHeight,
      });
      return;
    }
    const faq = e.target.closest('.faq2-q, .faq-q');
    if (faq) {
      // o script da página abre/fecha a pergunta no mesmo clique; conferimos depois
      setTimeout(() => {
        if (faq.getAttribute('aria-expanded') === 'true') {
          state.faqOpens += 1;
          lpTrack('faq_open', { faq_question: clean(faq.textContent), cta_area: areaOf(faq) });
        }
      }, 0);
    }
  }, true);

  // Seções vistas: dispara 1x por seção quando 35% dela (ou meia tela) aparece.
  const secs = Array.from(document.querySelectorAll('section[data-track-area], footer[data-track-area]'));
  if ('IntersectionObserver' in window && secs.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const big = en.intersectionRatio >= 0.35 || en.intersectionRect.height >= innerHeight * 0.5;
        const name = en.target.dataset.trackArea;
        if (!big || state.seen.has(name)) return;
        state.seen.add(name);
        io.unobserve(en.target);
        lpTrack('section_view', { section_name: name, section_index: secs.indexOf(en.target) + 1, section_total: secs.length });
      });
    }, { threshold: [0, 0.1, 0.2, 0.35, 0.5] });
    secs.forEach((s) => io.observe(s));
  }
})();
