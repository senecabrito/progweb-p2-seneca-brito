import { useState } from 'react';

export default function FormCliente({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault();
    if (onCadastrar({ nome, cpf, email })) {
      setNome('');
      setCpf('');
      setEmail('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="cli-nome" className="form-label">Nome</label>
        <input id="cli-nome" className="form-control" autoComplete="name"
          value={nome} onChange={(e) => setNome(e.target.value)} />
      </div>
      <div className="mb-3">
        <label htmlFor="cli-cpf" className="form-label">CPF</label>
        <input id="cli-cpf" className="form-control" inputMode="numeric" placeholder="000.000.000-00"
          value={cpf} onChange={(e) => setCpf(e.target.value)} />
      </div>
      <div className="mb-3">
        <label htmlFor="cli-email" className="form-label">E-mail (opcional)</label>
        <input id="cli-email" type="email" className="form-control" autoComplete="email"
          value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar cliente</button>
    </form>
  );
}