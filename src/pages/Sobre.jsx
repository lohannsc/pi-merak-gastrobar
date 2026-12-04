import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Cabecalho from '../components/Cabecalho';
import Seo from '../components/Seo';
import { abrirWhatsApp, CONTATO, PADRAO_TELEFONE } from '../config';
import { useCarrinho } from '../context/CarrinhoContext';
import useReveal from '../hooks/useReveal';

const GALERIA = [
  ['espaco', 'Espaços amplos e arejados'],
  ['varanda', 'Área externa arborizada'],
  ['cardapio/feijuca', 'Feijuca Merak, aos sábados'],
  ['cardapio/mix-boteco', 'Mix de Boteco'],
  ['cardapio/drink-happy-hour', 'Happy hour'],
  ['cardapio/tabua-frios', 'Tábua de Frios'],
  ['cardapio/polvo-pure-960', 'Polvo com Purê de Mandioquinha'],
  ['cardapio/risoto-grana-padano', 'Risoto Grana Padano com Ancho'],
  ['cardapio/tartar', 'Tartar de Filé'],
];

const PESSOAS = ['2 pessoas', '4 pessoas', '6 pessoas', '8+ pessoas (evento)'];
const ASSUNTOS = ['Dúvida', 'Evento ou aniversário', 'Sugestão', 'Elogio', 'Reclamação'];
const RESERVA_INICIAL = { nome: '', telefone: '', data: '', hora: '', pessoas: PESSOAS[1] };
const hoje = () => new Date().toISOString().split('T')[0];

function useRolarAteSecao() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);
}

export default function Sobre() {
  const { notificar } = useCarrinho();
  const [reserva, setReserva] = useState(RESERVA_INICIAL);
  const [dataMinima, setDataMinima] = useState();
  useReveal();
  useRolarAteSecao();
  useEffect(() => setDataMinima(hoje()), []);

  const campo = (nome) => ({
    name: nome,
    value: reserva[nome],
    onChange: (e) => setReserva({ ...reserva, [nome]: e.target.value }),
  });

  const enviarReserva = (e) => {
    e.preventDefault();
    abrirWhatsApp(
      [
        '*Reserva - Merak Gastrobar*',
        `Nome: ${reserva.nome.trim()}`,
        `WhatsApp: ${reserva.telefone}`,
        `Data: ${reserva.data} às ${reserva.hora}`,
        `Pessoas: ${reserva.pessoas}`,
      ].join('\n'),
    );
  };

  const enviarContato = (e) => {
    e.preventDefault();
    notificar('Mensagem recebida. Retornaremos em breve.');
    e.target.reset();
  };

  return (
    <div className="pagina-topo">
      <Seo
        titulo="A Casa"
        descricao="Conheça o Merak Gastrobar em Palmas - TO: nossa história, fotos do espaço, reservas de mesa e contato."
        caminho="/sobre"
      />

      <section className="container historia">
        <div>
          <p className="sobretitulo">A casa · Palmas, TO</p>
          <h1>
            Experiências que merecem um <em>sim</em>.
          </h1>
          <p>
            O Merak Gastrobar une coquetelaria autoral, chopp na temperatura certa e uma cozinha pensada para
            acompanhar cada momento do dia, do almoço ao jantar.
          </p>
          <p>
            Em um ambiente arborizado e acolhedor, com brinquedoteca, recebemos famílias, aniversários, happy
            hours e encontros entre amigos.
          </p>
        </div>
        <img
          src="/img/fachada.webp"
          alt="Fachada do Merak Gastrobar"
          width="447"
          height="447"
          fetchPriority="high"
        />
      </section>

      <section id="portfolio" className="container secao">
        <Cabecalho sobretitulo="Portfólio" titulo="O Merak em imagens" />
        <div className="galeria">
          {GALERIA.map(([foto, legenda]) => (
            <figure key={foto} data-reveal>
              <img src={`/img/${foto}.webp`} alt={legenda} loading="lazy" width="600" height="450" />
              <figcaption>{legenda}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="reservas" className="faixa-clara">
        <div className="container form-bloco" data-reveal>
          <div>
            <p className="sobretitulo">Reservas</p>
            <h2>Reserve sua mesa</h2>
            <p>
              Confirmamos pelo WhatsApp. Para grupos acima de oito pessoas, consulte condições para eventos.
            </p>
          </div>
          <form onSubmit={enviarReserva} className="form">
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
              Data
              <input required type="date" min={dataMinima} {...campo('data')} />
            </label>
            <label>
              Horário
              <input required type="time" {...campo('hora')} />
            </label>
            <label className="inteiro">
              Pessoas
              <select {...campo('pessoas')}>
                {PESSOAS.map((opcao) => (
                  <option key={opcao}>{opcao}</option>
                ))}
              </select>
            </label>
            <button className="btn inteiro" type="submit">
              Solicitar reserva
            </button>
          </form>
        </div>
      </section>

      <section id="contato" className="container secao form-bloco">
        <div data-reveal>
          <p className="sobretitulo">Contato</p>
          <h2>Fale conosco</h2>
          <address>
            <p>{CONTATO.endereco}</p>
            <p>
              <a href={`tel:+${CONTATO.whatsapp}`}>{CONTATO.telefone}</a>
            </p>
          </address>
          <iframe
            className="mapa"
            title="Mapa com a localização do Merak Gastrobar"
            loading="lazy"
            referrerPolicy="no-referrer"
            src="https://maps.google.com/maps?q=Aldeia%20Center%20Q.%20203%20Sul%20Palmas%20TO&output=embed"
          />
        </div>
        <form onSubmit={enviarContato} className="form" data-reveal>
          <label>
            Nome
            <input name="nome" required maxLength={80} autoComplete="name" />
          </label>
          <label>
            E-mail
            <input name="email" type="email" required maxLength={120} autoComplete="email" />
          </label>
          <label className="inteiro">
            Assunto
            <select name="assunto">
              {ASSUNTOS.map((opcao) => (
                <option key={opcao}>{opcao}</option>
              ))}
            </select>
          </label>
          <label className="inteiro">
            Mensagem
            <textarea name="mensagem" required rows="5" maxLength={1000} />
          </label>
          <button className="btn inteiro" type="submit">
            Enviar mensagem
          </button>
        </form>
      </section>
    </div>
  );
}
