/* Topo por anúncio (Google Ads): ?tema=inventario | cartorio | conflito | holding | planejamento | exterior
   Sem parâmetro (ou tema desconhecido), o topo fica como está no HTML.
   Roda logo depois do topo, antes da primeira pintura, para não "piscar" o título padrão.
   O tema também vai para o GA4 como lp_theme (bloco "Contexto da página" no <head>). */
(() => {
  const L = '<br>Entenda o caminho mais seguro.';
  const temas = {
    inventario:   { h1: ['Precisa', 'abrir um', '<em>inventário?</em>'], lead: 'Em cartório ou na Justiça.' + L,
                    msg: 'Olá, Dr. Lucas. Preciso abrir um inventário e gostaria de orientação.' },
    cartorio:     { h1: ['Inventário em', '<em>cartório?</em>'], lead: 'Com herdeiros de acordo.' + L,
                    msg: 'Olá, Dr. Lucas. Preciso fazer um inventário e os herdeiros estão de acordo. Gostaria de orientação.' },
    conflito:     { h1: ['Herdeiros sem', '<em>acordo?</em>'], lead: 'Inventário judicial ou travado.' + L,
                    msg: 'Olá, Dr. Lucas. Preciso de orientação sobre um inventário com herdeiros sem acordo ou um processo travado.' },
    holding:      { h1: ['Pensando', 'em uma', '<em>holding?</em>'], lead: 'Imóveis, empresas e investimentos.' + L,
                    msg: 'Olá, Dr. Lucas. Gostaria de saber se uma holding familiar faz sentido para o meu patrimônio.' },
    planejamento: { h1: ['Planeje', 'a sua', '<em>sucessão</em>'], lead: 'Testamento e doações em vida.' + L,
                    msg: 'Olá, Dr. Lucas. Gostaria de orientação sobre planejamento sucessório, testamento e doações em vida.' },
    exterior:     { h1: ['Bens no', '<em>exterior?</em>'], lead: 'Trusts, offshores e investimentos.' + L,
                    msg: 'Olá, Dr. Lucas. Gostaria de orientação sobre bens ou investimentos no exterior na sucessão.' },
  };
  const id = new URLSearchParams(location.search).get('tema');
  const t = temas[id];
  if (!t) return;
  const h1 = document.querySelector('.hero h1');
  const lead = document.querySelector('.hero-lead');
  const cta = document.querySelector('.hero-ctas [data-wa]');
  if (h1) h1.innerHTML = t.h1.map((l) => '<span class="ln"><span>' + l + '</span></span>').join('');
  if (lead) lead.innerHTML = t.lead;
  if (cta) { cta.dataset.wa = id; cta.href = 'https://wa.me/5513997181600?text=' + encodeURIComponent(t.msg); }
})();
