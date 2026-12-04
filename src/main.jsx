import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { CarrinhoProvider } from './context/CarrinhoContext';
import './styles.css';

const raiz = document.getElementById('root');
const aplicacao = (
  <StrictMode>
    <BrowserRouter>
      <CarrinhoProvider>
        <App />
      </CarrinhoProvider>
    </BrowserRouter>
  </StrictMode>
);

if (raiz.hasChildNodes()) hydrateRoot(raiz, aplicacao);
else createRoot(raiz).render(aplicacao);
