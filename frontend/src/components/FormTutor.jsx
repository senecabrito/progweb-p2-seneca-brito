import { useRef, useState } from 'react';

export default function FormTutor({ onCadastrar }) {
  const [campos, setCampos] = useState({ nome: '', email: '', telefone: '' });
  const [erro, setErro] = useState(null);
  const nomeRef = useRef(null);
  const emailRef = useRef(null);

  function alterar(evento) {
    const { name, value } = evento.target;
    setCampos((atuais) => ({ ...atuais, [name]: value }));
    if (erro?.campo === name) setErro(null);
  }

  function enviar(evento) {
    evento.preventDefault();
    const resultado = onCadastrar(campos);
    if (resultado.ok) {
      setCampos({ nome: '', email: '', telefone: '' });
      setErro(null);
      nomeRef.current?.focus();
    } else {
      setErro(resultado.erro);
      (resultado.erro.campo === 'nome' ? nomeRef : emailRef).current?.focus();
    }
  }

  function descricao(campo) {
    return erro?.campo === campo ? 'tutor-erro' : undefined;
  }

  return (
    <form onSubmit={enviar} noValidate>
      <div className="mb-3">
        <label htmlFor="tutor-nome" className="form-label">Nome</label>
        <input ref={nomeRef} id="tutor-nome" name="nome" className="form-control" autoComplete="name"
          value={campos.nome} onChange={alterar} aria-invalid={erro?.campo === 'nome' || undefined}
          aria-describedby={descricao('nome')} />
        {erro?.campo === 'nome' && <div id="tutor-erro" className="text-danger">{erro.mensagem}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="tutor-email" className="form-label">E-mail</label>
        <input ref={emailRef} id="tutor-email" name="email" type="email" className="form-control" autoComplete="email"
          value={campos.email} onChange={alterar} aria-invalid={erro?.campo === 'email' || undefined}
          aria-describedby={descricao('email')} />
        {erro?.campo === 'email' && <div id="tutor-erro" className="text-danger">{erro.mensagem}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="tutor-telefone" className="form-label">Telefone (opcional)</label>
        <input id="tutor-telefone" name="telefone" type="tel" className="form-control" autoComplete="tel"
          value={campos.telefone} onChange={alterar} />
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar tutor</button>
    </form>
  );
}