function mudarCor() {
    // Opção 1: Alternar entre uma lista de cores específicas
    const cores = ["#f1c40f", "#e74c3c", "#8e44ad", "#3498db", "#2ecc71", "#ffffff"];
    
    // Sorteia um índice do array de cores
    const corSorteada = cores[Math.floor(Math.random() * cores.length)];
    
    // Altera o estilo do corpo (body) da página
    document.body.style.backgroundColor = corSorteada;
}

/* DICA: Se quiser gerar qualquer cor aleatória (Hexadecimal), 
   poderia usar esta lógica dentro da função:
   
   const corAleatoria = '#' + Math.floor(Math.random()*16777215).toString(16);
   document.body.style.backgroundColor = corAleatoria;
*/