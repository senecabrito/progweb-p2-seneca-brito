import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import ListaClientes from './components/ListaClientes.jsx';
import { clientesIniciais } from './data/clientes.js';

export default function App() {
  const [clientes, setClientes] = useState(clientesIniciais);
  const [aviso, setAviso] = useState(null);

  function remover(cliente) {
    if (!confirm(`Remover ${cliente.nome}?`)) return;
    setClientes((atuais) => atuais.filter((c) => c.id !== cliente.id));
    setAviso({ tipo: 'sucesso', texto: `cliente ${cliente.nome} removido.` });
  }

  return (
    <>
      <Cabecalho titulo="Banco · Painel" subtitulo="O painel da Semana 4, agora em React" />
      <main className="container">
        <Aviso aviso={aviso} />
        <section className="card shadow-sm" aria-labelledby="titulo-lista">
          <div className="card-header">
            <h2 id="titulo-lista" className="h5 mb-0">Clientes ({clientes.length})</h2>
          </div>
          <div className="card-body"><ListaClientes clientes={clientes} onRemover={remover} /></div>
        </section>
      </main>
    </>
  );
}