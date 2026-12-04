import { SITE_URL } from '../config';

export default function Seo({ titulo, descricao, caminho }) {
  const tituloCompleto = titulo ? `${titulo} | Merak Gastrobar` : 'Merak Gastrobar | Palmas - TO';
  return (
    <>
      <title>{tituloCompleto}</title>
      <meta name="description" content={descricao} />
      <link rel="canonical" href={`${SITE_URL}${caminho}`} />
      <meta property="og:title" content={tituloCompleto} />
      <meta property="og:description" content={descricao} />
      <meta property="og:url" content={`${SITE_URL}${caminho}`} />
    </>
  );
}
