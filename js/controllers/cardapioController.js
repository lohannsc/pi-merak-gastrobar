/** Controller: renderiza produtos (Home e Cardápio) e trata filtros/adição. */
class CardapioController {
  static cardHTML(p, col) {
    return `<div class="${col}"><article class="produto">
      <img src="${p.imagem}" alt="${p.nome}" loading="lazy">
      <div class="produto-topo"><span>${p.nome}</span><span class="preco">${p.precoFormatado}</span></div>
      <p>${p.descricao}</p>
      <button class="btn btn-merak-outline" data-add="${p.id}">Adicionar ao Carrinho</button>
    </article></div>`;
  }
  static renderHome() {
    const el = document.getElementById('destaques-home');
    el.innerHTML = cardapioRepository.listarDestaques().map(p => this.cardHTML(p, 'col-md-4')).join('');
    this.bindAdicionar(el);
  }
  static renderCardapio() {
    const lista = document.getElementById('lista-cardapio');
    const filtros = document.getElementById('filtros-cardapio');
    const desenhar = (cat) => {
      lista.innerHTML = cardapioRepository.listarPorCategoria(cat).map(p => this.cardHTML(p, 'col-md-6 col-lg-4')).join('');
    };
    desenhar('todos');
    this.bindAdicionar(lista);
    filtros.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-cat]');
      if (!btn) return;
      filtros.querySelectorAll('button').forEach(b => b.className = 'btn btn-merak-outline');
      btn.className = 'btn btn-merak';
      desenhar(btn.dataset.cat);
    });
  }
  static bindAdicionar(container) {
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add]');
      if (!btn) return;
      const p = carrinhoService.adicionar(btn.dataset.add);
      if (p) LayoutComponent.notificar(`${p.nome} adicionado ao pedido`);
    });
  }
}
