/** Repository: centraliza os dados do cardápio (trocável por API/BD no futuro). */
class CardapioRepository {
  constructor() {
    const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
    this.produtos = [
      { id: 'file-maestro', nome: 'Filé Maestro', categoria: 'pratos', preco: 89.90, destaque: true, descricao: 'Mignon grelhado ao molho do chef, acompanhado de risoto cremoso.', imagem: u('photo-1600891964092-4316c288032e') },
      { id: 'risoto-camarao', nome: 'Risoto de Camarão', categoria: 'pratos', preco: 84.00, descricao: 'Arroz arbóreo cremoso, camarões salteados no alho e limão siciliano.', imagem: u('photo-1551183053-bf91a1d81141') },
      { id: 'batata-rustica', nome: 'Batata Rústica Merak', categoria: 'petiscos', preco: 68.00, destaque: true, descricao: 'Batatas crocantes com alecrim, páprica defumada e maionese especial.', imagem: u('photo-1573080496219-bb080dd4f877') },
      { id: 'picanha-chapa', nome: 'Picanha na Chapa', categoria: 'petiscos', preco: 94.00, descricao: 'Tiras de picanha na manteiga de garrafa com mandioca e vinagrete.', imagem: u('photo-1544025162-d76694265947') },
      { id: 'isca-tilapia', nome: 'Isca de Tilápia', categoria: 'petiscos', preco: 65.00, descricao: 'Tilápia empanada na panko com molho tártaro da casa.', imagem: u('photo-1562967914-608f82629710') },
      { id: 'sunset-gin', nome: 'Merak Sunset Gin', categoria: 'drinks', preco: 30.00, destaque: true, descricao: 'Gin artesanal, infusão de frutas tropicais, tônica e toque de especiarias.', imagem: u('photo-1514362545857-3bc16c4c7d1b') },
      { id: 'moscow-mule', nome: 'Moscow Mule', categoria: 'drinks', preco: 32.00, descricao: 'Vodka, xarope de gengibre, limão tahiti e espuma cítrica.', imagem: u('photo-1536935338788-846bb9981813') },
      { id: 'caipifruta', nome: 'Caipifruta Vermelha', categoria: 'drinks', preco: 28.00, descricao: 'Morango, amora e framboesa maceradas com cachaça ou vodka.', imagem: u('photo-1551538827-9c037cb4f32a') },
      { id: 'chopp-pilsen', nome: 'Chopp Pilsen 500ml', categoria: 'chopps', preco: 15.90, descricao: 'Caneca gelada, colarinho cremoso e tiragem na temperatura ideal.', imagem: u('photo-1535958636474-b021ee887b13') }
    ].map(p => new Produto(p));
  }
  listarTodos() { return this.produtos; }
  listarDestaques() { return this.produtos.filter(p => p.destaque); }
  listarPorCategoria(c) { return !c || c === 'todos' ? this.produtos : this.produtos.filter(p => p.categoria === c); }
  buscarPorId(id) { return this.produtos.find(p => p.id === id) || null; }
}
const cardapioRepository = new CardapioRepository();
