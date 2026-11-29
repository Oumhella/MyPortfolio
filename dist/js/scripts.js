/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2026 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
// This file is intentionally blank
// Use this file to add JavaScript to your project

document.addEventListener('DOMContentLoaded', () => {
    // The portfolio uses one consistent dark visual system.
    document.body.setAttribute("data-theme", "dark");

    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progress);

    let scrollFrame = 0;
    const updateScrollProgress = () => {
        if (scrollFrame) return;
        scrollFrame = window.requestAnimationFrame(() => {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
            progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
            scrollFrame = 0;
        });
    };
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    updateScrollProgress();

    // Reveal the editorial project grid as it enters the viewport.
    const revealItems = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    // Subtle pointer-driven card tilt adds depth without introducing a 3D dependency.
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const hero = document.querySelector('.hero-section');
        const portrait = hero ? hero.querySelector('.image-container') : null;
        if (hero) {
            let heroFrame = 0;
            hero.addEventListener('pointermove', (event) => {
                if (heroFrame) return;
                heroFrame = window.requestAnimationFrame(() => {
                    const bounds = hero.getBoundingClientRect();
                    const x = (event.clientX - bounds.left) / bounds.width;
                    const y = (event.clientY - bounds.top) / bounds.height;
                    hero.style.setProperty('--hero-pointer-x', `${x * 100}%`);
                    hero.style.setProperty('--hero-pointer-y', `${y * 100}%`);
                    if (portrait) portrait.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 3}deg) rotateY(${(x - 0.5) * 4}deg)`;
                    heroFrame = 0;
                });
            });
            hero.addEventListener('pointerleave', () => {
                hero.style.setProperty('--hero-pointer-x', '70%');
                hero.style.setProperty('--hero-pointer-y', '45%');
                if (portrait) portrait.style.transform = '';
            });
        }

        document.querySelectorAll('.project-card').forEach((card) => {
            card.addEventListener('pointermove', (event) => {
                const bounds = card.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                card.style.transform = `perspective(1200px) translateY(-7px) rotateX(${y * -3}deg) rotateY(${x * 4}deg)`;
                card.style.setProperty('--pointer-x', `${(x + 0.5) * 100}%`);
                card.style.setProperty('--pointer-y', `${(y + 0.5) * 100}%`);
            });
            card.addEventListener('pointerleave', () => { card.style.transform = ''; });
        });
    }

    // Scroll to Top Logic
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.id = 'scrollToTopBtn';
    scrollToTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    document.body.appendChild(scrollToTopBtn);

    const updateScrollButton = function() {
        if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
            scrollToTopBtn.style.display = "block";
        } else {
            scrollToTopBtn.style.display = "none";
        }
    };
    window.addEventListener('scroll', updateScrollButton, { passive: true });
    updateScrollButton();

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
