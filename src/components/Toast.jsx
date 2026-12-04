import { useEffect, useState } from 'react';
import { useCarrinho } from '../context/CarrinhoContext';

const DURACAO_MS = 2400;

export default function Toast() {
  const { aviso } = useCarrinho();
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    if (!aviso) return;
    setVisivel(true);
    const temporizador = setTimeout(() => setVisivel(false), DURACAO_MS);
    return () => clearTimeout(temporizador);
  }, [aviso]);

  return (
    <div className={`toast ${visivel ? 'mostrar' : ''}`} role="status" aria-live="polite">
      {aviso?.mensagem}
    </div>
  );
}
