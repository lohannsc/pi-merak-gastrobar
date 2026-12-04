# Especificação de Requisitos — Merak Gastrobar

## Requisitos Funcionais
- **RF01** Navbar e rodapé padronizados em todas as páginas (contador do carrinho dinâmico).
- **RF02** Home com banner full-bleed e 3 destaques (foto, nome, preço, descrição, botão).
- **RF03** Cardápio com filtro por categoria (Todos, Pratos, Porções & Petiscos, Drinks, Chopp).
- **RF04** Carrinho: adicionar, aumentar/diminuir quantidade, remover e esvaziar.
- **RF05** Persistência do carrinho em localStorage entre páginas e recargas.
- **RF06** Finalização do pedido com modalidade e observações, enviada formatada por WhatsApp.
- **RF07** Solicitação de reserva (nome, WhatsApp, data, horário, pessoas) por WhatsApp.

## Requisitos Não Funcionais
- **RNF01** Responsivo (CSS Grid e media queries).
- **RNF02** Código modular em camadas: Model (`src/models`), Repository (`src/data`), Service/estado (`src/context`), Componentes e Páginas React.
- **RNF03** Identidade visual do cardápio, em estilo luxo minimalista: marfim #F5F3EE, verde-musgo #24322A, cobre #B5773A.
- **RNF04** Aplicação React (Vite): `npm install`, `npm run dev` para desenvolver e `npm run build` para publicar.

## Regras de Negócio
- **RN01** Produto repetido incrementa a quantidade, sem duplicar linha.
- **RN02** Quantidade zero remove o item.
- **RN03** Pedido vazio não pode ser finalizado.
