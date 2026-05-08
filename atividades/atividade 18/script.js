function alternarTema() {
    const corpo = document.body;
    const titulo = document.getElementById('titulo');

    // O toggle adiciona a classe se ela não existir, e remove se existir
    corpo.classList.toggle('dark-theme');
    corpo.classList.toggle('light-theme');

    // Atualiza o texto do título conforme o tema
    if (corpo.classList.contains('dark-theme')) {
        titulo.innerText = "Modo Escuro Ativo";
    } else {
        titulo.innerText = "Modo Claro Ativo";
    }
}