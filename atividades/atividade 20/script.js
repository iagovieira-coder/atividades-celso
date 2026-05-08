// 1. Alternar Tema (Claro/Escuro)
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    themeBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// 2. Validação do Formulário
const contactForm = document.getElementById('contactForm');
const statusMsg = document.getElementById('form-status');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('name').value;
    
    if(nome.length < 3) {
        statusMsg.innerText = "Por favor, insira um nome válido.";
        statusMsg.style.color = "red";
    } else {
        statusMsg.innerText = "Obrigado! Mensagem enviada com sucesso.";
        statusMsg.style.color = "green";
        contactForm.reset();
    }
});

// 3. Efeito na Navbar ao rolar
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '10px 10%';
        nav.style.background = 'var(--bg)';
    } else {
        nav.style.padding = '20px 10%';
    }
});