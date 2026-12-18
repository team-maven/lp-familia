/* Revelação ao rolar: marca as seções e liga .is-in quando entram na tela */
{
  const root = document.documentElement;
  if ('IntersectionObserver' in window) {
    root.classList.add('js-motion');
    const targets = document.querySelectorAll('.services, .about, .steps, .faq, .foot');
    targets.forEach(el => el.classList.add('rv'));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    targets.forEach(el => io.observe(el));
  }
}
{
  const cards = [...document.querySelectorAll('.svc')];
  const set = (card, open) => {
    card.classList.toggle('is-open', open);
    const b = card.querySelector('.svc-toggle');
    b.setAttribute('aria-expanded', open);
    card.querySelector('.svc-body .btn').tabIndex = open ? 0 : -1;
  };
  cards.forEach(card => {
    card.querySelector('.svc-toggle').addEventListener('click', () => {
      const open = !card.classList.contains('is-open');
      cards.forEach(c => c !== card && set(c, false));
      set(card, open);
      // No celular os cards ficam num carrossel: ao abrir um card cortado, o carrossel desliza até ele
      const grid = card.parentElement;
      if (open && grid.scrollWidth > grid.clientWidth + 1) {
        const pad = parseFloat(getComputedStyle(grid).scrollPaddingLeft) || 0;
        const left = card.offsetLeft - grid.offsetLeft - pad;
        const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
        grid.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
      }
    });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cards.forEach(c => set(c, false)); });
}

{
  const items = [...document.querySelectorAll('.faq-item')];
  items.forEach(item => {
    const b = item.querySelector('.faq-q');
    b.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', open);
    });
  });
}

{
  /* Fixa a altura da foto do FAQ na altura do conteúdo fechado, para ela não dar zoom quando uma pergunta abre */
  const grid = document.querySelector('.faq-grid');
  const photo = grid && grid.querySelector('.faq-photo');
  if (photo) {
    const desk = matchMedia('(min-width: 1001px)');
    let last = 0;
    const fix = () => {
      if (!desk.matches) { photo.classList.remove('is-fixed'); last = 0; return; }
      if (grid.querySelector('.faq-item.is-open') && last) return;
      if (innerWidth === last) return;
      photo.classList.remove('is-fixed');
      photo.style.setProperty('--faq-photo-h', grid.clientHeight + 'px');
      photo.classList.add('is-fixed');
      last = innerWidth;
    };
    addEventListener('load', fix);
    addEventListener('resize', () => { last = last && -1; fix(); });
    document.fonts && document.fonts.ready.then(() => { last = 0; fix(); });
    fix();
  }
}

{
  const dlg = document.querySelector('#privacy');
  if (dlg && dlg.showModal) {
    document.querySelectorAll('.privacy-trigger').forEach(b => b.addEventListener('click', () => dlg.showModal()));
    dlg.querySelector('.privacy-close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }
}
/* Botão flutuante do WhatsApp: aparece quando o botão do topo sai da tela e some no rodapé */
{
  const fab = document.querySelector('.wa-fab');
  const heroCta = document.querySelector('.hero-ctas [data-wa]');
  const foot = document.querySelector('.foot');
  if (fab && heroCta && 'IntersectionObserver' in window) {
    // com ?tema=, usa a mesma mensagem do botão do topo
    if (new URLSearchParams(location.search).get('tema')) fab.href = heroCta.href;
    let heroVisible = true, footVisible = false;
    let peeked = false;
    const sync = () => {
      const on = !heroVisible && !footVisible;
      fab.classList.toggle('is-on', on); fab.tabIndex = on ? 0 : -1;
      // na 1ª vez que aparece, mostra "Falar com o Dr. Lucas" por 4s (igual à LP Saúde)
      if (on && !peeked && !document.documentElement.classList.contains('cc-open')) {
        peeked = true;
        setTimeout(() => { fab.classList.add('peek'); setTimeout(() => fab.classList.remove('peek'), 4000); }, 1200);
      }
    };
    new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; sync(); }).observe(heroCta);
    if (foot) new IntersectionObserver(([e]) => { footVisible = e.isIntersecting; sync(); }, { threshold: 0.15 }).observe(foot);
    sync();
  }
}
