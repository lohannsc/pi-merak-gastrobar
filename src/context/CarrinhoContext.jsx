import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { buscarProduto } from '../data/cardapio';

const CHAVE_STORAGE = 'merak_carrinho_v2';
const CarrinhoContext = createContext(null);

// Só ids e quantidades vão para o navegador; nome e preço vêm sempre do cardápio.
function carregarCarrinho() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
    if (!Array.isArray(salvo)) return [];
    return salvo.filter(
      (item) => buscarProduto(item.id) && Number.isInteger(item.quantidade) && item.quantidade > 0,
    );
  } catch {
    return [];
  }
}

export function CarrinhoProvider({ children }) {
  const [linhas, setLinhas] = useState([]);
  const [carregado, setCarregado] = useState(false);
  const [aviso, setAviso] = useState(null);

  useEffect(() => {
    setLinhas(carregarCarrinho());
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (carregado) localStorage.setItem(CHAVE_STORAGE, JSON.stringify(linhas));
  }, [linhas, carregado]);

  const notificar = useCallback((mensagem) => setAviso({ mensagem, id: Date.now() }), []);

  const alterarQuantidade = useCallback((id, delta) => {
    setLinhas((atual) =>
      atual
        .map((linha) => (linha.id === id ? { ...linha, quantidade: linha.quantidade + delta } : linha))
        .filter((linha) => linha.quantidade > 0),
    );
  }, []);

  const adicionar = useCallback(
    (id) => {
      const produto = buscarProduto(id);
      if (!produto) return;
      setLinhas((atual) =>
        atual.some((linha) => linha.id === id)
          ? atual.map((linha) => (linha.id === id ? { ...linha, quantidade: linha.quantidade + 1 } : linha))
          : [...atual, { id, quantidade: 1 }],
      );
      notificar(`${produto.nome} adicionado ao pedido`);
    },
    [notificar],
  );

  const remover = useCallback((id) => setLinhas((atual) => atual.filter((linha) => linha.id !== id)), []);
  const limpar = useCallback(() => setLinhas([]), []);

  const valor = useMemo(() => {
    const itens = linhas.map((linha) => ({ ...buscarProduto(linha.id), quantidade: linha.quantidade }));
    return {
      itens,
      quantidadeTotal: itens.reduce((soma, item) => soma + item.quantidade, 0),
      valorTotal: itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0),
      aviso,
      adicionar,
      alterarQuantidade,
      remover,
      limpar,
      notificar,
    };
  }, [linhas, aviso, adicionar, alterarQuantidade, remover, limpar, notificar]);

  return <CarrinhoContext.Provider value={valor}>{children}</CarrinhoContext.Provider>;
}

export const useCarrinho = () => useContext(CarrinhoContext);
