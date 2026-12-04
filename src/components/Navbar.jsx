import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCarrinho } from '../context/CarrinhoContext';

const LINKS = [
  { para: '/', texto: 'Início' },
  { para: '/cardapio', texto: 'Cardápio' },
  { para: '/sobre', texto: 'A Casa' },
  { para: '/sobre#reservas', texto: 'Reservas' },
  { para: '/sobre#contato', texto: 'Contato' },
];

export default function Navbar() {
  const { quantidadeTotal } = useCarrinho();
  const { pathname } = useLocation();
  const [rolada, setRolada] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const atualizar = () => setRolada(window.scrollY > 30);
    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
    return () => window.removeEventListener('scroll', atualizar);
  }, []);

  useEffect(() => setAberto(false), [pathname]);

  const sobreFoto = pathname === '/' && !rolada && !aberto;
  const classes = ['nav', rolada && 'nav-rolada', sobreFoto && 'nav-clara'].filter(Boolean).join(' ');

  return (
    <header className={classes}>
      <Link to="/" className="marca" aria-label="Merak Gastrobar, página inicial">
        <img src="/img/logo.webp" alt="" width="68" height="68" />
        <span>Merak</span>
      </Link>

      <button
        className="nav-toggle"
        onClick={() => setAberto(!aberto)}
        aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={aberto}
        aria-controls="menu-principal"
      >
        <span />
        <span />
      </button>

      <nav id="menu-principal" className={`nav-links ${aberto ? 'aberto' : ''}`}>
        {LINKS.map(({ para, texto }) => (
          <NavLink
            key={para}
            to={para}
            end
            className={({ isActive }) => (isActive && !para.includes('#') ? 'ativo' : undefined)}
          >
            {texto}
          </NavLink>
        ))}
        <Link to="/carrinho" className="nav-pedido">
          Pedido{' '}
          <sup key={quantidadeTotal} className="contador" aria-label={`${quantidadeTotal} itens`}>
            {quantidadeTotal}
          </sup>
        </Link>
      </nav>
    </header>
  );
}
