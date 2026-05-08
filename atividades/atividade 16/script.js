function adicionarTarefa() {
    // 1. Captura o input e o valor digitado
    const input = document.getElementById('taskInput');
    const tarefaTexto = input.value.trim();

    // 2. Valida se o campo não está vazio
    if (tarefaTexto === "") {
        alert("Por favor, digite uma tarefa!");
        return;
    }

    // 3. Seleciona a lista (UL) no HTML
    const lista = document.getElementById('taskList');

    // 4. Cria um novo elemento de lista (LI)
    const novaLinha = document.createElement('li');
    
    // 5. Define o conteúdo da LI (Texto + um botão de remover opcional)
    novaLinha.innerHTML = `
        <span>${tarefaTexto}</span>
        <button onclick="removerTarefa(this)" style="background:#e74c3c; padding:5px 10px; font-size:12px;">X</button>
    `;

    // 6. Adiciona a nova LI dentro da UL
    lista.appendChild(novaLinha);

    // 7. Limpa o campo de input e volta o foco para ele
    input.value = "";
    input.focus();
}

// Função extra para remover itens da lista
function removerTarefa(botao) {
    const liParaRemover = botao.parentElement;
    liParaRemover.remove();
}