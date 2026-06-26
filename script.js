document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Dynamic Canvas Box Interactivity
    const interactiveBox = document.getElementById('interactiveBox');
    const colors = ['#FFF5F5', '#EBF8FF', '#EBFBF5', '#FAF5FF'];
    let colorIndex = 0;

    if (interactiveBox) {
        interactiveBox.addEventListener('click', () => {
            colorIndex = (colorIndex + 1) % colors.length;
            interactiveBox.style.backgroundColor = colors[colorIndex];
            interactiveBox.style.transform = 'scale(1.03)';
            interactiveBox.innerHTML = `Background changed! Palette index: ${colorIndex}`;
            
            setTimeout(() => {
                interactiveBox.style.transform = 'scale(1)';
            }, 200);
        });
    }

    // 2. Alert Trigger Button 
    const alertBtn = document.getElementById('themeAlertBtn');
    if (alertBtn) {
        alertBtn.addEventListener('click', () => {
            alert('Hello there! This confirms your external vanilla Javascript configuration is working perfectly.');
        });
    }

    // 3. Contact Form Submission Handling
    const contactForm = document.getElementById('contactForm');
    const successMsg = document.getElementById('formSuccess');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (successMsg) {
                successMsg.classList.remove('d-none');
            }
            this.reset();
        });
    }

    // 4. Animated Stats Counter Logic
    const counters = document.querySelectorAll('.stat-number');
    
    const runCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let count = 0;
            const speed = target / 50; 

            const updateCount = () => {
                if (count < target) {
                    count = Math.ceil(count + speed);
                    counter.innerText = count + "+";
                    setTimeout(updateCount, 30);
                } else {
                    counter.innerText = target + "+";
                }
            };
            updateCount();
        });
    };

    // Intersection Observer to run numbers animation only when visible
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    runCounters();
                    observer.disconnect(); // Runs animation only once on scroll
                }
            });
        }, { threshold: 0.5 });

        observer.observe(statsSection);
    }
});