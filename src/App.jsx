import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './pages/Home';
import Cardapio from './pages/Cardapio';
import Sobre from './pages/Sobre';
import Carrinho from './pages/Carrinho';

export default function App() {
  const { pathname, hash } = useLocation();
  // ao trocar de página volta ao topo; links com âncora (#contato) rolam até a seção
  useEffect(() => {
    const alvo = hash && document.getElementById(hash.slice(1));
    alvo ? alvo.scrollIntoView({ behavior: 'smooth' }) : window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <Navbar />
      <main key={pathname} className="pagina">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cardapio" element={<Cardapio />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <Toast />
    </>
  );
}
