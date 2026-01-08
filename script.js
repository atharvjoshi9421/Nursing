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

