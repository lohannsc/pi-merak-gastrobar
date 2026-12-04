import { formatarMoeda } from './formatar';

const CARACTERES = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function gerarCodigoPedido(data = new Date()) {
  const dia = [data.getFullYear() % 100, data.getMonth() + 1, data.getDate()]
    .map((parte) => String(parte).padStart(2, '0'))
    .join('');
  const aleatorios = crypto.getRandomValues(new Uint8Array(4));
  const sufixo = Array.from(aleatorios, (valor) => CARACTERES[valor % CARACTERES.length]).join('');
  return `MRK-${dia}-${sufixo}`;
}

export function montarMensagemPedido({ codigo, cliente, itens, valorTotal }) {
  const linhas = itens.map(
    (item) => `• ${item.quantidade}x ${item.nome} (${formatarMoeda(item.preco * item.quantidade)})`,
  );

  return [
    `*Novo Pedido ${codigo} - Merak Gastrobar*`,
    '',
    `*Cliente:* ${cliente.nome}`,
    `*WhatsApp:* ${cliente.telefone}`,
    `*Modalidade:* ${cliente.modalidade}`,
    cliente.mesa ? `*Mesa:* ${cliente.mesa}` : null,
    cliente.endereco ? `*Endereço:* ${cliente.endereco}` : null,
    cliente.observacao ? `*Observações:* ${cliente.observacao}` : null,
    '',
    ...linhas,
    '',
    `*Total: ${formatarMoeda(valorTotal)}*`,
  ]
    .filter((linha) => linha !== null)
    .join('\n');
}
