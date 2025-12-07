// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollEffects();
    initFormValidation();
    initAnimations();
    initScrollToTop();
});

// Navigation Toggle for Mobile
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');

        // Animate hamburger
        const bars = document.querySelectorAll('.bar');
        bars.forEach(bar => bar.classList.toggle('active'));
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            const bars = document.querySelectorAll('.bar');
            bars.forEach(bar => bar.classList.remove('active'));
        });
    });

    // Update active navigation link on scroll
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSection)) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);

    // Add floating animation class to key elements
    function addFloatingAnimation() {
        const profileImage = document.querySelector('.profile-image');
        const aboutImage = document.querySelector('.about-img');

        if (profileImage) profileImage.classList.add('floating');
        if (aboutImage) aboutImage.classList.add('floating');
    }

    // Initialize floating animations
    addFloatingAnimation();
}

// Scroll Effects
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');

    // Navbar background change on scroll
    function updateNavbar() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    }

    window.addEventListener('scroll', updateNavbar);

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Form Validation and Submission
function initFormValidation() {
    const contactForm = document.querySelector('.contact-form form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.querySelector('input[placeholder="Your Name"]');
            const email = document.querySelector('input[placeholder="Your Email"]');
            const subject = document.querySelector('input[placeholder="Subject"]');
            const message = document.querySelector('textarea[placeholder="Your Message"]');

            // Basic validation
            if (!validateForm(name, email, subject, message)) {
                return;
            }

            // Simulate form submission (replace with actual submission logic)
            showFormMessage('Thank you for your message! I\'ll get back to you soon.', 'success');

            // Reset form
            contactForm.reset();
        });
    }
}

function validateForm(name, email, subject, message) {
    let isValid = true;
    const errors = [];

    // Name validation
    if (!name.value.trim()) {
        errors.push('Name is required');
        showFieldError(name, 'Name is required');
        isValid = false;
    } else {
        clearFieldError(name);
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        errors.push('Email is required');
        showFieldError(email, 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        errors.push('Please enter a valid email');
        showFieldError(email, 'Please enter a valid email');
        isValid = false;
    } else {
        clearFieldError(email);
    }

    // Subject validation
    if (!subject.value.trim()) {
        errors.push('Subject is required');
        showFieldError(subject, 'Subject is required');
        isValid = false;
    } else {
        clearFieldError(subject);
    }

    // Message validation
    if (!message.value.trim()) {
        errors.push('Message is required');
        showFieldError(message, 'Message is required');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        errors.push('Message must be at least 10 characters');
        showFieldError(message, 'Message must be at least 10 characters');
        isValid = false;
    } else {
        clearFieldError(message);
    }

    return isValid;
}

function showFieldError(field, message) {
    field.style.borderColor = '#e74c3c';
    field.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.1)';

    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.85rem';
    errorDiv.style.marginTop = '5px';
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.style.borderColor = '#e9ecef';
    field.style.boxShadow = 'none';

    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function showFormMessage(message, type) {
    const form = document.querySelector('.contact-form form');

    // Remove existing message
    const existingMessage = form.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.padding = '15px';
    messageDiv.style.borderRadius = '10px';
    messageDiv.style.marginTop = '20px';
    messageDiv.style.textAlign = 'center';
    messageDiv.style.fontWeight = '500';

    if (type === 'success') {
        messageDiv.style.backgroundColor = '#d4edda';
        messageDiv.style.color = '#155724';
        messageDiv.style.border = '1px solid #c3e6cb';
    } else {
        messageDiv.style.backgroundColor = '#f8d7da';
        messageDiv.style.color = '#721c24';
        messageDiv.style.border = '1px solid #f5c6cb';
    }

    form.appendChild(messageDiv);

    // Auto-remove message after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Animations
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.about-content, .skills-grid, .projects-grid, .contact-content');
    animateElements.forEach(element => {
        observer.observe(element);
    });

    // Typing animation for hero subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const text = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                heroSubtitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }

        // Start typing animation after a delay
        setTimeout(typeWriter, 1000);
    }
}

// Scroll to Top Button
function initScrollToTop() {
    // Create scroll to top button
    const scrollButton = document.createElement('button');
    scrollButton.className = 'scroll-to-top';
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollButton);

    // Show/hide button based on scroll position
    function toggleScrollButton() {
        if (window.pageYOffset > 300) {
            scrollButton.classList.add('show');
        } else {
            scrollButton.classList.remove('show');
        }
    }

    window.addEventListener('scroll', toggleScrollButton);

    // Scroll to top when button is clicked
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Add loading animation to images
function addImageLoading() {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        // Add shimmer effect initially
        img.classList.add('shimmer');

        img.addEventListener('load', function() {
            img.classList.remove('shimmer');
        });

        // Handle broken images
        img.addEventListener('error', function() {
            img.classList.remove('shimmer');
            img.style.opacity = '0.5';
        });
    });
}

// Initialize image loading on page load
window.addEventListener('load', addImageLoading);

// Performance optimization - lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('shimmer');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
lazyLoadImages();

// Theme toggle functionality (can be expanded later)
function initThemeToggle() {
    // Create theme toggle button
    const themeButton = document.createElement('button');
    themeButton.className = 'theme-toggle';
    themeButton.innerHTML = '<i class="fas fa-moon"></i>';
    themeButton.setAttribute('aria-label', 'Toggle theme');
    document.body.appendChild(themeButton);

    let isDarkMode = false;

    themeButton.addEventListener('click', function() {
        isDarkMode = !isDarkMode;
        document.body.classList.toggle('dark-mode');

        if (isDarkMode) {
            themeButton.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeButton.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

// Initialize theme toggle (commented out for now)
// initThemeToggle();

// Contact form enhancement - prevent multiple submissions
let isSubmitting = false;

function preventMultipleSubmissions() {
    const form = document.querySelector('.contact-form form');
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function() {
        if (isSubmitting) {
            return false;
        }

        isSubmitting = true;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Re-enable after 3 seconds (in case of error)
        setTimeout(() => {
            isSubmitting = false;
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }, 3000);
    });
}

// Initialize form submission prevention
preventMultipleSubmissions();

// Skill progress animation (can be expanded later)
function animateSkillProgress() {
    const skillItems = document.querySelectorAll('.skill-item');

    skillItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
}

// Initialize skill animations
animateSkillProgress();

// Project filtering functionality (can be expanded later)
function initProjectFilter() {
    // This could be expanded to filter projects by technology
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.dataset.filter;

                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                projectCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
}

// Initialize project filtering
initProjectFilter();

// Newsletter signup functionality (placeholder)
function initNewsletterSignup() {
    // This could be connected to a backend service
    console.log('Newsletter signup initialized');
}

// Initialize newsletter
initNewsletterSignup();

// Analytics tracking (placeholder)
function initAnalytics() {
    // Track page views, button clicks, etc.
    console.log('Analytics initialized');
}

// Initialize analytics
initAnalytics();

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

// Service worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}

// Export functions for potential use in other scripts
window.portfolioUtils = {
    validateForm,
    showFormMessage,
    debounce,
    throttle
};
