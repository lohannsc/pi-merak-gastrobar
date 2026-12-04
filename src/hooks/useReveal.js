import { useEffect } from 'react';

export default function useReveal(chave) {
  useEffect(() => {
    const elementos = document.querySelectorAll('[data-reveal]:not(.visivel)');
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.add('visivel');
          observador.unobserve(target);
        }),
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
    );
    elementos.forEach((elemento) => observador.observe(elemento));
    return () => observador.disconnect();
  }, [chave]);
}
