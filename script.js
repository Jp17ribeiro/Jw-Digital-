const particleLayer = document.querySelector('.particles');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const counters = document.querySelectorAll('[data-count]');
const heroSlides = document.querySelectorAll('.hero-image');
let currentHeroSlide = 0;

function createParticles() {
    if (!particleLayer) return;

    for (let index = 0; index < 44; index += 1) {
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

    setInterval(() => {
        heroSlides[currentHeroSlide].classList.remove('is-active');
        currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
        heroSlides[currentHeroSlide].classList.add('is-active');
    }, 4500);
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

    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        gsap.to('.hero-bg', {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });

        revealItems.forEach((item) => {
            gsap.to(item, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 86%'
                }
            });
        });

        gsap.fromTo('.device-stack', {
            rotateY: -6,
            y: 20
        }, {
            rotateY: 6,
            y: -12,
            duration: 5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });

        ScrollTrigger.create({
            trigger: '.stats-grid',
            start: 'top 82%',
            once: true,
            onEnter: animateCounters
        });

        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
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
setupAnimations();
