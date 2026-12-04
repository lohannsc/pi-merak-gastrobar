import { useState } from 'react';
import Cabecalho from '../components/Cabecalho';
import Seo from '../components/Seo';
import { useCarrinho } from '../context/CarrinhoContext';
import { CATEGORIAS, fotoDaCategoria, produtosDaCategoria } from '../data/cardapio';
import useReveal from '../hooks/useReveal';
import { formatarMoeda } from '../utils/formatar';

export default function Cardapio() {
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const { adicionar } = useCarrinho();
  useReveal(categoria.id);

  return (
    <div className="container pagina-topo">
      <Seo
        titulo="Cardápio"
        descricao="Cardápio completo do Merak Gastrobar: entradas, pratos à la carte, sobremesas, drinks autorais, cervejas, destilados e vinhos."
        caminho="/cardapio"
      />
      <Cabecalho sobretitulo="Menu" titulo="Cardápio" nivel={1} />

      <nav className="categorias" aria-label="Categorias do cardápio">
        {CATEGORIAS.map((item) => (
          <button
            key={item.id}
            className={item.id === categoria.id ? 'ativa' : undefined}
            onClick={() => setCategoria(item)}
            aria-pressed={item.id === categoria.id}
          >
            {item.nome}
          </button>
        ))}
      </nav>

      <section key={categoria.id} className="menu">
        <div className="menu-capa">
          <img src={fotoDaCategoria(categoria.id)} alt="" width="600" height="750" fetchPriority="high" />
          <h2>{categoria.nome}</h2>
        </div>

        <ul className="menu-lista">
          {produtosDaCategoria(categoria.id).map((produto) => (
            <li key={produto.id} className="menu-item" data-reveal>
              <div className="menu-linha">
                <h3>{produto.nome}</h3>
                <span className="preco">{formatarMoeda(produto.preco)}</span>
              </div>
              {produto.descricao && <p>{produto.descricao}</p>}
              <button
                className="adicionar"
                onClick={() => adicionar(produto.id)}
                aria-label={`Adicionar ${produto.nome} ao pedido`}
              >
                <span className="adicionar-icone" aria-hidden="true" />
                Adicionar ao pedido
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
