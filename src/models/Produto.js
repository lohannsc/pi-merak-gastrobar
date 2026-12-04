/** Model: item comercializável do cardápio. */
export default class Produto {
  constructor({ id, nome, categoria, preco, descricao, imagem, destaque = false }) {
    Object.assign(this, { id, nome, categoria, preco: Number(preco), descricao, imagem, destaque });
  }
  get precoFormatado() { return moeda(this.preco); }
}
export const moeda = (v) => Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
