
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;


function loadThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
    } else {
        body.classList.add('dark-mode');
    }
}


function toggleTheme() {
    body.classList.toggle('dark-mode');
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

themeToggle.addEventListener('click', toggleTheme);
loadThemePreference();


const typingText = document.getElementById('typing-text');
const fullText = 'Alexandre Luiz';
let currentIndex = 0;

function typeText() {
    if (currentIndex < fullText.length) {
        typingText.textContent = fullText.substring(0, currentIndex + 1);
        currentIndex++;
        setTimeout(typeText, 150);
    } else {
        typingText.classList.add('typing-complete');
    }
}


setTimeout(typeText, 500);


const scrollIndicator = document.querySelector('.scroll-indicator');
scrollIndicator.addEventListener('click', () => {
    document.getElementById('sobre').scrollIntoView({ behavior: 'smooth' });
});


const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
    });
});


const animateElements = document.querySelectorAll('.animate-on-scroll');

function checkScroll() {
    animateElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('animated');
        }
    });
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);


const telefoneInput = document.getElementById('telefone');

function maskPhone(value) {
    value = value.replace(/\D/g, '');
    
    if (value.length <= 10) {

        value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
    } else {

        value = value.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
    }
    
    return value;
}

telefoneInput.addEventListener('input', (e) => {
    e.target.value = maskPhone(e.target.value);
});


const emailInput = document.getElementById('email');

emailInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.toLowerCase();
});


emailInput.addEventListener('blur', (e) => {
    const email = e.target.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email && !emailRegex.test(email)) {
        emailInput.style.border = '2px solid #ef4444';
    } else {
        emailInput.style.border = '';
    }
});


const nomeInput = document.getElementById('nome');

nomeInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
});


const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        nome: document.getElementById('nome').value,
        telefone: document.getElementById('telefone').value,
        email: document.getElementById('email').value,
        mensagem: document.getElementById('mensagem').value
    };
    

    if (!formData.nome || !formData.telefone || !formData.email || !formData.mensagem) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Por favor, insira um email válido!');
        return;
    }
    

    const phoneRegex = /\(\d{2}\)\s\d{4,5}-\d{4}/;
    if (!phoneRegex.test(formData.telefone)) {
        alert('Por favor, insira um telefone válido!');
        return;
    }
    

    console.log('Dados do formulário:', formData);
    alert('Mensagem enviada com sucesso! Entrarei em contato em breve.');
    

    contactForm.reset();
});


const projectButtons = document.querySelectorAll('.project-box');
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalOverlay = document.querySelector('.modal-overlay');




function openModal(projectId) {
    const project = projectsData[projectId];
    
    document.getElementById('modal-project-name').textContent = project.name;
    document.getElementById('modal-project-description').textContent = project.description;
    document.getElementById('modal-project-tech').textContent = project.tech;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}


function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

projectButtons.forEach(button => {
    button.addEventListener('click', () => {
        const projectId = button.getAttribute('data-project');
        openModal(projectId);
    });
});


modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);


document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});


let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent) {
        // Efeito parallax suave
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        heroContent.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        heroContent.style.opacity = 1 - (scrolled / 500);
    }
    
    lastScrollTop = scrollTop;
});


const skillBoxes = document.querySelectorAll('.skill-box');

skillBoxes.forEach((box, index) => {

    box.style.animationDelay = `${index * 0.1}s`;
    

    box.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    box.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});


const mensagemTextarea = document.getElementById('mensagem');
const maxChars = 500;


const charCounter = document.createElement('div');
charCounter.style.textAlign = 'right';
charCounter.style.fontSize = '0.875rem';
charCounter.style.marginTop = '0.25rem';
charCounter.style.color = 'var(--text-secondary)';
mensagemTextarea.parentElement.appendChild(charCounter);

mensagemTextarea.addEventListener('input', (e) => {
    const currentLength = e.target.value.length;
    charCounter.textContent = `${currentLength}/${maxChars} caracteres`;
    
    if (currentLength > maxChars) {
        e.target.value = e.target.value.substring(0, maxChars);
        charCounter.style.color = '#ef4444';
    } else {
        charCounter.style.color = 'var(--text-secondary)';
    }
});

let lastScroll = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        header.style.transform = 'translateY(0)';
        return;
    }
    
    if (currentScroll > lastScroll && currentScroll > 100) {

        header.style.transform = 'translateY(-100%)';
    } else {

        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});


const cursor = document.createElement('div');
cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid var(--color-blue);
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.2s ease, opacity 0.2s ease;
    opacity: 0;
`;
document.body.appendChild(cursor);

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.opacity = '0.5';
});

document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
});


function animateCursor() {
    const delay = 0.1;
    
    cursorX += (mouseX - cursorX) * delay;
    cursorY += (mouseY - cursorY) * delay;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    requestAnimationFrame(animateCursor);
}

animateCursor();


document.addEventListener('click', () => {
    cursor.style.transform = 'scale(0.5)';
    setTimeout(() => {
        cursor.style.transform = 'scale(1)';
    }, 200);
});


console.log('%c🚀 Portfólio desenvolvido por Alexandre Luiz', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
console.log('%cSe você está vendo isso, você deve gostar de código! 😄', 'color: #10b981; font-size: 14px;');
console.log('%cVamos trabalhar juntos? contato@alexandreluiz.com', 'color: #f59e0b; font-size: 14px;');
