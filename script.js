// Carregar tarefas ao iniciar
document.addEventListener('DOMContentLoaded', carregarTarefas);

// Permitir Enter para adicionar
document.getElementById('inputTarefa').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') adicionarTarefa();
});

// ========================================
// SISTEMA DE NOTIFICAÇÕES
// ========================================

function mostrarNotificacao(titulo, mensagem, tipo = 'info') {
    const container = document.getElementById('notificacoes');
    
    // Criar elemento da notificação
    const notificacao = document.createElement('div');
    notificacao.className = `notificacao ${tipo}`;
    
    // Definir ícone baseado no tipo
    const icones = {
        sucesso: '✓',
        erro: '✕',
        aviso: '⚠',
        info: 'ℹ'
    };
    
    notificacao.innerHTML = `
        <div class="notificacao-icone">${icones[tipo]}</div>
        <div class="notificacao-conteudo">
            <div class="notificacao-titulo">${titulo}</div>
            <div class="notificacao-mensagem">${mensagem}</div>
        </div>
        <button class="notificacao-fechar" onclick="this.parentElement.remove()">×</button>
    `;
    
    container.appendChild(notificacao);
    
    // Remover automaticamente após 4 segundos
    setTimeout(() => {
        if (notificacao.parentElement) {
            notificacao.classList.add('saindo');
            setTimeout(() => notificacao.remove(), 400);
        }
    }, 4000);
}

// ========================================
// FUNÇÕES PRINCIPAIS
// ========================================

function adicionarTarefa() {
    const input = document.getElementById('inputTarefa');
    const texto = input.value.trim();

    if (texto === '') {
        mostrarNotificacao('Atenção', 'Digite uma tarefa antes de adicionar!', 'aviso');
        input.focus();
        return;
    }

    let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
    tarefas.push({ id: Date.now(), texto: texto });
    localStorage.setItem('tarefas', JSON.stringify(tarefas));

    mostrarNotificacao('Sucesso', 'Tarefa adicionada com sucesso!', 'sucesso');
    
    input.value = '';
    input.focus();
    carregarTarefas();
}

function removerTarefa(id) {
    let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
    const tarefa = tarefas.find(t => t.id === id);
    
    tarefas = tarefas.filter(t => t.id !== id);
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
    
    mostrarNotificacao('Removida', `"${tarefa.texto}" foi removida!`, 'sucesso');
    carregarTarefas();
}

function limparTodas() {
    const tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
    
    if (tarefas.length === 0) {
        mostrarNotificacao('Aviso', 'Não há tarefas para limpar!', 'aviso');
        return;
    }
    
    if (confirm(`Tem certeza que deseja remover todas as ${tarefas.length} tarefa(s)?`)) {
        localStorage.removeItem('tarefas');
        mostrarNotificacao('Limpeza Completa', `${tarefas.length} tarefa(s) removida(s)!`, 'sucesso');
        carregarTarefas();
    }
}

function carregarTarefas() {
    const lista = document.getElementById('listaTarefas');
    const mensagem = document.getElementById('mensagemVazia');
    const tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
    const total = document.getElementById('totalTarefas');

    lista.innerHTML = '';
    total.textContent = tarefas.length;

    if (tarefas.length === 0) {
        mensagem.classList.add('active');
        return;
    }

    mensagem.classList.remove('active');

    tarefas.forEach((tarefa, indice) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.innerHTML = `
            <div class="task-content">
                <div class="task-number">${indice + 1}</div>
                <span class="task-text">${tarefa.texto}</span>
            </div>
            <div class="task-actions">
                <button class="btn btn-remove" onclick="removerTarefa(${tarefa.id})">Remover</button>
            </div>
        `;
        lista.appendChild(li);
    });
}