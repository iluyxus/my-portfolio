// --- Мобильное меню (Бургер) ---
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
    });
});

// --- Подсветка активной ссылки через Intersection Observer ---
const navItems = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

// Настройки наблюдателя
const observerOptions = {
    root: null,
    rootMargin: '-40% 0px -60% 0px', // Активная зона — середина экрана
    threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            
            // Убираем active у всех
            navItems.forEach(link => link.classList.remove('active'));
            
            // Добавляем active нужной ссылке
            const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, observerOptions);

// Наблюдаем за каждой секцией
sections.forEach(section => {
    sectionObserver.observe(section);
});

// --- Анимация появления элементов при скролле ---
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
});

document.querySelectorAll('.fade-in').forEach((el) => fadeObserver.observe(el));

// --- Параллакс Hero ---
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / 700);
    }
});

// --- Тень на Navbar ---
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

const navbar = document.querySelector('.navbar');

// --- Копирование email ---
document.querySelectorAll('.copyable').forEach(item => {
    item.addEventListener('click', async () => {
        const textToCopy = item.getAttribute('data-copy');
        
        try {
            await navigator.clipboard.writeText(textToCopy);
            handleCopySuccess(item, textToCopy);
        } catch (err) {
            const textarea = document.createElement('textarea');
            textarea.value = textToCopy;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            handleCopySuccess(item, textToCopy);
        }
    });
});

function handleCopySuccess(item, email) {
    item.classList.add('copied');
    showToast(email);
    
    setTimeout(() => {
        item.classList.remove('copied');
    }, 1200);
}

function showToast(email) {
    const toast = document.getElementById('toast');
    const toastEmail = document.getElementById('toast-email');
    
    if (toastEmail) {
        toastEmail.textContent = email;
    }
    
    toast.classList.remove('hiding');
    toast.classList.remove('show');
    
    setTimeout(() => {
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
            toast.classList.add('hiding');
            
            setTimeout(() => {
                toast.classList.remove('hiding');
            }, 500);
        }, 2000);
    }, 100);
}

console.log(' TishPortfolio loaded successfully!');