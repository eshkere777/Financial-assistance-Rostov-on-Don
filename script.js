// Аккордеон для списков
document.querySelectorAll('h2').forEach(header => {
    if (header.nextElementSibling && header.nextElementSibling.tagName === 'UL') {
        header.style.cursor = 'pointer';
        header.addEventListener('click', () => {
            const list = header.nextElementSibling;
            list.style.display = list.style.display === 'none' ? 'block' : 'none';
        });
        // Скрываем списки по умолчанию (кроме главной)
        if (!header.closest('main').querySelector('h2') || window.location.pathname.includes('index.html')) {
            // На главной не скрываем
        } else {
            header.nextElementSibling.style.display = 'none';
        }
    }
});

// Плавное появление контента
window.addEventListener('load', () => {
    document.querySelector('main').style.opacity = 0;
    let opacity = 0;
    const fadeIn = setInterval(() => {
        opacity += 0.05;
        document.querySelector('main').style.opacity = opacity;
        if (opacity >= 1) clearInterval(fadeIn);
    }, 50);
});

// Мобильное меню
const nav = document.querySelector('nav ul');
const hamburger = document.createElement('div');
hamburger.innerHTML = '☰';
hamburger.style.fontSize = '30px';
hamburger.style.cursor = 'pointer';
hamburger.style.display = 'none';
hamburger.style.position = 'absolute';
hamburger.style.right = '20px';
hamburger.style.top = '10px';
document.querySelector('header').appendChild(hamburger);

function checkMobile() {
    if (window.innerWidth <= 768) {
        nav.style.display = 'none';
        hamburger.style.display = 'block';
    } else {
        nav.style.display = 'block';
        hamburger.style.display = 'none';
    }
}
checkMobile();
window.addEventListener('resize', checkMobile);

hamburger.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'none' ? 'block' : 'none';
});

// Простой слайдер для главной страницы
if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
    const gallery = document.createElement('div');
    gallery.className = 'gallery';
    gallery.innerHTML = `
        <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/4b/f3/96/redisson-sas.jpg?w=1200&h=-1&s=1" alt="Набережная Ростова-на-Дону" class="active">
        <img src="https://7d9e88a8-f178-4098-bea5-48d960920605.selcdn.net/560d001f-443f-4dd2-9a1d-bcc8ae20ff76/-/format/webp/-/resize/1300x/" alt="Панорама Ростова-на-Дону">
        <img src="https://nfrodina.ru/wp-content/uploads/2023/10/vidy-soc.pomoshhi.jpg" alt="Социальная поддержка">
    `;
    document.querySelector('main').insertBefore(gallery, document.querySelector('main').firstChild);

    let current = 0;
    const slides = gallery.querySelectorAll('img');
    setInterval(() => {
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('active');
    }, 4000);
}