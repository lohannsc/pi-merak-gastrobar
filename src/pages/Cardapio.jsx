import { useState } from "react";
import { cardapioRepository } from "../data/cardapioRepository";
import { useCarrinho } from "../context/CarrinhoContext";
import useReveal from "../hooks/useReveal";

const CATEGORIAS = [
  ["entradas", "Entradas & Petiscos"],
  ["saladas", "Saladas"],
  ["individuais", "À la carte · Individuais"],
  ["compartilhados", "À la carte · Compartilhados"],
  ["sobremesas", "Sobremesas"],
  ["drinks", "Drinks"],
  ["sem-alcool", "Sem álcool"],
  ["cervejas", "Chopp & Cervejas"],
  ["destilados", "Destilados"],
  ["vinhos", "Vinhos & Espumantes"],
];

export default function Cardapio() {
  const [cat, setCat] = useState("entradas");
  const { adicionar } = useCarrinho();
  const itens = cardapioRepository.listarPorCategoria(cat);
  const titulo = CATEGORIAS.find(([c]) => c === cat)[1];
  useReveal([cat]);

  return (
    <div className="container pagina-topo">
      <header className="secao-topo">
        <p className="sobretitulo">Menu</p>
        <h1>Cardápio</h1>
      </header>

      <nav className="categorias" aria-label="Categorias do cardápio">
        {CATEGORIAS.map(([c, nome]) => (
          <button
            key={c}
            className={c === cat ? "ativa" : ""}
            onClick={() => setCat(c)}
            aria-pressed={c === cat}
          >
            {nome}
          </button>
        ))}
      </nav>

      <section key={cat} className="menu">
        <div className="menu-capa" data-reveal>
          <img src={itens[0]?.imagem} alt="" />
          <h2>{titulo}</h2>
        </div>
        <ul className="menu-lista">
          {itens.map((p, i) => (
            <li
              key={p.id}
              className="menu-item"
              data-reveal
              style={{ "--atraso": `${Math.min(i, 8) * 40}ms` }}
            >
              <div className="menu-linha">
                <h3>{p.nome}</h3>
                <span className="preco">{p.precoFormatado}</span>
              </div>
              {p.descricao && <p>{p.descricao}</p>}
              <button
                className="adicionar"
                onClick={() => adicionar(p.id)}
                aria-label={`Adicionar ${p.nome}`}
              >
                <span className="adicionar-icone" aria-hidden="true"></span>
                Adicionar pedido
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
