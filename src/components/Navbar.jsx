import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCarrinho } from '../context/CarrinhoContext';

const LINKS = [['/', 'Início'], ['/cardapio', 'Cardápio'], ['/sobre', 'A Casa'], ['/sobre#reservas', 'Reservas'], ['/sobre#contato', 'Contato']];

export default function Navbar() {
  const { quantidadeTotal } = useCarrinho();
  const { pathname } = useLocation();
  const [rolada, setRolada] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const f = () => setRolada(scrollY > 30);
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => setAberto(false), [pathname]);

  const clara = pathname === '/' && !rolada && !aberto; // sobre a foto do hero, texto claro
  return (
    <header className={`nav ${rolada ? 'nav-rolada' : ''} ${clara ? 'nav-clara' : ''}`}>
      <Link to="/" className="marca" aria-label="Merak Gastrobar — início">
        <img src="img/logo.png" alt="" />
        <span>Merak</span>
      </Link>
      <button className="nav-toggle" onClick={() => setAberto(!aberto)} aria-label="Abrir menu" aria-expanded={aberto}>
        <span /><span />
      </button>
      <nav className={`nav-links ${aberto ? 'aberto' : ''}`}>
        {LINKS.map(([to, txt]) => (
          <NavLink key={to} to={to} end={!to.includes('#')} className={({ isActive }) => (isActive && !to.includes('#') ? 'ativo' : '')}>{txt}</NavLink>
        ))}
        <Link to="/carrinho" className="nav-pedido">Pedido <sup key={quantidadeTotal} className="contador">{quantidadeTotal}</sup></Link>
      </nav>
    </header>
  );
}
