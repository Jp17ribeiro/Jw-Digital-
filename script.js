const particleLayer = document.querySelector('.particles');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const counters = document.querySelectorAll('[data-count]');
const heroSlides = document.querySelectorAll('.hero-image');
const projectPreviews = document.querySelectorAll('.project-preview[data-video]');
let currentHeroSlide = 0;

function createParticles() {
    if (!particleLayer) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    for (let index = 0; index < 24; index += 1) {
        const particle = document.createElement('span');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.animationDuration = `${7 + Math.random() * 7}s`;
        particleLayer.appendChild(particle);
    }
}

function setupMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('is-open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('is-open');
        });
    });
}

function setupHeroCarousel() {
    if (heroSlides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setInterval(() => {
        heroSlides[currentHeroSlide].classList.remove('is-active');
        currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
        heroSlides[currentHeroSlide].classList.add('is-active');
    }, 4500);
}

function setupProjectVideos() {
    projectPreviews.forEach((preview) => {
        preview.addEventListener('click', () => {
            const videoPath = preview.dataset.video;
            if (!videoPath || preview.classList.contains('is-playing')) return;

            const video = document.createElement('video');
            video.controls = true;
            video.muted = true;
            video.defaultMuted = true;
            video.volume = 0;
            video.playsInline = true;
            video.preload = 'metadata';
            video.setAttribute('muted', '');
            video.src = videoPath;

            preview.classList.add('is-playing');
            preview.querySelector('.preview-play')?.remove();
            preview.querySelector('video')?.replaceWith(video);
            video.play().catch(() => {});
        });
    });
}

function animateCounters() {
    counters.forEach((counter) => {
        const target = Number(counter.dataset.count);
        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 34));

        const timer = setInterval(() => {
            current += increment;

            if (current >= target) {
                counter.textContent = `+${target}`;
                clearInterval(timer);
                return;
            }

            counter.textContent = `+${current}`;
        }, 32);
    });
}

function setupAnimations() {
    const revealItems = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));

    const statsObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
            animateCounters();
            statsObserver.disconnect();
        }
    });

    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) statsObserver.observe(statsGrid);
}

createParticles();
setupMenu();
setupHeroCarousel();
setupProjectVideos();
setupAnimations();
