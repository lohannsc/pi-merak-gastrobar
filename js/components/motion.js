/** Motion: animações de entrada ao rolar, navbar dinâmica, parallax do hero e barra de progresso. Sem dependências. */
const Motion = {
  SELETOR: '.section-title, .eyebrow, .display, .produto, .galeria-item, .painel, .filtros, .item-carrinho, .merak-footer .col-md-4, .page-top .col-lg-6',
  init() {
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('motion');
    this.barraProgresso();
    this.navbarScroll();
    if (reduzido) return; // respeita quem desativou animações no sistema
    this.revelar();
    this.parallaxHero();
  },
  revelar() {
    const io = new IntersectionObserver((entradas) => entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visivel');
      io.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    const observar = (raiz) => raiz.querySelectorAll(this.SELETOR).forEach((el) => {
      if (el.dataset.revelar) return;
      el.dataset.revelar = '1';
      // atraso escalonado entre irmãos (cards, fotos)
      const irmaos = [...el.parentElement.parentElement.children];
      el.style.setProperty('--atraso', `${Math.min(irmaos.indexOf(el.parentElement), 5) * 80}ms`);
      io.observe(el);
    });
    observar(document);
    // cards são renderizados via JS (filtros do cardápio): observa o que for inserido depois
    new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && observar(n.parentElement || n))))
      .observe(document.body, { childList: true, subtree: true });
  },
  navbarScroll() {
    const nav = () => document.querySelector('.merak-navbar');
    const atualizar = () => nav()?.classList.toggle('rolada', scrollY > 40);
    addEventListener('scroll', atualizar, { passive: true });
    atualizar();
  },
  parallaxHero() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    let pendente = false;
    addEventListener('scroll', () => {
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(() => {
        hero.style.backgroundPositionY = `${scrollY * 0.35}px`;
        hero.querySelector('.hero-content').style.opacity = Math.max(1 - scrollY / 500, 0);
        pendente = false;
      });
    }, { passive: true });
  },
  barraProgresso() {
    const barra = document.createElement('div');
    barra.className = 'progresso-scroll';
    document.body.appendChild(barra);
    const atualizar = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      barra.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    };
    addEventListener('scroll', atualizar, { passive: true });
    addEventListener('resize', atualizar);
  }
};
