export default function ItemTutor({ tutor, onRemover }) {
  return (
    <tr>
      <td>{tutor.id}</td>
      <td>{tutor.nome}</td>
      <td>{tutor.email}</td>
      <td>{tutor.telefone ?? '—'}</td>
      <td className="text-end">
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onRemover(tutor)}>
          Remover<span className="visually-hidden"> {tutor.nome}</span>
        </button>
      </td>
    </tr>
  );
}