/**
 * Bakıroğlu GURME - Main JS
 * 
 * Intersection Observer for scroll animations
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Intersection Observer for Animations
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const animateObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add class to trigger CSS animation
                entry.target.classList.add('is-visible');
                // Stop observing once animated to prevent repeat
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Get all elements with the 'animate-on-scroll' class
    const scrollElements = document.querySelectorAll('.animate-on-scroll');
    
    // Fallback or observe
    if ('IntersectionObserver' in window) {
        scrollElements.forEach(el => animateObserver.observe(el));
    } else {
        // Fallback for browsers without IntersectionObserver
        scrollElements.forEach(el => {
            el.classList.add('is-visible');
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }

    // 2. Navbar Styling on Scroll (Optional but good for UX)
    const nav = document.querySelector('.nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        } else {
            nav.style.boxShadow = 'none';
        }
    }, { passive: true });
});
