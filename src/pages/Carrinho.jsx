import { useState } from 'react';
import { Link } from 'react-router-dom';
import Cabecalho from '../components/Cabecalho';
import Seo from '../components/Seo';
import { abrirWhatsApp, PADRAO_TELEFONE } from '../config';
import { useCarrinho } from '../context/CarrinhoContext';
import { formatarMoeda } from '../utils/formatar';
import { gerarCodigoPedido, montarMensagemPedido } from '../utils/pedido';

const MESA = 'Consumo na mesa';
const DELIVERY = 'Delivery (Palmas - TO)';
const MODALIDADES = [MESA, 'Retirada no balcão', DELIVERY];
const CLIENTE_INICIAL = { nome: '', telefone: '', modalidade: MESA, mesa: '', endereco: '', observacao: '' };

export default function Carrinho() {
  const { itens, valorTotal, alterarQuantidade, remover, limpar, notificar } = useCarrinho();
  const [cliente, setCliente] = useState(CLIENTE_INICIAL);
  const [codigoEnviado, setCodigoEnviado] = useState('');

  const campo = (nome) => ({
    name: nome,
    value: cliente[nome],
    onChange: (e) => setCliente({ ...cliente, [nome]: e.target.value }),
  });

  const finalizar = (e) => {
    e.preventDefault();
    if (!itens.length) {
      notificar('Adicione ao menos um item.');
      return;
    }

    const codigo = gerarCodigoPedido();
    const dados = {
      ...cliente,
      nome: cliente.nome.trim(),
      mesa: cliente.modalidade === MESA ? cliente.mesa.trim() : '',
      endereco: cliente.modalidade === DELIVERY ? cliente.endereco.trim() : '',
      observacao: cliente.observacao.trim(),
    };

    abrirWhatsApp(montarMensagemPedido({ codigo, cliente: dados, itens, valorTotal }));
    setCodigoEnviado(codigo);
  };

  const novoPedido = () => {
    limpar();
    setCodigoEnviado('');
  };

  return (
    <div className="container pagina-topo">
      <Seo
        titulo="Seu pedido"
        descricao="Revise seu pedido e envie para o Merak Gastrobar pelo WhatsApp."
        caminho="/carrinho"
      />
      <meta name="robots" content="noindex" />
      <Cabecalho sobretitulo="Pedido" titulo="Seu pedido" nivel={1} />

      <div className="pedido">
        <div>
          {itens.length ? (
            itens.map((item) => (
              <div key={item.id} className="pedido-item">
                <div>
                  <h3>{item.nome}</h3>
                  <small>{formatarMoeda(item.preco)} cada</small>
                </div>
                <div className="qtd">
                  <button onClick={() => alterarQuantidade(item.id, -1)} aria-label={`Diminuir ${item.nome}`}>
                    −
                  </button>
                  <span>{item.quantidade}</span>
                  <button onClick={() => alterarQuantidade(item.id, 1)} aria-label={`Aumentar ${item.nome}`}>
                    +
                  </button>
                </div>
                <span className="preco">{formatarMoeda(item.preco * item.quantidade)}</span>
                <button
                  className="remover"
                  onClick={() => remover(item.id)}
                  aria-label={`Remover ${item.nome}`}
                >
                  Remover
                </button>
              </div>
            ))
          ) : (
            <div className="vazio">
              <p>Seu pedido ainda está vazio.</p>
              <Link to="/cardapio" className="btn">
                Ver cardápio
              </Link>
            </div>
          )}
        </div>

        <form className="resumo" onSubmit={finalizar}>
          {codigoEnviado && (
            <div className="pedido-enviado" role="status">
              <span>Pedido enviado</span>
              <strong>{codigoEnviado}</strong>
              <p>Guarde este código. Ele identifica o seu pedido no WhatsApp do Merak.</p>
              <button type="button" className="link-simples" onClick={novoPedido}>
                Começar novo pedido
              </button>
            </div>
          )}

          <label>
            Nome
            <input required maxLength={80} autoComplete="name" {...campo('nome')} />
          </label>
          <label>
            WhatsApp
            <input
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(63) 99999-9999"
              pattern={PADRAO_TELEFONE}
              maxLength={20}
              {...campo('telefone')}
            />
          </label>
          <label>
            Modalidade
            <select {...campo('modalidade')}>
              {MODALIDADES.map((opcao) => (
                <option key={opcao}>{opcao}</option>
              ))}
            </select>
          </label>
          {cliente.modalidade === MESA && (
            <label>
              Número da mesa
              <input required inputMode="numeric" pattern="[0-9]{1,3}" maxLength={3} {...campo('mesa')} />
            </label>
          )}
          {cliente.modalidade === DELIVERY && (
            <label>
              Endereço de entrega
              <input
                required
                maxLength={160}
                autoComplete="street-address"
                placeholder="Rua, número, quadra e bairro"
                {...campo('endereco')}
              />
            </label>
          )}
          <label>
            Observações
            <input placeholder="Ex.: ponto da carne, sem cebola" maxLength={200} {...campo('observacao')} />
          </label>

          <div className="total">
            <span>Total</span>
            <strong>{formatarMoeda(valorTotal)}</strong>
          </div>
          <button type="submit" className="btn largo">
            {codigoEnviado ? 'Reenviar pelo WhatsApp' : 'Finalizar pelo WhatsApp'}
          </button>
          {itens.length > 0 && !codigoEnviado && (
            <button type="button" className="link-simples" onClick={limpar}>
              Esvaziar pedido
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
