document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Create Background Animation Elements
    const bgContainer = document.createElement('div');
    bgContainer.className = 'bg-animations';
    document.body.prepend(bgContainer);

    // Create Glow Orbs
    for (let i = 0; i < 3; i++) {
        const orb = document.createElement('div');
        orb.className = 'glow-orb';
        orb.style.left = Math.random() * 100 + '%';
        orb.style.top = Math.random() * 100 + '%';
        orb.style.animationDelay = (i * 5) + 's';
        bgContainer.appendChild(orb);
    }

    // Create Gold Dust Particles
    const particleCount = 40; // Increased count
    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 5 + 2 + 'px';
        p.style.width = size;
        p.style.height = size;
        p.style.left = Math.random() * 100 + '%';
        p.style.setProperty('--d', (Math.random() * 15 + 10) + 's');
        p.style.animationDelay = (Math.random() * 20) + 's';
        bgContainer.appendChild(p);
    }

    // Parallax background drift on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        bgContainer.style.transform = `translateY(${scrolled * 0.3}px)`;
    });

    // Interactive spotlight on products section
    const productsSection = document.querySelector('.products');
    window.addEventListener('mousemove', (e) => {
        if (productsSection) {
            const rect = productsSection.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            productsSection.style.setProperty('--x', x + '%');
            productsSection.style.setProperty('--y', y + '%');
        }
    });

    // ScrollReveal Animations
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 2000,
        delay: 200,
        reset: false
    });

    sr.reveal('.reveal-top', {});
    sr.reveal('.reveal-bottom', { origin: 'bottom' });
    sr.reveal('.reveal-item', { interval: 200 });
});
