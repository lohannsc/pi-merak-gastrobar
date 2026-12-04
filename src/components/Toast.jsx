import { useEffect, useState } from 'react';
import { useCarrinho } from '../context/CarrinhoContext';

export default function Toast() {
  const { aviso } = useCarrinho();
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    if (!aviso) return;
    setVisivel(true);
    const t = setTimeout(() => setVisivel(false), 2400);
    return () => clearTimeout(t);
  }, [aviso]);
  return <div className={`toast ${visivel ? 'mostrar' : ''}`} role="status">{aviso?.msg}</div>;
}
