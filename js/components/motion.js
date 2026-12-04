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
    this.tituloPalavras();
    this.marquee();
    this.inclinarCards();
    this.botoesMagneticos();
    this.brilhoCursor();
    this.transicaoPagina();
  },
  /** Título do hero entra palavra por palavra. */
  tituloPalavras() {
    const h = document.querySelector('.hero .display');
    if (!h) return;
    h.innerHTML = h.textContent.split(' ').map((p, i) => `<span class="palavra" style="--i:${i}">${p}</span>`).join(' ');
  },
  /** Faixa rolando com o Happy Hour, logo abaixo do hero. */
  marquee() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const txt = '<span>Happy Hour ✦ Chopp &amp; Caipirinha pela metade do preço ✦ Seg a Sex e Dom, 16h às 20h ✦ Feijuca Merak aos sábados ✦</span>';
    hero.insertAdjacentHTML('afterend', `<div class="marquee" aria-hidden="true"><div class="marquee-trilho">${txt.repeat(4)}</div></div>`);
  },
  /** Inclinação 3D dos cards seguindo o mouse (delegado: vale para cards criados depois). */
  inclinarCards() {
    if (!matchMedia('(hover: hover)').matches) return;
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest?.('.produto, .galeria-item');
      document.querySelectorAll('.inclinado').forEach((c) => c !== card && (c.classList.remove('inclinado'), c.style.transform = ''));
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add('inclinado');
      card.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
      card.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
      card.style.setProperty('--my', `${(y + 0.5) * 100}%`);
    });
  },
  /** Botões puxam levemente em direção ao cursor. */
  botoesMagneticos() {
    document.addEventListener('pointermove', (e) => {
      const b = e.target.closest?.('.btn-merak, .btn-merak-outline');
      document.querySelectorAll('.magnetico').forEach((m) => m !== b && (m.classList.remove('magnetico'), m.style.translate = ''));
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.classList.add('magnetico');
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`;
    });
  },
  /** Halo laranja suave que segue o cursor. */
  brilhoCursor() {
    if (!matchMedia('(hover: hover)').matches) return;
    const g = document.createElement('div');
    g.className = 'brilho-cursor';
    document.body.appendChild(g);
    addEventListener('pointermove', (e) => { g.style.translate = `${e.clientX}px ${e.clientY}px`; }, { passive: true });
  },
  /** Fade ao sair da página por links internos. */
  transicaoPagina() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href$=".html"], a[href*=".html#"]');
      if (!a || a.target || e.metaKey || e.ctrlKey || a.pathname === location.pathname) return;
      e.preventDefault();
      document.body.classList.add('saindo');
      setTimeout(() => (location.href = a.href), 350);
    });
    addEventListener('pageshow', () => document.body.classList.remove('saindo'));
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
