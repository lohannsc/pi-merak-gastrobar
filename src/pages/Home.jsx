import { Link } from 'react-router-dom';
import { cardapioRepository } from '../data/cardapioRepository';
import { useCarrinho } from '../context/CarrinhoContext';
import useReveal from '../hooks/useReveal';

const AMBIENTES = [
  ['img/espaco.jpg', 'Salão', 'Espaços amplos e arejados'],
  ['img/varanda.jpg', 'Varanda', 'Área externa arborizada'],
  ['img/cardapio/drink-happy-hour.jpg', 'Bar', 'Coquetelaria autoral'],
];

export default function Home() {
  useReveal();
  const { adicionar } = useCarrinho();
  const destaques = cardapioRepository.listarDestaques();

  return (
    <>
      <section className="hero">
        <img className="hero-img" src="img/cardapio/polvo-pure.jpg" alt="" />
        <div className="hero-texto">
          <p className="sobretitulo">Gastrobar · Palmas, Tocantins</p>
          <h1>Do almoço ao jantar.<br /><em>Esse é o lugar.</em></h1>
          <div className="hero-acoes">
            <Link to="/cardapio" className="btn">Conheça o cardápio</Link>
            <Link to="/sobre#reservas" className="link-seta">Reservar uma mesa</Link>
          </div>
        </div>
        <span className="hero-rolar" aria-hidden="true">Role</span>
      </section>

      <section className="container secao intro">
        <div data-reveal>
          <p className="sobretitulo">A casa</p>
          <h2>Cozinha autoral, coquetelaria e vinhos em um só endereço.</h2>
        </div>
        <div data-reveal style={{ '--atraso': '120ms' }}>
          <p>O Merak une pratos pensados para compartilhar, chopp na temperatura certa e uma carta de drinks assinada. Um ambiente arborizado, sereno e acolhedor, feito para longos almoços, happy hours e jantares.</p>
          <Link to="/sobre" className="link-seta">Nossa história</Link>
        </div>
      </section>

      <section className="container secao">
        <header className="secao-topo" data-reveal>
          <p className="sobretitulo">Assinaturas</p>
          <h2>Destaques da casa</h2>
        </header>
        <div className="destaques">
          {destaques.map((p, i) => (
            <article key={p.id} className="destaque" data-reveal style={{ '--atraso': `${i * 120}ms` }}>
              <div className="destaque-img"><img src={p.imagem} alt={p.nome} loading="lazy" /></div>
              <div className="destaque-info">
                <h3>{p.nome}</h3>
                <span className="preco">{p.precoFormatado}</span>
              </div>
              <p>{p.descricao}</p>
              <button className="link-seta" onClick={() => adicionar(p.id)}>Adicionar ao pedido</button>
            </article>
          ))}
        </div>
      </section>


<section className="container secao">
  <header className="secao-topo" data-reveal>
    <p className="sobretitulo">A experiência</p>
    <h2>Nossos ambientes</h2>
  </header>

  <div className="ambientes">
    {AMBIENTES.map(([src, titulo, txt], i) => (
      <article
        key={src}
        className="ambiente"
        data-reveal
        style={{ '--atraso': `${i * 120}ms` }}
      >
        <div className="ambiente-img">
          <img src={src} alt={txt} loading="lazy" />
        </div>
        <h3>{titulo}</h3>
        <p>{txt}</p>
      </article>
    ))}
  </div>
</section>


      <section className="faixa-escura">
        <div className="container faixa-conteudo" data-reveal>
          <p className="sobretitulo">Happy hour</p>
          <h2>Chopp e caipirinha pela metade do preço</h2>
          <p>Segunda a sexta e domingo, das 16h às 20h. Aos sábados, Feijuca Merak das 11h às 14h30.</p>
          <Link to="/sobre#reservas" className="btn btn-claro">Reservar</Link>
        </div>
      </section>
    </>
  );
}
