/** Service (Singleton + Observer): estado do carrinho, regras de negócio e localStorage. */
class CarrinhoService {
  constructor() {
    if (CarrinhoService.instance) return CarrinhoService.instance;
    this.itens = this._carregar();
    this.listeners = [];
    CarrinhoService.instance = this;
  }
  _carregar() {
    try { return JSON.parse(localStorage.getItem(CONFIG.storageKey)) || []; }
    catch { return []; }
  }
  _notificar() {
    try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(this.itens)); } catch {}
    this.listeners.forEach(fn => fn(this.itens));
  }
  subscribe(fn) { this.listeners.push(fn); fn(this.itens); }
  adicionar(produtoId) {                       // RN01: não duplica linha
    const p = cardapioRepository.buscarPorId(produtoId);
    if (!p) return null;
    const existente = this.itens.find(i => i.id === p.id);
    existente ? existente.quantidade++ : this.itens.push({ id: p.id, nome: p.nome, preco: p.preco, quantidade: 1 });
    this._notificar();
    return p;
  }
  alterarQuantidade(id, delta) {
    const i = this.itens.find(x => x.id === id);
    if (!i) return;
    i.quantidade += delta;
    if (i.quantidade <= 0) this.itens = this.itens.filter(x => x.id !== id); // RN02
    this._notificar();
  }
  remover(id) { this.itens = this.itens.filter(x => x.id !== id); this._notificar(); }
  limpar() { this.itens = []; this._notificar(); }
  quantidadeTotal() { return this.itens.reduce((s, i) => s + i.quantidade, 0); }
  valorTotal() { return this.itens.reduce((s, i) => s + i.preco * i.quantidade, 0); }
  static moeda(v) { return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }
}
const carrinhoService = new CarrinhoService();
