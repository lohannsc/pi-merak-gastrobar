/** Controller: comanda, checkout via WhatsApp e formulário de reserva. */
class CarrinhoController {
  static init() {
    const box = document.getElementById('itens-carrinho');
    carrinhoService.subscribe((itens) => {
      box.innerHTML = itens.length ? itens.map(i => `
        <div class="item-carrinho">
          <div><div>${i.nome}</div><small class="muted">${CarrinhoService.moeda(i.preco)} cada</small></div>
          <div class="qtd">
            <button data-d="-1" data-id="${i.id}" aria-label="Diminuir">−</button><span>${i.quantidade}</span>
            <button data-d="1" data-id="${i.id}" aria-label="Aumentar">+</button>
            <strong class="ms-3">${CarrinhoService.moeda(i.preco * i.quantidade)}</strong>
            <button data-rm="${i.id}" aria-label="Remover">×</button>
          </div>
        </div>`).join('')
        : `<div class="vazio"><p>Seu carrinho está vazio.</p><a class="btn btn-merak" href="cardapio.html">Ver Cardápio</a></div>`;
      document.getElementById('total-carrinho').textContent = CarrinhoService.moeda(carrinhoService.valorTotal());
    });
    box.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.rm) carrinhoService.remover(b.dataset.rm);
      else if (b.dataset.d) carrinhoService.alterarQuantidade(b.dataset.id, Number(b.dataset.d));
    });
    document.getElementById('btn-limpar').addEventListener('click', () => carrinhoService.limpar());
    document.getElementById('btn-finalizar').addEventListener('click', () => this.finalizar());
  }
  static finalizar() {
    if (!carrinhoService.itens.length) { LayoutComponent.notificar('Adicione ao menos um item.'); return; } // RN03
    const linhas = carrinhoService.itens.map(i => `• ${i.quantidade}x ${i.nome} (${CarrinhoService.moeda(i.preco * i.quantidade)})`);
    const msg = `*Novo Pedido - Merak Gastrobar*\n*Modalidade:* ${document.getElementById('modalidade').value}\n*Obs/Mesa:* ${document.getElementById('obs').value || 'Nenhuma'}\n\n${linhas.join('\n')}\n\n*Total: ${CarrinhoService.moeda(carrinhoService.valorTotal())}*`;
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  }
  static initReserva() {
    const data = document.getElementById('rData');
    data.min = new Date().toISOString().split('T')[0];
    document.getElementById('formReserva').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = (id) => document.getElementById(id).value;
      const msg = `*Reserva - Merak Gastrobar*\nNome: ${v('rNome')}\nWhatsApp: ${v('rTel')}\nData: ${v('rData')} às ${v('rHora')}\nPessoas: ${v('rPessoas')}`;
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
    });
    // Contato: sem envio real (requisito pede só estrutura); apenas confirma e limpa.
    document.getElementById('formContato').addEventListener('submit', (e) => {
      e.preventDefault();
      LayoutComponent.notificar('Mensagem recebida! Retornaremos em breve.');
      e.target.reset();
    });
  }
}
