export default function Cabecalho({ sobretitulo, titulo, nivel = 2 }) {
  const Titulo = `h${nivel}`;
  const revelar = nivel > 1 || undefined;

  return (
    <header className="secao-topo" data-reveal={revelar}>
      <p className="sobretitulo">{sobretitulo}</p>
      <Titulo>{titulo}</Titulo>
    </header>
  );
}
