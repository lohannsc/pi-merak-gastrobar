/** Model: item comercializável do cardápio. */
class Produto {
  constructor({ id, nome, categoria, preco, descricao, imagem, destaque = false }) {
    Object.assign(this, { id, nome, categoria, preco: Number(preco), descricao, imagem, destaque });
  }
  get precoFormatado() {
    return this.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
}
