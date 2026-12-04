/** Ponto de entrada: monta layout e inicializa o controller da página atual. */
document.addEventListener('DOMContentLoaded', () => {
  const pagina = document.body.dataset.page;
  LayoutComponent.render(pagina);
  Motion.init();
  if (pagina === 'inicio') CardapioController.renderHome();
  if (pagina === 'cardapio') CardapioController.renderCardapio();
  if (pagina === 'carrinho') CarrinhoController.init();
  if (pagina === 'sobre') CarrinhoController.initReserva();
});
