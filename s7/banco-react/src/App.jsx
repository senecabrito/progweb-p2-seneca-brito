import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormCliente from './components/FormCliente.jsx';
import ListaClientes from './components/ListaClientes.jsx';
import { clientesIniciais } from './data/clientes.js';
import { prepararCliente } from './services/clienteRegras.js';

export default function App() {
  const [clientes, setClientes] = useState(clientesIniciais);
  const [aviso, setAviso] = useState(null);

  function cadastrar(campos) {
    try {
      const dados = prepararCliente(campos);
      if (clientes.some((c) => c.cpf === dados.cpf)) throw new Error('Já existe um cliente com este CPF.');
      const id = Math.max(0, ...clientes.map((c) => c.id)) + 1;
      setClientes((atuais) => [...atuais, { id, ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `cliente ${dados.nome} cadastrado.` });
      return true;
    } catch (erro) {
      setAviso({ tipo: 'erro', texto: erro.message });
      return false;
    }
  }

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
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header"><h2 id="titulo-form" className="h5 mb-0">Novo cliente</h2></div>
              <div className="card-body"><FormCliente onCadastrar={cadastrar} /></div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">Clientes ({clientes.length})</h2>
              </div>
              <div className="card-body"><ListaClientes clientes={clientes} onRemover={remover} /></div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}