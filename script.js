document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    if (mobileMenuBtn && closeMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });

        // Close menu when a link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
    }

    // 2. Navbar glass effect on scroll
    const nav = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(15, 23, 18, 0.85)';
            nav.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
        } else {
            nav.style.background = 'rgba(15, 23, 18, 0.7)';
            nav.style.boxShadow = 'none';
        }
    });

    // 3. Initialize VanillaTilt conditionally (fallback if data-tilt isn't auto-firing)
    // The library usually auto-initializes elements with `data-tilt`, 
    // but we can ensure it hooks onto our specific elements smoothly
    if (typeof VanillaTilt !== 'undefined') {
        const tiltCards = document.querySelectorAll('.treatment-card');
        VanillaTilt.init(tiltCards, {
            max: 12,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
            scale: 1.02
        });

        const reviewCards = document.querySelectorAll('.review-card');
        VanillaTilt.init(reviewCards, {
            max: 10,
            speed: 400,
            glare: false,
            scale: 1.02
        });
    } else {
        console.warn("VanillaTilt library is not loaded properly.");
    }

    // 4. Subtle Parallax for ambient orbs on mousemove
    const orbs = document.querySelectorAll('.ambient-orb');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;

        orbs.forEach((orb, index) => {
            // Give each orb a slightly different speed multiplier
            const speed = (index + 1) * 20; 
            const x = mouseX * speed;
            const y = mouseY * speed;
            
            orb.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

});
