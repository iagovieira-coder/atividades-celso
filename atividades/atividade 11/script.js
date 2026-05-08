function calcularSoma() {
    // Captura os valores dos inputs pelo ID
    const n1 = document.getElementById('num1').value;
    const n2 = document.getElementById('num2').value;
    
    // Converte os valores para números (float para aceitar decimais)
    const soma = parseFloat(n1) + parseFloat(n2);

    // Verifica se os campos não estão vazios
    if (isNaN(soma)) {
        document.getElementById('resultado').innerText = "Erro (insira números)";
        document.getElementById('resultado').style.color = "red";
    } else {
        // Exibe o resultado no HTML
        document.getElementById('resultado').innerText = soma;
        document.getElementById('resultado').style.color = "#28a745";
    }
}