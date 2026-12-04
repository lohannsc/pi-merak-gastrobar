# Arquitetura e Padrões de Projeto

Front-end em camadas (MVC adaptado), sem build.

| Camada | Arquivo | Responsabilidade |
|---|---|---|
| View | `*.html` | Estrutura semântica das 4 telas |
| Estilo | `css/variables.css`, `css/style.css` | Design tokens e componentes |
| Model | `js/models/Produto.js` | Entidade Produto |
| Repository | `js/data/cardapioRepository.js` | Fonte de dados do cardápio |
| Service | `js/services/carrinhoService.js` | Regras do carrinho + localStorage |
| Component | `js/components/layoutComponent.js` | Navbar, rodapé e toast |
| Controller | `js/controllers/*.js`, `js/main.js` | Eventos e renderização |

## Padrões
- **Singleton** — `CarrinhoService` tem instância única.
- **Observer** — `subscribe()` notifica navbar e comanda a cada mudança.
- **Repository** — isola os dados; trocar por API/BD não afeta as telas.
- **Component** — navbar/rodapé escritos uma vez e reutilizados.
- **Separation of Concerns** — HTML (estrutura), CSS (apresentação), JS (dados, regras, interface).
