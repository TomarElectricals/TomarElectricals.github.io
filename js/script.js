// ============================================================
// Power-On Intro
// ============================================================
// Locks scrolling while the intro plays, then reveals the site.
// If the user has already seen it this session, skip it (so repeat
// visits/page navigation within the same tab aren't slowed down).
(function () {
    const intro = document.getElementById('power-intro');
    if (!intro) return;

    const alreadySeen = sessionStorage.getItem('introPlayed');
    if (alreadySeen) {
        intro.classList.add('intro-hide');
        return;
    }

    document.body.classList.add('intro-active');

    const INTRO_DURATION_MS = 1900;
    window.setTimeout(() => {
        intro.classList.add('intro-hide');
        document.body.classList.remove('intro-active');
        sessionStorage.setItem('introPlayed', '1');
    }, INTRO_DURATION_MS);
})();

// ============================================================
// Mobile Menu Toggle
// ============================================================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ============================================================
// Smooth Scrolling for anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================================
// Scroll-triggered reveal animations
// ============================================================
// Any element with class="reveal" fades and slides into view the
// first time it enters the viewport. Uses IntersectionObserver
// (efficient - no scroll-event listeners) and un-observes each
// element after it has revealed once, so it never re-hides.
(function () {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    if (!('IntersectionObserver' in window)) {
        // Fallback for very old browsers: just show everything.
        revealElements.forEach(el => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
})();
