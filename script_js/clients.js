 // 1. Initialize AOS
        AOS.init({ duration: 800, once: true });

        // 2. GSAP Counter Animation
        gsap.registerPlugin(ScrollTrigger);

        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            
            gsap.to(counter, {
                innerText: target,
                duration: 2.5,
                snap: { innerText: 1 }, // Snap to whole numbers
                scrollTrigger: {
                    trigger: ".stats-counter-section",
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                },
                onUpdate: function() {
                    // Add '+' if the number is large
                    if(target > 100) {
                        counter.innerHTML = Math.ceil(this.targets()[0].innerText) + "+";
                    } else if (target === 98) {
                        counter.innerHTML = Math.ceil(this.targets()[0].innerText) + "%";
                    } else {
                        counter.innerHTML = Math.ceil(this.targets()[0].innerText);
                    }
                }
            });
        });