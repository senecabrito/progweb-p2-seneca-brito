import { formatarCpf } from '../services/clienteRegras.js';

export default function ItemCliente({ cliente, onRemover }) {
  return (
    <tr>
      <td>{cliente.id}</td>
      <td>{cliente.nome}</td>
      <td className="text-nowrap">{formatarCpf(cliente.cpf)}</td>
      <td>{cliente.email ?? '—'}</td>
      <td className="text-end">
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onRemover(cliente)}>
          Remover<span className="visually-hidden"> {cliente.nome}</span>
        </button>
      </td>
    </tr>
  );
}