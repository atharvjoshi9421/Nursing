 document.addEventListener('DOMContentLoaded', () => {
            
            // 1. Initialize AOS Animations
            AOS.init({
                duration: 1000, 
                once: true,     
                offset: 100,    
            });

            // 2. FAQ Logic
            const faqItems = document.querySelectorAll('.faq-item');

            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question');
                
                question.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');
                    
                    faqItems.forEach(otherItem => {
                        otherItem.classList.remove('active');
                    });

                    if (!isActive) {
                        item.classList.add('active');
                    }
                });
            });

            // 3. Tab Logic
            const tabs = document.querySelectorAll('.tab-btn');
            tabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    tabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');
                });
            });

            // 4. JOURNEY LINE ANIMATION LOGIC
            const path = document.querySelector('#journey-path-anim');
            if(path) {
                const pathLength = path.getTotalLength();

                // Set up the path to be dashed with a length equal to itself
                path.style.strokeDasharray = pathLength + ' ' + pathLength;
                path.style.strokeDashoffset = pathLength;

                window.addEventListener('scroll', () => {
                    const section = document.querySelector('.journey-section');
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;
                    const scrollY = window.scrollY;
                    const windowHeight = window.innerHeight;

                    // Calculate how much of the section has been scrolled past
                    // We start drawing when section enters view
                    let scrollPercentage = (scrollY + windowHeight - sectionTop) / (sectionHeight + windowHeight / 2);

                    // Clamp value between 0 and 1
                    scrollPercentage = Math.min(Math.max(scrollPercentage, 0), 1);

                    // Draw the line based on percentage
                    const drawLength = pathLength * scrollPercentage;
                    path.style.strokeDashoffset = pathLength - drawLength;
                });
            }
        });

          // Register GSAP
gsap.registerPlugin(ScrollTrigger);

// 1. Initial Entry Animation (Fade Up)
gsap.from(".expanding-grid", {
    scrollTrigger: {
        trigger: ".expanding-why-section",
        start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

// 2. Interaction Logic
const cards = document.querySelectorAll('.expand-card');

cards.forEach(card => {
    // Add click event (better for mobile) and hover (for desktop)
    card.addEventListener('mouseenter', () => expandCard(card));
    card.addEventListener('click', () => expandCard(card));
});

function expandCard(selectedCard) {
    // 1. Remove active class from all
    cards.forEach(c => {
        c.classList.remove('active-card');
        
        // Optional: Dim inactive cards slightly using GSAP
        gsap.to(c.querySelector('.dark-overlay'), {
            background: "linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.9))",
            duration: 0.4
        });
    });

    // 2. Add active class to selected
    selectedCard.classList.add('active-card');

    // 3. Brighten the active card
    gsap.to(selectedCard.querySelector('.dark-overlay'), {
        duration: 0.4
    });

    // 4. Animate Description Text appearing
    const desc = selectedCard.querySelector('.description');
    gsap.fromTo(desc, 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, delay: 0.1 }
    );
}

// Add this to your existing script.js

// Parallax Effect for the new Hero Section
document.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const heroBg = document.getElementById('hero-bg');
    
    if(heroBg) {
        // Move the background image at 40% of the scroll speed
        heroBg.style.transform = `translateY(${scrollPosition * 0.4}px)`;
    }
});