# Protótipo — Projeto 2

Autor — Sêneca Brito

## O produto

Sistema para gestão de uma clínica veterinária que permite cadastrar e consultar tutores e organizar seus pets.

## Telas do fluxo principal

1. Lista de tutores e formulário de cadastro.
2. Cadastro de tutor com validação junto aos campos.
3. Lista atualizada com aviso de sucesso.
4. Confirmação de remoção e retorno à lista.

## Os três problemas do Projeto 1 que este projeto resolve

| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 1 | Data de nascimento do pet ausente na lista | 6 · Reconhecer em vez de lembrar | 2 | Na futura lista de pets, exibir a data junto ao nome e à espécie. |
| 2 | Erro distante do campo do formulário | 9 · Recuperação de erros | 3 | No formulário de tutor, mostrar a mensagem junto ao campo e focá-lo. Implementado em React. |
| 3 | Título genérico durante a edição de pet | 1 · Visibilidade do status | 2 | Na futura edição de pets, mostrar o nome do pet no título e oferecer Cancelar. |

## Wireframe e componentes

A tela principal organiza o cabeçalho no topo, o aviso de operação abaixo dele, o formulário de cadastro à esquerda e a lista de tutores à direita. Em telas menores, formulário e lista ficam empilhados.

- Componentes — Cabecalho, Aviso, FormTutor, ListaTutores e ItemTutor.
- Estado — a lista de tutores e o aviso ficam no App. Os campos e o erro local ficam no FormTutor.
- O fluxo prevê as mensagens de erro junto ao campo, os avisos de sucesso e a confirmação de remoção com o nome do tutor.

## Link do Figma

[Apresentar protótipo no Figma](https://www.figma.com/proto/WYkRzBqvTY3C2Dai69yall/Projeto-2---Cl%C3%ADnica-Veterin%C3%A1rialed?node-id=0-1&t=rsGtplIRFl71yDbS-1)

O link está configurado como **Anyone can view** e foi aberto em uma janela InPrivate. O fluxo foi conferido no modo de apresentação, incluindo cadastro, erro e confirmação de remoção. Há telas de lista vazia, carregamento, erro e sucesso.

## Teste com uma pessoa

Pendente de sessão com uma pessoa. A tarefa sugerida é cadastrar um tutor e removê-lo sem explicação da interface. Registrar o participante e os dois pontos de hesitação observados após a sessão.