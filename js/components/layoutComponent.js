/** Component: navbar, rodapé e toast reutilizados em todas as páginas. */
class LayoutComponent {
  static render(pagina) {
    this.renderNavbar(pagina);
    this.renderFooter();
  }
  static renderNavbar(pagina) {
    const ativo = (p) => (pagina === p ? 'active' : '');
    const solida = pagina === 'inicio' ? '' : 'solid';
    document.getElementById('app-navbar').innerHTML = `
      <nav class="navbar navbar-expand-lg merak-navbar ${solida}">
        <div class="container">
          <a class="wordmark d-flex align-items-center gap-2" href="index.html"><img src="img/logo.png" alt="Logo Merak Gastrobar" class="logo"><span><b>MERAK</b><small>GASTROBAR</small></span></a>
          <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Abrir menu"><span class="navbar-toggler-icon"></span></button>
          <div class="collapse navbar-collapse" id="menu">
            <ul class="navbar-nav mx-auto gap-lg-4 py-3 py-lg-0">
              <li><a class="nav-link ${ativo('inicio')}" href="index.html">Início</a></li>
              <li><a class="nav-link ${ativo('cardapio')}" href="cardapio.html">Cardápio</a></li>
              <li><a class="nav-link ${ativo('sobre')}" href="sobre.html">Sobre nós</a></li>
              <li><a class="nav-link" href="sobre.html#portfolio">Portfólio</a></li>
              <li><a class="nav-link" href="sobre.html#contato">Contato</a></li>
            </ul>
            <a class="cart-link" href="carrinho.html">Carrinho (<span id="contador-carrinho">0</span>)</a>
          </div>
        </div>
      </nav>`;
    carrinhoService.subscribe(() => {
      const c = document.getElementById('contador-carrinho');
      c.textContent = carrinhoService.quantidadeTotal();
      c.animate?.([{ transform: 'scale(1.6)', color: 'var(--bronze)' }, { transform: 'scale(1)' }], { duration: 400, easing: 'ease-out' });
    });
  }
  static renderFooter() {
    document.getElementById('app-footer').innerHTML = `
      <footer class="merak-footer"><div class="container"><img src="img/logo.png" alt="Merak Gastrobar" class="logo-footer">
        <div class="row g-4">
          <div class="col-md-4"><h6>Merak Gastrobar</h6><p>Do almoço ao jantar. Esse é o lugar!</p>
            <a href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram</a> · <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></div>
          <div class="col-md-4"><h6>Endereço</h6><p>${CONFIG.endereco}</p><p><a href="tel:+${CONFIG.whatsapp}">${CONFIG.telefone}</a></p></div>
          <div class="col-md-4"><h6>Horários</h6><p class="mb-1">Seg: 16h–00h</p><p class="mb-1">Ter a Sex: 16h–01h</p><p>Sáb e Dom: 11h–01h</p></div>
        </div>
        <p class="text-center mt-4 mb-0 small">&copy; 2026 Merak Gastrobar — Projeto Integrador Web</p>
      </div></footer>
      <div class="toast-container position-fixed bottom-0 end-0 p-3">
        <div id="toast" class="toast" role="status"><div class="toast-body" id="toast-msg"></div></div>
      </div>`;
  }
  static notificar(msg) {
    document.getElementById('toast-msg').textContent = msg;
    bootstrap.Toast.getOrCreateInstance(document.getElementById('toast'), { delay: 2200 }).show();
  }
}
