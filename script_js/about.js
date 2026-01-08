document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. INITIALIZE AOS (Global Scroll Animations)
    // ==========================================
    AOS.init({ 
        duration: 1000, 
        once: true, 
        offset: 80,
        easing: 'ease-out-cubic' 
    });

    // ==========================================
    // 2. STICKY NAVBAR EFFECT
    // ==========================================
    const header = document.querySelector('.icn-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 3. PARALLAX HERO EFFECT
    // ==========================================
    const heroSection = document.querySelector('.photo-hero');
    
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrollValue = window.scrollY;
            // Only animate if the hero is in view to save performance
            if (scrollValue < 800) {
                // Move background slower than foreground
                heroSection.style.backgroundPosition = `center ${scrollValue * 0.5}px`;
            }
        });
    }

    // ==========================================
    // 4. NUMBER COUNTER ANIMATION
    // ==========================================
    const counters = document.querySelectorAll('.counter');
    const impactSection = document.querySelector('#impact');
    let hasAnimated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; 
            const increment = target / (duration / 16); 

            let current = 0;
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current) + (target > 100 ? '+' : '%'); 
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target + (target > 100 ? '+' : '%');
                }
            };
            updateCount();
        });
    };

    // Trigger counters only when Impact section is visible
    const counterObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
            animateCounters();
            hasAnimated = true;
        }
    }, { threshold: 0.5 });

    if(impactSection) {
        counterObserver.observe(impactSection);
    }

    // ==========================================
    // 5. TEAM SECTION "VIDEO STYLE" REVEAL
    // ==========================================
    const teamObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.25 }); // Trigger when 25% visible

    const teamItems = document.querySelectorAll('.animate-split');
    teamItems.forEach(item => {
        teamObserver.observe(item);
    });

    // ==========================================
    // 6. TEXT HIGHLIGHTER TRIGGER
    // ==========================================
    // Adds a highlighter effect to bold text when scrolled into view
    const highlightObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('highlight-active');
            }
        });
    });

    document.querySelectorAll('strong').forEach(strong => {
        highlightObserver.observe(strong);
    });

});

document.addEventListener("DOMContentLoaded", function() {
    
    // Setup the Observer
    const teamObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // If the item is in the viewport
            if (entry.isIntersecting) {
                // Add the class that triggers CSS animation
                entry.target.classList.add('is-visible');
                
                // Stop observing this item (so it doesn't animate again)
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3 // Trigger when 30% of the item is visible
    });

    // Select the Board/Team items
    const teamItems = document.querySelectorAll('.team-featured-item');
    
    // Start watching them
    teamItems.forEach(item => {
        teamObserver.observe(item);
    });
});