// Inicializamos a variável do contador
let contador = 0;

// Referência ao elemento que exibe o valor
const elementoValor = document.getElementById('valor');

function atualizarDisplay() {
    elementoValor.innerText = contador;
    
    // Mudança de cor dinâmica baseada no valor
    if (contador > 0) {
        elementoValor.style.color = "#2ecc71";
    } else if (contador < 0) {
        elementoValor.style.color = "#e74c3c";
    } else {
        elementoValor.style.color = "#2c3e50";
    }
}

function aumentar() {
    contador++;
    atualizarDisplay();
}

function diminuir() {
    contador--;
    atualizarDisplay();
}

function zerar() {
    contador = 0;
    atualizarDisplay();
}