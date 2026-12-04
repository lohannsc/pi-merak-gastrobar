import { useState } from 'react';
import { CONFIG, whats } from '../config';
import { useCarrinho } from '../context/CarrinhoContext';
import useReveal from '../hooks/useReveal';

const GALERIA = [
  ['espaco.jpg', 'Espaços amplos e arejados'], ['varanda.jpg', 'Área externa arborizada'],
  ['cardapio/feijuca.jpg', 'Feijuca Merak, aos sábados'], ['cardapio/mix-boteco.jpg', 'Mix de Boteco'],
  ['cardapio/drink-happy-hour.jpg', 'Happy hour'], ['cardapio/tabua-frios.jpg', 'Tábua de Frios'],
  ['cardapio/polvo-pure.jpg', 'Polvo com Purê de Mandioquinha'], ['cardapio/risoto-grana-padano.jpg', 'Risoto Grana Padano com Ancho'],
  ['cardapio/tartar.jpg', 'Tartar de Filé'], ['cardapio/parmegiana.jpg', 'Parmegiana Merak'], ['cardapio/cheesecake.jpg', 'Cheesecake'],
];

const hoje = new Date().toISOString().split('T')[0];

export default function Sobre() {
  useReveal();
  const { notificar } = useCarrinho();
  const [reserva, setReserva] = useState({ nome: '', tel: '', data: '', hora: '', pessoas: '4 pessoas' });
  const campo = (k) => ({ value: reserva[k], onChange: (e) => setReserva({ ...reserva, [k]: e.target.value }) });

  const reservar = (e) => { // RF07
    e.preventDefault();
    whats(`*Reserva - Merak Gastrobar*\nNome: ${reserva.nome}\nWhatsApp: ${reserva.tel}\nData: ${reserva.data} às ${reserva.hora}\nPessoas: ${reserva.pessoas}`);
  };
  const contato = (e) => { // sem envio real: só confirma e limpa
    e.preventDefault();
    notificar('Mensagem recebida. Retornaremos em breve.');
    e.target.reset();
  };

  return (
    <div className="pagina-topo">
      <section className="container historia">
        <div data-reveal>
          <p className="sobretitulo">A casa · Palmas, TO</p>
          <h1>Experiências que merecem um <em>sim</em>.</h1>
          <p>O Merak Gastrobar une coquetelaria autoral, chopp na temperatura certa e uma cozinha pensada para acompanhar cada momento do dia, do almoço ao jantar.</p>
          <p>Em um ambiente arborizado e acolhedor, com brinquedoteca, recebemos famílias, aniversários, happy hours e encontros entre amigos.</p>
        </div>
        <img data-reveal src="img/fachada.jpg" alt="Fachada do Merak Gastrobar" style={{ '--atraso': '150ms' }} />
      </section>

      <section id="portfolio" className="container secao">
        <header className="secao-topo" data-reveal>
          <p className="sobretitulo">Portfólio</p>
          <h2>O Merak em imagens</h2>
        </header>
        <div className="galeria">
          {GALERIA.map(([src, txt], i) => (
            <figure key={src} data-reveal style={{ '--atraso': `${(i % 3) * 100}ms` }}>
              <img src={`img/${src}`} alt={txt} loading="lazy" />
              <figcaption>{txt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="reservas" className="faixa-clara">
        <div className="container form-bloco" data-reveal>
          <div>
            <p className="sobretitulo">Reservas</p>
            <h2>Reserve sua mesa</h2>
            <p>Confirmamos pelo WhatsApp. Para grupos acima de oito pessoas, consulte condições para eventos.</p>
          </div>
          <form onSubmit={reservar} className="form">
            <label>Nome<input required {...campo('nome')} /></label>
            <label>WhatsApp<input required type="tel" placeholder="(63) 99999-9999" {...campo('tel')} /></label>
            <label>Data<input required type="date" min={hoje} {...campo('data')} /></label>
            <label>Horário<input required type="time" {...campo('hora')} /></label>
            <label className="inteiro">Pessoas
              <select {...campo('pessoas')}>{['2 pessoas', '4 pessoas', '6 pessoas', '8+ pessoas (evento)'].map((o) => <option key={o}>{o}</option>)}</select>
            </label>
            <button className="btn inteiro" type="submit">Solicitar reserva</button>
          </form>
        </div>
      </section>

      <section id="contato" className="container secao form-bloco">
        <div data-reveal>
          <p className="sobretitulo">Contato</p>
          <h2>Fale conosco</h2>
          <address>
            <p>{CONFIG.endereco}</p>
            <p><a href={`tel:+${CONFIG.whatsapp}`}>{CONFIG.telefone}</a></p>
          </address>
          <iframe className="mapa" title="Mapa do Merak Gastrobar" loading="lazy" src="https://maps.google.com/maps?q=Aldeia%20Center%20Q.%20203%20Sul%20Palmas%20TO&output=embed" />
        </div>
        <form onSubmit={contato} className="form" data-reveal style={{ '--atraso': '120ms' }}>
          <label>Nome<input required /></label>
          <label>E-mail<input required type="email" /></label>
          <label className="inteiro">Assunto
            <select>{['Dúvida', 'Evento ou aniversário', 'Sugestão', 'Elogio', 'Reclamação'].map((o) => <option key={o}>{o}</option>)}</select>
          </label>
          <label className="inteiro">Mensagem<textarea required rows="5" /></label>
          <button className="btn inteiro" type="submit">Enviar mensagem</button>
        </form>
      </section>
    </div>
  );
}
