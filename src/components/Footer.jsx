
import { Link } from 'react-router-dom';
import { CONFIG } from '../config';

export default function Footer() {
  return (
    <footer className="rodape">
      <div className="rodape-ornamento" aria-hidden="true"></div>

      <div className="container">
        <div className="rodape-topo">
          <img
            src="img/logo.png"
            alt="Merak Gastrobar"
            className="rodape-logo"
          />
        </div>

        <div className="rodape-grid">
          <div>
            <h6>Merak Gastrobar</h6>
            <p className="rodape-frase">
              Do almoço ao jantar.<br />
              Esse é o lugar.
            </p>
          </div>

          <div>
            <h6>Endereço</h6>
            <p>{CONFIG.endereco}</p>
            <p>
              <a href={`tel:+${CONFIG.whatsapp}`}>
                {CONFIG.telefone}
              </a>
            </p>
          </div>

          <div>
            <h6>Horários</h6>
            <p>
              Segunda · 16h às 00h<br />
              Terça a sexta · 16h à 01h<br />
              Sábado e domingo · 11h à 01h
            </p>
          </div>

          <div>
            <h6>Siga</h6>
            <p>
              <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a><br />
              <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a><br />
              <Link to="/sobre#reservas">Reservas</Link>
            </p>
          </div>
        </div>

        <p className="container rodape-copy">
          © 2026 Merak Gastrobar · Projeto Integrador Web
        </p>
      </div>
    </footer>
  );
}
