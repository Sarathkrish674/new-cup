document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Premium Animation: Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Navbar Glassmorphism on Scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.style.background = 'rgba(12, 28, 43, 0.98)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.background = 'rgba(12, 28, 43, 0.85)'; // Slightly more transparent at top
            navbar.style.boxShadow = 'none';
        }
    });

    // 3. AJAX Contact Form Submission (Mock)
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            const formStatus = document.getElementById('formStatus');

            // Loading State
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...';
            
            // Simulate AJAX Request
            setTimeout(() => {
                // Success State
                submitBtn.innerHTML = 'Sent Successfully!';
                submitBtn.classList.remove('btn-premium');
                submitBtn.classList.add('btn-premium-filled'); // Change style on success
                
                formStatus.innerHTML = `
                    <div class="alert alert-success animate__animated animate__fadeIn" role="alert">
                        Thank you! Your message has been sent. We will get back to you shortly.
                    </div>
                `;
                
                // Reset form
                contactForm.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.classList.add('btn-premium');
                    submitBtn.classList.remove('btn-premium-filled');
                    submitBtn.innerHTML = originalBtnText;
                    // formStatus.innerHTML = ''; // Keep message visible or remove
                }, 5000);
            }, 2000);
        });
    }

    // 4. Active Link Handling
    const currentLocation = window.location.href;
    const menuItems = document.querySelectorAll('.nav-link');
    const menuLength = menuItems.length;
    for (let i = 0; i < menuLength; i++) {
        if (menuItems[i].href === currentLocation) {
            menuItems[i].classList.add("active");
        }
    }
});
