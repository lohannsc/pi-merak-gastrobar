export const SITE_URL = 'https://merak-gastrobar.vercel.app';

export const CONTATO = {
  whatsapp: '5563992588050',
  telefone: '(63) 99258-8050',
  instagram: 'https://instagram.com/merakgastrobar',
  endereco: 'Aldeia Center - Q. 203 Sul, Alameda 9 - Plano Diretor Sul, Palmas - TO, 77015-222',
};

export const PADRAO_TELEFONE = '[0-9\\s\\(\\)\\+\\-]{10,20}';

export const HORARIOS = [
  ['Segunda', '16h às 00h'],
  ['Terça a sexta', '16h à 01h'],
  ['Sábado e domingo', '11h à 01h'],
];

export const linkWhatsApp = (mensagem = '') =>
  `https://wa.me/${CONTATO.whatsapp}${mensagem && `?text=${encodeURIComponent(mensagem)}`}`;

export const abrirWhatsApp = (mensagem) =>
  window.open(linkWhatsApp(mensagem), '_blank', 'noopener,noreferrer');
