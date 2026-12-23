import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormTutor from './components/FormTutor.jsx';
import ListaTutores from './components/ListaTutores.jsx';
import { tutoresIniciais } from './data/tutores.js';
import { prepararTutor } from './services/tutorRegras.js';

export default function App() {
  const [tutores, setTutores] = useState(tutoresIniciais);
  const [aviso, setAviso] = useState(null);

  function cadastrar(campos) {
    const resultado = prepararTutor(campos);
    const erro = resultado.erro ?? (tutores.some((t) => t.email.toLowerCase() === resultado.dados.email.toLowerCase())
      ? { campo: 'email', mensagem: 'Já existe um tutor com este e-mail.' } : null);
    if (erro) {
      setAviso({ tipo: 'erro', texto: erro.mensagem });
      return { ok: false, erro };
    }
    const id = Math.max(0, ...tutores.map((t) => t.id)) + 1;
    setTutores((atuais) => [...atuais, { id, ...resultado.dados }]);
    setAviso({ tipo: 'sucesso', texto: `tutor ${resultado.dados.nome} cadastrado.` });
    return { ok: true };
  }

  function remover(tutor) {
    if (!confirm(`Remover ${tutor.nome}?`)) return;
    setTutores((atuais) => atuais.filter((t) => t.id !== tutor.id));
    setAviso({ tipo: 'sucesso', texto: `tutor ${tutor.nome} removido.` });
  }

  return (
    <>
      <Cabecalho titulo="Clínica Veterinária · Tutores" subtitulo="Cadastro de tutores da clínica" />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header"><h2 id="titulo-form" className="h5 mb-0">Novo tutor</h2></div>
              <div className="card-body"><FormTutor onCadastrar={cadastrar} /></div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">Tutores ({tutores.length})</h2>
              </div>
              <div className="card-body"><ListaTutores tutores={tutores} onRemover={remover} /></div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}