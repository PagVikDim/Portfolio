// Тонкий звёздный фон (оставлен ваш каркас, но визуал — под светлую тему dprofile)
function createStars() {
    const starsContainer = document.getElementById('stars-container');
    if (!starsContainer) return;

    const starCount = window.innerWidth < 768 ? 40 : 80;
    starsContainer.innerHTML = '';

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        const size = window.innerWidth < 768
            ? Math.random() * 1 + 0.5
            : Math.random() * 1.5 + 0.5;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.opacity = Math.random() * 0.15 + 0.05;
        star.style.animationDelay = `${Math.random() * 3}s`;

        starsContainer.appendChild(star);
    }
}

// Плавная навигация
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelectorAll('.nav-link').forEach(item => {
            item.classList.remove('active');
        });
        this.classList.add('active');

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (!targetSection) return;

        const navHeight = document.querySelector('nav').offsetHeight;

        window.scrollTo({
            top: targetSection.offsetTop - navHeight - 10,
            behavior: 'smooth'
        });
    });
});

// Появление секций
function revealSections() {
    const sections = document.querySelectorAll('.section');
    const windowHeight = window.innerHeight;
    const revealPoint = windowHeight < 768 ? 50 : 100;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < windowHeight - revealPoint) {
            section.classList.add('visible');
            section.classList.remove('hidden');
        }
    });
}

// Кнопка наверх
const scrollTopBtn = document.getElementById('scrollTopBtn');

function toggleScrollButton() {
    if (!scrollTopBtn) return;
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
}

// Throttle-обработчик скролла
let scrollTimeout;
window.addEventListener('scroll', function () {
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(function () {
            toggleScrollButton();
            revealSections();

            const sections = document.querySelectorAll('.section');
            const navLinks = document.querySelectorAll('.nav-link');
            const navHeight = document.querySelector('nav').offsetHeight;

            let currentSectionId = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop - navHeight - 20;
                const sectionHeight = section.clientHeight;

                if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                    currentSectionId = `#${section.id}`;
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === currentSectionId) {
                    link.classList.add('active');
                }
            });

            scrollTimeout = null;
        }, 100);
    }
});

// Кнопка возврата в начало
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Тач-устройства
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');

    document.querySelectorAll('.nav-link').forEach(link => {
        link.style.minHeight = '44px';
    });
}

// Поворот экрана
window.addEventListener('orientationchange', function () {
    setTimeout(function () {
        createStars();
    }, 300);
});

// Resize с debounce
let resizeTimeout;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
        createStars();
        toggleScrollButton();
    }, 250);
});

// Инициализация
document.addEventListener('DOMContentLoaded', function () {
    createStars();
    revealSections();

    const firstSection = document.querySelector('.section');
    if (firstSection) {
        firstSection.classList.add('visible');
        firstSection.classList.remove('hidden');
    }

    toggleScrollButton();
});

// Экономия данных
if ('connection' in navigator && navigator.connection.saveData === true) {
    console.log('Режим экономии данных активирован');
}