# Arquitetura — Merak Gastrobar (React)

```
src/
  main.jsx                  ponto de entrada: Router + Provider do carrinho
  App.jsx                   rotas e layout (Navbar, Footer, Toast)
  config.js                 WhatsApp, endereço, telefone
  models/Produto.js         Model: produto e formatação de moeda
  data/cardapioRepository.js  Repository: os itens reais do cardápio
  context/CarrinhoContext.jsx Service: estado do pedido, regras RN01–RN03 e localStorage
  hooks/useReveal.js        animação de entrada ao rolar
  components/               Navbar, Footer, Toast
  pages/                    Home, Cardapio, Sobre (portfólio, reservas, contato), Carrinho
public/img/                 logo, fotos da casa e do cardápio
```

- **Rotas** (HashRouter, funciona em hospedagem estática): `/`, `/cardapio`, `/sobre`, `/carrinho`.
- **Estado:** o pedido fica num Context React e é salvo no localStorage a cada mudança.
- **Pedido e reserva** são enviados formatados para o WhatsApp da casa.
