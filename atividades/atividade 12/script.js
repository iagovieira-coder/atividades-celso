function verificarMaioridade() {
    // Obtém o valor do campo de input
    const idadeInput = document.getElementById('idade').value;
    const elementoMensagem = document.getElementById('mensagem');
    
    // Converte para número inteiro
    const idade = parseInt(idadeInput);

    // Validação simples para verificar se o campo está vazio ou é inválido
    if (isNaN(idade) || idade < 0) {
        elementoMensagem.innerText = "Por favor, insira uma idade válida.";
        elementoMensagem.style.color = "orange";
        return;
    }

    // Lógica principal
    if (idade >= 18) {
        elementoMensagem.innerText = "Você é maior de idade.";
        elementoMensagem.style.color = "green";
    } else {
        elementoMensagem.innerText = "Você é menor de idade.";
        elementoMensagem.style.color = "red";
    }
}