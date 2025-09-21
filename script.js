// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(el => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = el.getAttribute('data-tooltip');
        el.appendChild(tooltip);
        
        el.addEventListener('mouseenter', () => {
            tooltip.classList.add('show');
        });
        
        el.addEventListener('mouseleave', () => {
            tooltip.classList.remove('show');
        });
    });

    // Initialize loading screen
    const loadingScreen = document.querySelector('.loader');
    
    // Function to hide loader
    function hideLoader() {
        if (!loadingScreen) return;
        
        // Add loaded class to body
        document.body.classList.add('loaded');
        
        // Remove loader from DOM after animation
        setTimeout(() => {
            if (loadingScreen && loadingScreen.parentNode) {
                loadingScreen.style.display = 'none';
            }
        }, 600); // Match this with CSS transition duration
        
        // Initialize animations
        animateOnScroll();
        startCounters();
    }
    
    // Set up loading simulation
    if (loadingScreen) {
        const progressBar = document.createElement('div');
        progressBar.className = 'loader-progress';
        loadingScreen.appendChild(progressBar);
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            progressBar.style.width = `${progress}%`;
            
            if (progress === 100) {
                clearInterval(interval);
                hideLoader();
            }
        }, 100);
        
        // Fallback in case loading takes too long
        setTimeout(hideLoader, 5000);
    }
    
    // Animate elements on scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.fade-in, .slide-up, .slide-left, .slide-right, .feature-card, .step, .stat-item, .testimonial, .contact-form, .contact-info');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (elementTop < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    }
    
    // Counter animation
    function startCounters() {
        const counters = document.querySelectorAll('.counter');
        const speed = 200;
        
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / speed;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(startCounters, 1);
            } else {
                counter.innerText = target;
            }
        });
    }
    
    // Health tips carousel
    const healthTips = [
        "Stay hydrated! Aim for 8 glasses of water daily.",
        "Take short breaks every hour to stretch and move around.",
        "Practice deep breathing exercises to reduce stress.",
        "Aim for 7-9 hours of quality sleep each night.",
        "Incorporate strength training 2-3 times per week."
    ];
    
    const tipElement = document.getElementById('health-tip');
    if (tipElement) {
        let currentTip = 0;
        
        function showNextTip() {
            tipElement.style.opacity = 0;
            
            setTimeout(() => {
                currentTip = (currentTip + 1) % healthTips.length;
                tipElement.textContent = healthTips[currentTip];
                tipElement.style.opacity = 1;
            }, 300);
        }
        
        // Change tip every 8 seconds
        setInterval(showNextTip, 8000);
        
        // Show first tip immediately
        tipElement.textContent = healthTips[0];
    }
    
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed header
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navLinks && navLinks.classList.contains('active')) {
                    mobileMenuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
            }
        });
    });
    
    // Form validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset previous errors
            const errorElements = this.querySelectorAll('.error');
            errorElements.forEach(el => el.classList.remove('error'));
            
            // Get form elements
            const name = this.querySelector('input[name="name"]');
            const email = this.querySelector('input[name="email"]');
            const message = this.querySelector('textarea[name="message"]');
            let isValid = true;
            
            // Validate name
            if (!name.value.trim()) {
                name.closest('.form-group').classList.add('error');
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                email.closest('.form-group').classList.add('error');
                isValid = false;
            }
            
            // Validate message
            if (!message.value.trim()) {
                message.closest('.form-group').classList.add('error');
                isValid = false;
            }
            
            // If form is valid, submit it
            if (isValid) {
                // Here you would typically send the form data to a server
                const formData = new FormData(this);
                console.log('Form submitted:', Object.fromEntries(formData));
                
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.textContent = 'Thank you for your message! We will get back to you soon.';
                successMessage.style.color = '#4CAF50';
                successMessage.style.marginTop = '1rem';
                successMessage.style.fontWeight = '500';
                
                // Clear the form
                this.reset();
                
                // Remove any existing success message
                const existingMessage = this.querySelector('.success-message');
                if (existingMessage) {
                    existingMessage.remove();
                }
                
                this.appendChild(successMessage);
            }
        });
    }
    
    // Add scroll event listener for animations
    window.addEventListener('scroll', animateOnScroll);
    
    // Run once on page load
    animateOnScroll();
});
