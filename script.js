document.addEventListener('DOMContentLoaded', () => {
    // Select all elements that need to be animated
    const animatedElements = document.querySelectorAll('.motion-text, .reveal-text, .slide-in-left, .slide-in-right, .fade-in-up, .timeline-item');
    const timelineLine = document.querySelector('.line');
    const timelineSection = document.querySelector('.timeline-section');

    // Create an Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Observe each animated element
    animatedElements.forEach(el => observer.observe(el));

    // Special Observer for the Timeline Line
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Determine height based on content, but for visual effect, set to 100% of parent
                timelineLine.style.height = '100%'; 
            }
        });
    }, { threshold: 0.1 });

    if (timelineSection) {
        timelineObserver.observe(timelineSection);
    }
    
    // Staggered animation for hero elements on load
    const heroElements = document.querySelectorAll('.hero .motion-text');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, index * 300); // 300ms delay between items
    });
});
