<div align="center">

<img src="public/img/logo.webp" alt="Logo do Merak Gastrobar" width="110" />

# Merak Gastrobar

**Site institucional com cardápio interativo, pedidos e reservas pelo WhatsApp.**

Projeto Integrador · Sistemas para Internet · 2º período

![React](https://img.shields.io/badge/React-19-24322a?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-24322a?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-24322a?logo=reactrouter&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-puro-24322a?logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-24322a?logo=vercel&logoColor=white)

</div>

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Equipe](#equipe)
- [Páginas](#páginas)
- [Funcionalidades](#funcionalidades)
- [Requisitos e regras de negócio](#requisitos-e-regras-de-negócio)
- [Tecnologias](#tecnologias)
- [Estrutura do código](#estrutura-do-código)
- [Identidade visual](#identidade-visual)
- [Desempenho, SEO e segurança](#desempenho-seo-e-segurança)
- [Como executar](#como-executar)
- [Publicação](#publicação)
- [Créditos](#créditos)

## Sobre o projeto

O **Merak Gastrobar** é um bar e restaurante em Palmas (TO), conhecido pela cozinha autoral, pela coquetelaria e pelo ambiente arborizado. Este site foi criado como **Projeto Integrador** do 2º período do curso de **Sistemas para Internet**, com o tema _Página de Portfólio com interação_.

O objetivo foi construir uma página com a identidade visual real da casa, em que o cliente pode:

- conhecer o espaço e a história do Merak;
- consultar o **cardápio completo** (239 itens reais, em 10 categorias);
- montar um **pedido** e enviá-lo pelo WhatsApp;
- **reservar uma mesa** e entrar em **contato**.

## Equipe

| Integrante | GitHub |
| --- | --- |
| **Lohanne Castro** | [@lohannsc](https://github.com/lohannsc) |
| **Marcos Guida** | — |
| **Rafael Sabino** | — |

## Páginas

### Início

Capa com foto em tela cheia, apresentação da casa, pratos em destaque, ambientes e o Happy Hour.

![Página inicial](docs/screenshots/inicio.webp)

![Destaques da casa](docs/screenshots/destaques.webp)

### Cardápio

Os 239 itens do cardápio oficial, filtrados por categoria, com botão para adicionar ao pedido.

![Cardápio](docs/screenshots/cardapio.webp)

### A Casa

História do Merak, portfólio de fotos, formulário de reserva e de contato, com mapa.

![Portfólio](docs/screenshots/portfolio.webp)

![Reservas](docs/screenshots/reservas.webp)

### Pedido

Resumo do pedido com quantidades e total. O cliente informa nome, WhatsApp, modalidade (mesa, retirada ou delivery), número da mesa ou endereço, e o pedido é enviado ao WhatsApp do Merak com um código único (ex.: `MRK-261204-AWDP`).

![Pedido](docs/screenshots/pedido.webp)

### Versão para celular

<p>
  <img src="docs/screenshots/mobile-inicio.webp" alt="Página inicial no celular" width="260" />
  &nbsp;
  <img src="docs/screenshots/mobile-cardapio.webp" alt="Cardápio no celular" width="260" />
</p>

## Funcionalidades

- **Cardápio filtrável** por 10 categorias, com foto de cada categoria.
- **Pedido** com adicionar, aumentar, diminuir, remover e esvaziar itens.
- **Pedido salvo no navegador**: continua lá ao trocar de página ou recarregar.
- **Envio do pedido pelo WhatsApp do Merak**, já formatado, com código do pedido, nome e WhatsApp do cliente, modalidade, mesa ou endereço e observações.
- **Reserva de mesa** com nome, WhatsApp, data, horário e número de pessoas, também enviada pelo WhatsApp.
- **Formulário de contato** com validação dos campos.
- **Animações suaves** ao rolar a página, que são desligadas para quem ativou "reduzir movimento" no sistema.
- **Layout responsivo** para celular, tablet e computador, com menu em tela cheia no celular.

## Requisitos e regras de negócio

**Requisitos funcionais**

| Código | Descrição |
| --- | --- |
| RF01 | Menu e rodapé padronizados em todas as páginas, com contador do pedido. |
| RF02 | Página inicial com capa em tela cheia e 3 pratos em destaque. |
| RF03 | Cardápio com filtro por categoria. |
| RF04 | Pedido: adicionar, alterar quantidade, remover e esvaziar. |
| RF05 | Pedido salvo no `localStorage` entre páginas e recargas. |
| RF06 | Finalização do pedido pelo WhatsApp com código gerado, dados do cliente, mesa ou endereço e observações. |
| RF07 | Solicitação de reserva pelo WhatsApp. |
| RF08 | Portfólio de fotos e formulário de contato. |

**Regras de negócio**

| Código | Descrição |
| --- | --- |
| RN01 | Adicionar um produto que já está no pedido aumenta a quantidade, sem repetir a linha. |
| RN02 | Quantidade zero remove o item do pedido. |
| RN03 | Pedido vazio não pode ser finalizado. |
| RN04 | Nome e preço vêm sempre do cardápio, nunca do que está salvo no navegador. |

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| [React 19](https://react.dev) | Componentes, estado do pedido e título/descrição de cada página |
| [React Router 7](https://reactrouter.com) | Navegação entre as páginas com endereços limpos (`/cardapio`) |
| [Vite 7](https://vite.dev) | Servidor de desenvolvimento e build de produção |
| CSS3 | Todo o visual, sem framework: Grid, Flexbox, variáveis e media queries |
| JavaScript (ES2022) | Lógica do pedido, formulários e animações |
| [Prettier](https://prettier.io) | Formatação padronizada do código |
| [Vercel](https://vercel.com) | Hospedagem, HTTPS e cabeçalhos de segurança |

## Estrutura do código

```
pi-merak-gastrobar/
├── public/
│   ├── fonts/                 Fontes Playfair Display e Jost (servidas pelo próprio site)
│   ├── img/                   Logo, fotos da casa e do cardápio (WebP)
│   ├── robots.txt             Regras para buscadores
│   └── sitemap.xml            Mapa do site para o Google
├── scripts/
│   └── prerender.js           Gera o HTML pronto de cada página no build
├── src/
│   ├── components/            Partes reaproveitadas em várias páginas
│   │   ├── Cabecalho.jsx      Sobretítulo + título das seções
│   │   ├── Footer.jsx         Rodapé com endereço, horários e redes
│   │   ├── Navbar.jsx         Menu fixo, com versão para celular
│   │   ├── Seo.jsx            Título, descrição e link canônico da página
│   │   └── Toast.jsx          Aviso "adicionado ao pedido"
│   ├── context/
│   │   └── CarrinhoContext.jsx  Estado do pedido e regras de negócio
│   ├── data/
│   │   └── cardapio.js        Os 239 itens do cardápio e as categorias
│   ├── hooks/
│   │   └── useReveal.js       Animação de entrada ao rolar a página
│   ├── pages/                 Uma página por arquivo
│   │   ├── Home.jsx
│   │   ├── Cardapio.jsx
│   │   ├── Sobre.jsx          A Casa, portfólio, reservas e contato
│   │   └── Carrinho.jsx
│   ├── utils/
│   │   └── formatar.js        Formatação de moeda (R$)
│   ├── App.jsx                Rotas e layout
│   ├── config.js              Contato, horários e link do WhatsApp
│   ├── entry-server.jsx       Renderização das páginas no build
│   ├── main.jsx               Ponto de entrada no navegador
│   └── styles.css             Estilos, organizados por seção
├── index.html
├── vercel.json                Rotas e cabeçalhos de segurança
└── package.json
```

Cada pasta tem uma responsabilidade só:

- **`data`** guarda os dados.
- **`context`** guarda o estado e as regras de negócio.
- **`components`** e **`pages`** cuidam da interface.

Para alterar um preço basta editar `src/data/cardapio.js`. Para mudar o telefone, basta editar `src/config.js`.

## Identidade visual

O visual segue o cardápio oficial do Merak, em uma versão de **luxo minimalista**: muito espaço livre, tipografia elegante e poucas cores.

| Cor | Hex | Uso |
| --- | --- | --- |
| Marfim | `#F5F3EE` | Fundo das páginas |
| Verde-musgo | `#24322A` | Botões, faixas e rodapé |
| Tinta | `#141C17` | Textos e títulos |
| Cobre | `#8C5A26` | Destaques, preços e sobretítulos |

- **Títulos:** Playfair Display
- **Textos:** Jost

## Desempenho, SEO e segurança

### Desempenho

Medido com o Lighthouse, a mesma ferramenta usada pelo PageSpeed Insights.

| Página | Celular | Computador | Acessibilidade | Boas práticas | SEO |
| --- | :-: | :-: | :-: | :-: | :-: |
| Início | 93 | 99 | 100 | 100 | 100 |
| Cardápio | 97 | 100 | 100 | 100 | 100 |
| A Casa | 95 | 99 | 100 | 100 | 100 |
| Pedido | 99 | 100 | 100 | 100 | — ¹ |

¹ A página de pedido é marcada para **não aparecer no Google**, de propósito.

O que foi feito para chegar a esses números:

- **HTML pronto no build:** cada página é gerada antes (pré-renderização), então o conteúdo aparece antes mesmo do JavaScript carregar.
- **Imagens em WebP** no tamanho certo para cada tela. A capa tem 3 versões (768, 960 e 1920 px).
- **Fontes servidas pelo próprio site**, carregadas com prioridade, sem depender do Google Fonts e sem o texto "pular" ao trocar de fonte.
- **Imagens abaixo da dobra** carregadas só quando o visitante chega perto delas (`loading="lazy"`).
- **Cache longo** para fontes, imagens e arquivos do build.

### SEO

- Título e descrição próprios em cada página, além de link canônico.
- Dados estruturados de **restaurante** (schema.org), com endereço, telefone e horários, para o Google mostrar essas informações na busca.
- Tags Open Graph para a prévia ao compartilhar o link no WhatsApp e nas redes.
- `robots.txt` e `sitemap.xml`.
- Endereços limpos (`/cardapio`, `/sobre`) e hierarquia de títulos correta (um `h1` por página).

### Segurança

- **Content Security Policy:** o navegador só executa scripts, estilos e fontes do próprio site, o que bloqueia injeção de código (XSS). O único conteúdo externo permitido é o mapa do Google.
- **Proteção contra clickjacking:** o site não pode ser aberto dentro de outro site (`X-Frame-Options` e `frame-ancestors`).
- **HTTPS obrigatório** (`Strict-Transport-Security`), `nosniff`, `Referrer-Policy` e bloqueio de câmera, microfone e localização (`Permissions-Policy`).
- **Pedido à prova de adulteração:** o navegador guarda só o código e a quantidade de cada item. Nome e preço são sempre buscados no cardápio, e dados inválidos são descartados.
- **Formulários com limites:** tamanho máximo, tipos corretos (e-mail, telefone, data) e data de reserva a partir de hoje.
- **Links externos** abertos com `noopener noreferrer`.
- **Nenhuma senha ou chave** no código. O site não tem banco de dados nem servidor próprio.

## Como executar

Pré-requisito: [Node.js](https://nodejs.org) 20.19 ou mais recente.

```bash
git clone https://github.com/lohannsc/pi-merak-gastrobar.git
cd pi-merak-gastrobar
npm install
npm run dev
```

O site abre em http://localhost:5173.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Abre a versão de produção localmente |
| `npm run format` | Formata o código com o Prettier |

## Publicação

O site é publicado na **Vercel**:

1. Em [vercel.com/new](https://vercel.com/new), importe este repositório.
2. A Vercel detecta o Vite sozinha (build `npm run build`, pasta `dist`). Clique em **Deploy**.
3. Depois disso, cada `git push` na `main` publica uma nova versão automaticamente.

Para usar um **domínio próprio**:

1. Adicione o domínio em **Settings → Domains** na Vercel.
2. Configure o DNS conforme indicado pela Vercel.
3. Atualize o endereço em `SITE_URL` (`src/config.js`), no `index.html`, no `robots.txt` e no `sitemap.xml`.

## Créditos

- **Fotos dos pratos, do espaço e logo:** cardápio oficial e redes sociais do Merak Gastrobar.
- **Fotos das categorias Saladas, Sem álcool, Cervejas e Destilados:** [Unsplash](https://unsplash.com).
- **Fontes:** Playfair Display e Jost, ambas de licença livre (SIL Open Font License).

---

<div align="center">
Feito por estudantes de Sistemas para Internet · 2026
</div>
