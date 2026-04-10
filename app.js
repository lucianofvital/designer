// Configuração da particles.js para o efeito Plexus
particlesJS("particles-js", {
  "particles": {
    "number": {
      "value": 80, // Quantidade de pontos na tela
      "density": {
        "enable": true,
        "value_area": 800
      }
    },
    "color": {
      "value": "#ffffff" // Cor dos pontos (Branco)
    },
    "shape": {
      "type": "circle",
    },
    "opacity": {
      "value": 0.5,
      "random": false,
    },
    "size": {
      "value": 3,
      "random": true,
    },
    "line_linked": {
      "enable": true,
      "distance": 150, // Distância para as linhas se conectarem
      "color": "#ffffff", // Cor das linhas
      "opacity": 0.4,
      "width": 1
    },
    "move": {
      "enable": true,
      "speed": 2, // Velocidade do movimento suave
      "direction": "none",
      "random": false,
      "straight": false,
      "out_mode": "out",
      "bounce": false,
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {
        "enable": true,
        "mode": "grab" // Puxa as linhas para o mouse
      },
      "onclick": {
        "enable": true,
        "mode": "push" // Adiciona mais partículas ao clicar
      },
      "resize": true
    },
    "modes": {
      "grab": {
        "distance": 140,
        "line_linked": {
          "opacity": 1
        }
      },
      "push": {
        "particles_nb": 4
      }
    }
  },
  "retina_detect": true
});

// --- LÓGICA DO MODO DARK/LIGHT ---
const themeToggleBtn = document.getElementById('theme-toggle');
const iconSun = document.getElementById('icon-sun');
const iconMoon = document.getElementById('icon-moon');
const htmlElement = document.documentElement; // Pega a tag <html>

themeToggleBtn.addEventListener('click', () => {
    // Verifica o tema atual
    const currentTheme = htmlElement.getAttribute('data-theme');
    
    if (currentTheme === 'light') {
        // Volta para o Dark Mode
        htmlElement.removeAttribute('data-theme');
        iconSun.style.display = 'block';
        iconMoon.style.display = 'none';
    } else {
        // Muda para o Light Mode
        htmlElement.setAttribute('data-theme', 'light');
        iconSun.style.display = 'none';
        iconMoon.style.display = 'block';
    }
});

// --- LÓGICA DO BOTÃO VOLTAR AO TOPO ---
const backToTopBtn = document.getElementById('back-to-top');

// Ouve o evento de rolagem (scroll) da janela
window.addEventListener('scroll', () => {
    // Se a página for rolada mais de 300 pixels para baixo, mostra o botão
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

// Ação de subir ao clicar no botão
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // Garante a rolagem suave ao invés de um pulo seco
    });
});

// --- LÓGICA DO MENU MOBILE ---
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

// Abre e fecha o menu ao clicar no botão hamburguer
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fecha o menu automaticamente após clicar em uma das opções
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});