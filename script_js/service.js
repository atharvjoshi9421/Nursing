 // --- Filter Logic ---
        function filterCategory(catId, btnElement) {
            // Reset Buttons
            document.querySelectorAll('.sidebar-btn').forEach(b => b.classList.remove('active'));
            if(btnElement) btnElement.classList.add('active');

            // Hide all sections
            document.querySelectorAll('.product-category').forEach(sec => sec.classList.add('d-none'));

            // Show selected
            const target = document.getElementById(catId);
            if(target) {
                target.classList.remove('d-none');
                window.scrollTo({top: target.offsetTop - 150, behavior: 'smooth'});
            }
        }

        function showAll() {
             document.querySelectorAll('.sidebar-btn').forEach(b => b.classList.remove('active'));
             document.querySelectorAll('.product-category').forEach(sec => sec.classList.remove('d-none'));
        }

         // --- NAV DROPDOWN LOGIC ---
        function activateFromDropdown(catId) {
            // Find the corresponding sidebar button using the new IDs added in HTML
            const sidebarBtn = document.getElementById('btn-' + catId);
            
            if(sidebarBtn) {
                // If sidebar exists (desktop), simulate a click on it to keep sync
                filterCategory(catId, sidebarBtn);
            } else {
                // Fallback if sidebar is hidden or missing
                filterCategory(catId, null);
            }
        }

        function showAll() {
             document.querySelectorAll('.sidebar-btn').forEach(b => b.classList.remove('active'));
             document.querySelectorAll('.product-category').forEach(sec => sec.classList.remove('d-none'));
        }


        // --- Data & Modal ---
        const serviceDB = {
            'injection': {
                title: "Injections & IV Support",
                image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800",
                desc: "Our registered nurses ensure pain-free administration of prescribed injections and IV fluids in the comfort of your home, following strict aseptic techniques.",
                specs: ["IV Cannulation & Fluid Administration", "Intramuscular (IM) Injections", "Antibiotic Administration", "Sugar Check & Insulin Administration"]
            },
            'icu': {
                title: "ICU Setup at Home",
                image: "ICU Setup at Home.jpg",
                desc: "For critical patients who wish to be home, we replicate a hospital ICU environment with necessary medical equipment and specialized ICU nurses.",
                specs: ["Ventilator / BiPAP Setup", "Multipara Monitor for Vitals", "Oxygen Concentrator Support", "24x7 Critical Care Nurse"]
            },
            'catheter': {
                title: "Catheterization & Tube Care",
                image: "Catheterization & Tube Care.jpg",
                desc: "Professional handling of urinary catheters and feeding tubes to prevent infections and ensure patient comfort.",
                specs: ["Foley's Catheter Insertion/Removal", "Ryle's Tube (Nasogastric) Insertion", "Stoma Care / Colostomy Care", "Bladder Wash"]
            },
            'hygiene': {
                title: "Bathing & Personal Hygiene",
                image: "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=800",
                desc: "Maintaining hygiene is crucial for recovery. Our caregivers provide respectful and thorough cleaning services for bedridden patients.",
                specs: ["Bed Bath / Sponge Bath", "Diaper Change & Cleaning", "Hair Washing & Nail Clipping", "Oral Hygiene Care"]
            },
            'mobility': {
                title: "Mobility Assistance",
                image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800",
                desc: "Prevent bedsores and stiffness with our mobility support services, helping patients move safely.",
                specs: ["Wheelchair Transfer", "Walking Support", "Position Changing (every 2 hours)", "Passive Exercises"]
            },
            'wound': {
                title: "Advanced Wound Care",
                image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=800",
                desc: "Proper dressing is vital for healing. We handle complex surgical wounds, diabetic foot ulcers, and bedsores.",
                specs: ["Surgical Stitch Removal", "Bedsore Dressing & Management", "Diabetic Foot Care", "Post-Trauma Wound Care"]
            },
            'rehab': {
                title: "Rehabilitation Support",
                image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800",
                desc: "Support for patients recovering from Orthopedic surgeries like fractures, knee replacements, or hip surgeries.",
                specs: ["Physiotherapy Exercise Assistance", "Gait Training", "Post-Fracture Care", "Muscle Strengthening Support"]
            },
            'home_attendant': {
                title: "24x7 Live-in Attendant",
                image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800",
                desc: "A dedicated caregiver who stays at your home 24/7 to look after the patient's every need, ensuring you have peace of mind.",
                specs: ["Medication Reminders", "Feeding & Toilet Assistance", "Night Monitoring", "Companionship"]
            },
            'hospital_attendant': {
                title: "Hospital Attendant",
                image: "https://plus.unsplash.com/premium_photo-1661766569022-1b7f918ac3f3?w=800",
                desc: "Family members often cannot stay at the hospital 24/7. Our attendants bridge that gap.",
                specs: ["Patient monitoring in ward", "Assisting with hospital procedures", "Fetching medicines/reports", "Keeping family updated"]
            },
            'dementia': {
                title: "Dementia & Alzheimer's Care",
                image: "Dementia & Alzheimer's Care.jpg",
                desc: "Patience is key. Our trained staff understands the behavioral changes in dementia patients and handles them with love.",
                specs: ["Safety Supervision (Wandering prevention)", "Memory Games & Engagement", "Assisted Daily Living", "Calm & Patient Handling"]
            },
            'companion': {
                title: "Senior Companionship",
                image: "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=800",
                desc: "Loneliness affects health. Our care companions engage seniors in conversations, walks, and activities.",
                specs: ["Accompanying to Doctor Visits", "Reading & Recreation", "Morning/Evening Walks", "General Health Monitoring"]
            },
            'newborn': {
                title: "Newborn & Mother Care",
                image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800",
                desc: "Post-delivery support for the new mother and expert handling of the fragile newborn.",
                specs: ["Newborn Massage & Bath", "Umbilical Cord Care", "Mother's Post-Natal Massage", "Breastfeeding Support"]
            },
            'babysit': {
                title: "Professional Babysitting",
                image: "https://images.unsplash.com/photo-1502781252888-9143ba7f074e?w=800",
                desc: "Need to step out? Trust our verified babysitters to keep your child safe and engaged.",
                specs: ["Feeding & Nap Time Management", "Play & Activity Engagement", "Diaper Changing", "Safe Supervision"]
            }
        };

        function openModal(id) {
            const data = serviceDB[id];
            if(!data) return;

            document.getElementById('modal-title').textContent = data.title;
            document.getElementById('modal-img').src = data.image;
            document.getElementById('modal-desc').textContent = data.desc;
            
            const list = document.getElementById('modal-specs');
            list.innerHTML = "";
            data.specs.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fas fa-check-circle"></i> ${item}`;
                list.appendChild(li);
            });

            document.getElementById('product-modal').style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            document.getElementById('product-modal').style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        
        window.onclick = function(e) {
            if (e.target == document.getElementById('product-modal')) {
                closeModal();
            }
        }
        
        // Initial setup
        filterCategory('clinical', document.querySelector('.sidebar-btn'));