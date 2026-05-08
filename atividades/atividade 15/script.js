document.getElementById('contactForm').addEventListener('submit', function(event) {
    // Impede o envio real do formulário para processarmos a validação
    event.preventDefault();

    // Captura os valores
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const feedback = document.getElementById('feedback');

    // Validação
    if (nome === "" || email === "" || mensagem === "") {
        feedback.innerText = "⚠️ Por favor, preencha todos os campos.";
        feedback.style.color = "red";
    } else {
        feedback.innerText = "✅ Mensagem enviada com sucesso!";
        feedback.style.color = "green";

        // Opcional: Limpar o formulário após o sucesso
        this.reset();
    }
});