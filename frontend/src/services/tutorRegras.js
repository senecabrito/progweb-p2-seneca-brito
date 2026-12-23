export function prepararTutor({ nome, email, telefone }) {
  const dados = {
    nome: (nome ?? '').trim(),
    email: (email ?? '').trim(),
    telefone: (telefone ?? '').trim() || null,
  };
  if (!dados.nome) return { erro: { campo: 'nome', mensagem: 'Informe o nome do tutor.' } };
  if (!dados.email) return { erro: { campo: 'email', mensagem: 'Informe o e-mail do tutor.' } };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) {
    return { erro: { campo: 'email', mensagem: 'Informe um e-mail válido.' } };
  }
  return { dados };
}