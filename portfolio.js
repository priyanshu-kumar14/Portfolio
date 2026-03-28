document.addEventListener("DOMContentLoaded", () => {
    // 1. Intersection Observer for Scroll Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-animate");
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    const motionTargets = document.querySelectorAll('.motion-target');
    motionTargets.forEach((el, index) => {
        // Optional staggered effect for grids
        if (el.parentElement.classList.contains('skills-grid') ||
            el.parentElement.classList.contains('hero-buttons')) {
            el.style.transitionDelay = `${(index % 4) * 100}ms`;
        }
        observer.observe(el);
    });

    // 2. Interactive Custom Cursor (Optional, keeping it subtle)
    const cursorGlow = document.createElement("div");
    cursorGlow.classList.add("cursor-glow");
    document.body.appendChild(cursorGlow);

    document.addEventListener("mousemove", (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    // Cursor Hover Effect
    const interactables = document.querySelectorAll('a, button, .nav-logo');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => cursorGlow.classList.add('cursor-glow-hover'));
        el.addEventListener('mouseleave', () => cursorGlow.classList.remove('cursor-glow-hover'));
    });

    // 3. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // 4. Custom Button Scroll Interactions
    const scrollTo = (selector) => {
        const el = document.querySelector(selector);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollDownIcon = document.querySelector('.scroll-down-icon');
    if (scrollDownIcon) scrollDownIcon.addEventListener('click', () => scrollTo('#about'));

    const viewWorkBtn = document.querySelector('.view-work-btn');
    if (viewWorkBtn) viewWorkBtn.addEventListener('click', () => scrollTo('#projects'));

    const getTouchBtn = document.querySelector('.get-touch-btn');
    if (getTouchBtn) getTouchBtn.addEventListener('click', () => scrollTo('#contact'));

    const logo = document.querySelector('.nav-logo');
    if (logo) logo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // 5. Social Links
    const linkedinBtn = document.querySelector('.linkedin-btn');
    if (linkedinBtn) linkedinBtn.addEventListener('click', () => window.open('https://www.linkedin.com/in/priyanshu-kumar-166a23382', '_blank'));

    const githubBtn = document.querySelector('.github-btn');
    if (githubBtn) githubBtn.addEventListener('click', () => window.open('https://github.com/priyanshu-kumar14', '_blank'));

    // 6. Filter Buttons Interaction & Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            const targetBtn = e.currentTarget;
            targetBtn.classList.add('active');
            
            // Filter projects
            const filterValue = targetBtn.innerText.toLowerCase().replace(/[\s/]+/g, '-');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.dataset.category.includes(filterValue)) {
                    card.style.display = 'flex';
                    setTimeout(() => card.style.opacity = '1', 10);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });

    // 7. Contact Form Mailto Logic
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name-input').value;
            const email = document.getElementById('email-input').value;
            const project = document.getElementById('project-input').value;
            const message = document.getElementById('message-input').value;
            
            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\nProject Type: ${project}\n\nMessage:\n${message}`
            );
            
            window.location.href = `mailto:priyanshukashyap1404@gmail.com?subject=${subject}&body=${body}`;
        });
    }
});
