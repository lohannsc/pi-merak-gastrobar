import { Link } from 'react-router-dom';
import { CONTATO, HORARIOS, linkWhatsApp } from '../config';

export default function Footer() {
  return (
    <footer className="rodape">
      <div className="container">
        <img
          src="/img/logo.webp"
          alt="Merak Gastrobar"
          className="rodape-logo"
          width="82"
          height="82"
          loading="lazy"
        />

        <div className="rodape-grid">
          <div>
            <h2>Merak Gastrobar</h2>
            <p className="rodape-frase">
              Do almoço ao jantar.
              <br />
              Esse é o lugar.
            </p>
          </div>

          <address>
            <h2>Endereço</h2>
            <p>{CONTATO.endereco}</p>
            <p>
              <a href={`tel:+${CONTATO.whatsapp}`}>{CONTATO.telefone}</a>
            </p>
          </address>

          <div>
            <h2>Horários</h2>
            {HORARIOS.map(([dias, horas]) => (
              <p key={dias}>
                {dias} · {horas}
              </p>
            ))}
          </div>

          <div>
            <h2>Siga</h2>
            <p>
              <a href={CONTATO.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </p>
            <p>
              <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </p>
            <p>
              <Link to="/sobre#reservas">Reservas</Link>
            </p>
          </div>
        </div>

        <p className="rodape-copy">© 2026 Merak Gastrobar · Projeto Integrador Web</p>
      </div>
    </footer>
  );
}
