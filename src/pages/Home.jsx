import { Link } from 'react-router-dom';
import Cabecalho from '../components/Cabecalho';
import Seo from '../components/Seo';
import { useCarrinho } from '../context/CarrinhoContext';
import { DESTAQUES } from '../data/cardapio';
import useReveal from '../hooks/useReveal';
import { formatarMoeda } from '../utils/formatar';

const AMBIENTES = [
  { foto: '/img/espaco.webp', titulo: 'Salão', texto: 'Espaços amplos e arejados' },
  { foto: '/img/varanda.webp', titulo: 'Varanda', texto: 'Área externa arborizada' },
  { foto: '/img/cardapio/drink-happy-hour.webp', titulo: 'Bar', texto: 'Coquetelaria autoral' },
];

export default function Home() {
  const { adicionar } = useCarrinho();
  useReveal();

  return (
    <>
      <Seo
        descricao="Merak Gastrobar em Palmas - TO: cozinha autoral, coquetelaria, chopp e vinhos em um ambiente arborizado. Do almoço ao jantar."
        caminho="/"
      />

      <section className="hero">
        <img
          className="hero-img"
          src="/img/cardapio/polvo-pure.webp"
          srcSet="/img/cardapio/polvo-pure-768.webp 768w, /img/cardapio/polvo-pure-960.webp 960w, /img/cardapio/polvo-pure.webp 1920w"
          sizes="100vw"
          width="1920"
          height="814"
          alt=""
          fetchPriority="high"
        />
        <div className="hero-texto">
          <p className="sobretitulo">Gastrobar · Palmas, Tocantins</p>
          <h1>
            Do almoço ao jantar.
            <br />
            <em>Esse é o lugar.</em>
          </h1>
          <div className="hero-acoes">
            <Link to="/cardapio" className="btn">
              Conheça o cardápio
            </Link>
            <Link to="/sobre#reservas" className="link-seta">
              Reservar uma mesa
            </Link>
          </div>
        </div>
      </section>

      <section className="container secao intro">
        <div data-reveal>
          <p className="sobretitulo">A casa</p>
          <h2>Cozinha autoral, coquetelaria e vinhos em um só endereço.</h2>
        </div>
        <div data-reveal>
          <p>
            O Merak une pratos pensados para compartilhar, chopp na temperatura certa e uma carta de drinks
            assinada. Um ambiente arborizado, sereno e acolhedor, feito para longos almoços, happy hours e
            jantares.
          </p>
          <Link to="/sobre" className="link-seta">
            Nossa história
          </Link>
        </div>
      </section>

      <section className="container secao">
        <Cabecalho sobretitulo="Assinaturas" titulo="Destaques da casa" />
        <div className="grade-3">
          {DESTAQUES.map((produto) => (
            <article key={produto.id} className="cartao" data-reveal>
              <div className="cartao-img quadrada">
                <img src={produto.imagem} alt={produto.nome} loading="lazy" width="600" height="600" />
              </div>
              <div className="cartao-info">
                <h3>{produto.nome}</h3>
                <span className="preco">{formatarMoeda(produto.preco)}</span>
              </div>
              <p>{produto.descricao}</p>
              <button className="link-seta" onClick={() => adicionar(produto.id)}>
                Adicionar ao pedido
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="container secao">
        <Cabecalho sobretitulo="A experiência" titulo="Nossos ambientes" />
        <div className="grade-3">
          {AMBIENTES.map(({ foto, titulo, texto }) => (
            <article key={titulo} className="cartao" data-reveal>
              <div className="cartao-img">
                <img src={foto} alt={texto} loading="lazy" width="600" height="450" />
              </div>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="faixa-escura">
        <div className="container faixa-conteudo" data-reveal>
          <p className="sobretitulo">Happy hour</p>
          <h2>Chopp e caipirinha pela metade do preço</h2>
          <p>Segunda a sexta e domingo, das 16h às 20h. Aos sábados, Feijuca Merak das 11h às 14h30.</p>
          <Link to="/sobre#reservas" className="btn btn-claro">
            Reservar
          </Link>
        </div>
      </section>
    </>
  );
}
