import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { CarrinhoProvider } from './context/CarrinhoContext';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <CarrinhoProvider>
        <App />
      </CarrinhoProvider>
    </HashRouter>
  </StrictMode>
);
