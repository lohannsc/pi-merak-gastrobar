import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { CarrinhoProvider } from './context/CarrinhoContext';

export async function renderizar(url) {
  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={url}>
      <CarrinhoProvider>
        <App />
      </CarrinhoProvider>
    </StaticRouter>,
  );

  let html = '';
  for await (const trecho of prelude) html += trecho;
  return html;
}
