/**
 * ==========================================================================
 * AGRO FORTE - SCRIPT PRINCIPAL
 * Este arquivo concentra toda a lógica de frontend:
 * 1. Menu Mobile responsivo
 * 2. Dark/Light Mode com LocalStorage
 * 3. Scroll Reveal Animations (Intersection Observer)
 * 4. Animação de contadores estatísticos
 * 5. Simulação de Dashboard Agrícola
 * 6. Validação de formulário robusta
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. MENU MOBILE (HAMBURGER) --- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    /* --- 2. DARK MODE TOGGLE --- */
    const themeToggle = document.getElementById('theme-toggle');
    const rootElement = document.documentElement;
    
    // Checar preferência salva do usuário no navegador
    const currentTheme = localStorage.getItem('theme') || 'light';
    rootElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener('click', () => {
        let theme = rootElement.getAttribute('data-theme');
        let newTheme = theme === 'light' ? 'dark' : 'light';
        
        rootElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
    }

    /* --- 3. SCROLL REVEAL ANIMATIONS --- */
    // Utilizando a API moderna IntersectionObserver para performance
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15, // Aciona quando 15% do elemento estiver visível
        rootMargin: "0px 0px -50px 0px" // Dispara um pouco antes de entrar totalmente
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('active');
            
            // Se for a seção de dados, iniciar as animações de números e barras
            if (entry.target.classList.contains('stats-counter')) {
                startCounters();
            }
            if (entry.target.classList.contains('dash-card')) {
                animateDashboards();
            }

            observer.unobserve(entry.target); // Anima apenas uma vez
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* --- 4. CONTADORES ESTATÍSTICOS --- */
    let countersStarted = false;
    function startCounters() {
        if (countersStarted) return;
        countersStarted = true;

        const counters = document.querySelectorAll('.counter');
        const speed = 200; // O divisor da velocidade

        counters.forEach(counter => {
            const animate = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const increment = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(animate, 10);
                } else {
                    counter.innerText = target;
                }
            }
            animate();
        });
    }

    /* --- 5. SIMULAÇÃO DO DASHBOARD AGRÍCOLA --- */
    let dashAnimated = false;
    function animateDashboards() {
        if (dashAnimated) return;
        dashAnimated = true;

        // Dados simulados de sensores IoT no campo
        const mockData = {
            umidade: { percent: 68, textId: 'txt-umidade', barId: 'bar-umidade' },
            agua: { percent: 85, textId: 'txt-agua', barId: 'bar-agua' },
            energia: { percent: 92, textId: 'txt-energia', barId: 'bar-energia' }
        };

        // Pequeno atraso para o efeito visual ficar atrelado ao scroll
        setTimeout(() => {
            for (let key in mockData) {
                const item = mockData[key];
                const bar = document.getElementById(item.barId);
                const text = document.getElementById(item.textId);
                
                if (bar && text) {
                    bar.style.width = `${item.percent}%`;
                    text.innerText = `${item.percent}% (Status: Otimizado)`;
                    
                    // Lógica de cores baseada em thresholds de performance
                    if (item.percent > 80) bar.style.backgroundColor = '#27C93F';
                    else if (item.percent > 50) bar.style.backgroundColor = '#FFBD2E';
                    else bar.style.backgroundColor = '#FF5F56';
                }
            }
        }, 500);
    }

    /* --- 6. VALIDAÇÃO DE FORMULÁRIO (Contato) --- */
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Impede o recarregamento da página
            
            let isFormValid = true;

            // Inputs
            const nomeInput = document.getElementById('nome');
            const emailInput = document.getElementById('email');
            const msgInput = document.getElementById('mensagem');

            // Resetar validações prévias
            resetValidation(nomeInput);
            resetValidation(emailInput);
            resetValidation(msgInput);

            // Validação de Nome (Mínimo 3 caracteres, apenas letras e espaços)
            const nameRegex = /^[a-zA-ZÀ-ÿ\s]{3,}$/;
            if (!nameRegex.test(nomeInput.value.trim())) {
                setInvalid(nomeInput);
                isFormValid = false;
            }

            // Validação de E-mail
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                setInvalid(emailInput);
                isFormValid = false;
            }

            // Validação de Mensagem (Mínimo 10 caracteres)
            if (msgInput.value.trim().length < 10) {
                setInvalid(msgInput);
                isFormValid = false;
            }

            // Se tudo estiver válido, simula envio
            if (isFormValid) {
                const btnSubmit = contactForm.querySelector('button[type="submit"]');
                const successMsg = document.getElementById('form-success');
                
                // UX de Loading
                const originalText = btnSubmit.innerText;
                btnSubmit.innerText = 'Processando...';
                btnSubmit.disabled = true;

                // Simulação de requisição de API com setTimeout
                setTimeout(() => {
                    successMsg.classList.remove('hidden');
                    contactForm.reset();
                    btnSubmit.innerText = originalText;
                    btnSubmit.disabled = false;
                    
                    // Ocultar mensagem de sucesso após 5 segundos
                    setTimeout(() => {
                        successMsg.classList.add('hidden');
                    }, 5000);
                    
                }, 1500);
            }
        });
    }

    // Funções auxiliares para manipulação de classes no formulário
    function setInvalid(inputElement) {
        inputElement.parentElement.classList.add('invalid');
    }

    function resetValidation(inputElement) {
        inputElement.parentElement.classList.remove('invalid');
    }

    /* --- 7. NAVBAR SCROLL EFFECT --- */
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
            header.style.height = "70px"; // Encolhe levemente
        } else {
            header.style.boxShadow = "var(--shadow-sm)";
            header.style.height = "80px";
        }
    });
});