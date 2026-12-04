/** Service do carrinho como Context: estado, regras de negócio e localStorage. */
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { CONFIG } from '../config';
import { cardapioRepository } from '../data/cardapioRepository';

const Ctx = createContext(null);

const carregar = () => {
  try { return JSON.parse(localStorage.getItem(CONFIG.storageKey)) || []; } catch { return []; }
};

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState(carregar);
  const [aviso, setAviso] = useState(null);

  useEffect(() => { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(itens)); } catch {} }, [itens]); // RF05

  const notificar = useCallback((msg) => setAviso({ msg, id: Date.now() }), []);

  const adicionar = (id) => {
    const p = cardapioRepository.buscarPorId(id);
    if (!p) return;
    setItens((atual) => atual.some((i) => i.id === id) // RN01: não duplica linha
      ? atual.map((i) => (i.id === id ? { ...i, quantidade: i.quantidade + 1 } : i))
      : [...atual, { id: p.id, nome: p.nome, preco: p.preco, quantidade: 1 }]);
    notificar(`${p.nome} adicionado ao pedido`);
  };
  const alterarQuantidade = (id, delta) => setItens((atual) => atual
    .map((i) => (i.id === id ? { ...i, quantidade: i.quantidade + delta } : i))
    .filter((i) => i.quantidade > 0)); // RN02
  const remover = (id) => setItens((atual) => atual.filter((i) => i.id !== id));
  const limpar = () => setItens([]);

  const quantidadeTotal = itens.reduce((s, i) => s + i.quantidade, 0);
  const valorTotal = itens.reduce((s, i) => s + i.preco * i.quantidade, 0);

  return (
    <Ctx.Provider value={{ itens, adicionar, alterarQuantidade, remover, limpar, quantidadeTotal, valorTotal, aviso, notificar }}>
      {children}
    </Ctx.Provider>
  );
}

export const useCarrinho = () => useContext(Ctx);
