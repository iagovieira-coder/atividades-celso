function calcularMedia() {
    // 1. Captura os valores e converte para números decimais
    const n1 = parseFloat(document.getElementById('nota1').value);
    const n2 = parseFloat(document.getElementById('nota2').value);
    const resDiv = document.getElementById('resultado');
    const txtMedia = document.getElementById('texto-media');
    const status = document.getElementById('status');

    // 2. Validação básica
    if (isNaN(n1) || isNaN(n2)) {
        alert("Por favor, insira as duas notas.");
        return;
    }

    // 3. Cálculo da média
    const media = (n1 + n2) / 2;

    // 4. Lógica de Aprovação
    txtMedia.innerText = `Média Final: ${media.toFixed(1)}`;
    resDiv.classList.remove('aprovado', 'reprovado'); // Limpa estados anteriores

    if (media >= 7.0) {
        status.innerText = "ALUNO APROVADO";
        resDiv.classList.add('aprovado');
    } else {
        status.innerText = "ALUNO REPROVADO";
        resDiv.classList.add('reprovado');
    }
}