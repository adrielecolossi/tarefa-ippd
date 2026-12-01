const API_URL = 'http://localhost:3000/categories';
// ELEMENTOS HTML
const form = document.querySelector('#task-form');
const taskList = document.querySelector('#task-list');
const refreshButton = document.querySelector('#refresh-button');
const message = document.querySelector('#message');
const editModal = document.querySelector('#edit-modal');
const editForm = document.querySelector('#edit-task-form');
const cancelEditButton = document.querySelector('#cancel-edit');

// COMUNICAÇÃO COM A API

async function requisicaoAPI(url, options = {}) {
  const resposta = await fetch(url, options);

  const conteudo = await resposta.text();

  let dados = null;

  if (conteudo) {
    try {
      dados = JSON.parse(conteudo);
    } catch {
      dados = conteudo;
    }
  }

  if (!resposta.ok) {
    const detalhe = dados?.message || 'Erro na comunicação com a API';
    throw new Error(detalhe);
  }

  return dados;
}

// UTILITÁRIOS

function mostrarMensagem(texto) {
  message.textContent = texto;
}

function validarCategoria(nome) {
  if (!nome.trim()) {
    mostrarMensagem('Informe o nome da categoria.');
    return false;
  }

  return true;
}

function criarBotao(texto, classe, acao, desabilitado = false) {
  const botao = document.createElement('button');

  botao.type = 'button';
  botao.textContent = texto;
  botao.className = classe;
  botao.disabled = desabilitado;

  botao.addEventListener('click', acao);

  return botao;
}

// LISTAR CATEGORIAS

async function carregarTarefas() {
  try {
    const categorias = await requisicaoAPI(API_URL);

    taskList.innerHTML = '';

    if (!categorias || categorias.length === 0) {
      const vazio = document.createElement('p');
      vazio.textContent = 'Nenhuma categoria cadastrada.';
      taskList.appendChild(vazio);
      return;
    }

    categorias.forEach((categoria) => {
      const elemento = document.createElement('div');
      elemento.className = 'task';

      // Nome
      const titulo = document.createElement('h3');
      titulo.textContent = categoria.nome;

      // Imagem
      const imagem = document.createElement('p');
      imagem.textContent = `Imagem: ${categoria.imagem}`;

      // Status
      const status = document.createElement('p');
      status.textContent = `Status: ${categoria.status}`;

      // Botão editar
      const botaoEditar = criarBotao(
        'Editar',
        'btn-editar',
        () => abrirEdicao(categoria)
      );

      // Botão excluir
      const botaoExcluir = criarBotao(
        'Excluir',
        'btn-excluir',
        () => excluirTarefa(categoria.id)
      );

      // Montagem do elemento
      elemento.append(
        titulo,
        imagem,
        status,
        botaoEditar,
        botaoExcluir
      );

      taskList.appendChild(elemento);
    });

  } catch (erro) {
    mostrarMensagem('Não foi possível carregar as categorias.');
    console.error(erro);
  }
}

// CADASTRAR CATEGORIA

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const nome = document.querySelector('#descricao').value.trim();
  const imagem = document.querySelector('#imagem').value.trim() || 'sem imagem';

  if (!validarCategoria(nome)) {
    return;
  }

  const novaCategoria = {
    nome,
    imagem,
  };

  try {
    await requisicaoAPI(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(novaCategoria),
    });

    mostrarMensagem('Categoria cadastrada com sucesso!');

    form.reset();

    await carregarTarefas();

  } catch (erro) {
    mostrarMensagem('Não foi possível cadastrar a categoria.');
    console.error(erro);
  }
});

// ATUALIZAR STATUS

async function atualizarStatus(id, status) {
  try {
    await requisicaoAPI(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });

    mostrarMensagem(`Status atualizado para ${status}.`);

    await carregarTarefas();

  } catch (erro) {
    mostrarMensagem('Erro ao atualizar o status.');
    console.error(erro);
  }
}

// EXCLUIR CATEGORIA

async function excluirTarefa(id) {
  const confirmar = confirm(
    'Deseja realmente excluir esta categoria?'
  );

  if (!confirmar) {
    return;
  }

  try {
    await requisicaoAPI(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    mostrarMensagem('Categoria excluída com sucesso!');

    await carregarTarefas();

  } catch (erro) {
    mostrarMensagem('Não foi possível excluir a categoria.');
    console.error(erro);
  }
}

// EDITAR CATEGORIA

function abrirEdicao(categoria) {
  document.querySelector('#edit-id').value = categoria.id;
  document.querySelector('#edit-descricao').value = categoria.nome;
  document.querySelector('#edit-imagem').value = categoria.imagem;

  editModal.style.display = 'flex';
}

function fecharEdicao() {
  editModal.style.display = 'none';
  editForm.reset();
}

editForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const id = document.querySelector('#edit-id').value;
  const nome = document.querySelector('#edit-descricao').value.trim();
  const imagem = document.querySelector('#edit-imagem').value.trim() || 'sem imagem';

  if (!validarCategoria(nome)) {
    return;
  }

  const categoriaAtualizada = {
    nome,
    imagem,
  };

  try {
    await requisicaoAPI(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(categoriaAtualizada),
    });

    fecharEdicao();

    mostrarMensagem('Categoria atualizada com sucesso!');

    await carregarTarefas();

  } catch (erro) {
    mostrarMensagem('Não foi possível atualizar a categoria.');
    console.error(erro);
  }
});

// EVENTOS DOS BOTÕES

refreshButton.addEventListener('click', carregarTarefas);

cancelEditButton.addEventListener('click', fecharEdicao);

// Fechar modal clicando fora do formulário
editModal.addEventListener('click', (event) => {
  if (event.target === editModal) {
    fecharEdicao();
  }
});

// Fechar modal pressionando ESC
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && editModal.style.display === 'flex') {
    fecharEdicao();
  }
});

// INICIALIZAÇÃO

carregarTarefas();
