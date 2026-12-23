import { formatarCpf } from '../services/clienteRegras.js';

export default function ItemCliente({ cliente }) {
  return (
    <tr>
      <td>{cliente.id}</td>
      <td>{cliente.nome}</td>
      <td className="text-nowrap">{formatarCpf(cliente.cpf)}</td>
      <td>{cliente.email ?? '—'}</td>
    </tr>
  );
}