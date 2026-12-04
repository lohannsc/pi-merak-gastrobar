import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCarrinho } from '../context/CarrinhoContext';
import { moeda } from '../models/Produto';
import { whats } from '../config';

export default function Carrinho() {
  const { itens, alterarQuantidade, remover, limpar, valorTotal, notificar } = useCarrinho();
  const [modalidade, setModalidade] = useState('Consumo na mesa');
  const [obs, setObs] = useState('');

  const finalizar = () => { // RF06
    if (!itens.length) return notificar('Adicione ao menos um item.'); // RN03
    const linhas = itens.map((i) => `• ${i.quantidade}x ${i.nome} (${moeda(i.preco * i.quantidade)})`);
    whats(`*Novo Pedido - Merak Gastrobar*\n*Modalidade:* ${modalidade}\n*Obs/Mesa:* ${obs || 'Nenhuma'}\n\n${linhas.join('\n')}\n\n*Total: ${moeda(valorTotal)}*`);
  };

  return (
    <div className="container pagina-topo">
      <header className="secao-topo">
        <p className="sobretitulo">Pedido</p>
        <h1>Seu pedido</h1>
      </header>
      <div className="pedido">
        <div>
          {itens.length ? itens.map((i) => (
            <div key={i.id} className="pedido-item">
              <div>
                <h3>{i.nome}</h3>
                <small>{moeda(i.preco)} cada</small>
              </div>
              <div className="qtd">
                <button onClick={() => alterarQuantidade(i.id, -1)} aria-label="Diminuir">−</button>
                <span>{i.quantidade}</span>
                <button onClick={() => alterarQuantidade(i.id, 1)} aria-label="Aumentar">+</button>
              </div>
              <span className="preco">{moeda(i.preco * i.quantidade)}</span>
              <button className="remover" onClick={() => remover(i.id)} aria-label={`Remover ${i.nome}`}>Remover</button>
            </div>
          )) : (
            <div className="vazio">
              <p>Seu pedido ainda está vazio.</p>
              <Link to="/cardapio" className="btn">Ver cardápio</Link>
            </div>
          )}
        </div>
        <aside className="resumo">
          <label>Modalidade
            <select value={modalidade} onChange={(e) => setModalidade(e.target.value)}>
              <option>Consumo na mesa</option><option>Retirada no balcão</option><option>Delivery (Palmas - TO)</option>
            </select>
          </label>
          <label>Observações ou nº da mesa
            <input value={obs} onChange={(e) => setObs(e.target.value)} placeholder="Ex.: mesa 12, ponto da carne" />
          </label>
          <div className="total"><span>Total</span><strong>{moeda(valorTotal)}</strong></div>
          <button className="btn largo" onClick={finalizar}>Finalizar pelo WhatsApp</button>
          {itens.length > 0 && <button className="link-simples" onClick={limpar}>Esvaziar pedido</button>}
        </aside>
      </div>
    </div>
  );
}
