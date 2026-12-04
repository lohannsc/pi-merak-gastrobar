/** Configurações globais. */
export const CONFIG = Object.freeze({
  whatsapp: '5563992588050',
  instagram: 'https://instagram.com/merakgastrobar',
  endereco: 'Aldeia Center - Q. 203 Sul, Alameda 9 - Plano Diretor Sul, Palmas - TO, 77015-222',
  telefone: '(63) 99258-8050',
  storageKey: 'merak_carrinho_v1'
});
export const whats = (msg) => window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
