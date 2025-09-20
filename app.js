// Enhanced Portfolio JavaScript with Fixed Navigation and Animation System
class Portfolio {
    constructor() {
        this.typingTexts = [
            'Full Stack Developer', 
            'Problem Solver',
            'Code Craftsman',
            'Tech Innovator'
        ];
        this.currentTextIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
        this.typingSpeed = 100;
        this.deletingSpeed = 50;
        this.pauseTime = 2000;
        
        // Debug flag for animation system
        this.debugAnimations = false;
        
        this.init();
    }

    init() {
        try {
            // Mark JS as loaded - this allows CSS to conditionally hide elements
            document.body.classList.add('js-loaded');
            
            console.log('Portfolio: Initializing...');
            
            this.setupEventListeners();
            this.setupScrollAnimations();
            this.setupEnhancedTypingAnimation();
            this.updateActiveNavLink();
            this.createParticles();
            this.setupParallaxEffects();
            this.initializeStaggeredAnimations();
            
            console.log('Portfolio: Initialization complete');
        } catch (error) {
            console.error('Portfolio: Initialization failed:', error);
            // Ensure content is visible if initialization fails
            this.showAllContent();
        }
    }

    // Emergency fallback to show all content
    showAllContent() {
        const staggerItems = document.querySelectorAll('.stagger-item');
        staggerItems.forEach(item => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
            item.classList.add('visible');
        });
    }

    setupEventListeners() {
        try {
            // Mobile navigation toggle
            const navToggle = document.getElementById('navToggle');
            const navMenu = document.getElementById('navMenu');
            
            if (navToggle && navMenu) {
                navToggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    navToggle.classList.toggle('active');
                    navMenu.classList.toggle('active');
                });
            }

            // FIXED: Enhanced navigation link handling
            const navLinks = document.querySelectorAll('.nav__link');
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    console.log('Nav link clicked:', link.getAttribute('href'));
                    
                    // Close mobile menu first
                    if (navToggle && navMenu) {
                        navToggle.classList.remove('active');
                        navMenu.classList.remove('active');
                    }
                    
                    const targetId = link.getAttribute('href');
                    
                    // Immediate feedback
                    this.updateActiveNavLinkImmediate(targetId);
                    
                    // Scroll to section with better error handling
                    setTimeout(() => {
                        this.scrollToSection(targetId);
                    }, 100);
                });
            });

            // FIXED: Enhanced hero button handling
            const heroButtons = document.querySelectorAll('.hero__buttons a');
            heroButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const targetId = button.getAttribute('href');
                    console.log('Hero button clicked:', targetId);
                    
                    setTimeout(() => {
                        this.scrollToSection(targetId);
                    }, 100);
                });
            });

            // Contact form handling
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
                contactForm.addEventListener('submit', this.handleFormSubmit.bind(this));
            }

            // Scroll event for header background, active nav link, and parallax
            window.addEventListener('scroll', this.throttle(() => {
                this.updateHeaderBackground();
                this.updateActiveNavLink();
                this.handleParallaxScroll();
            }, 16));

            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (navToggle && navMenu && !navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });

            // Enhanced hover effects for project cards
            this.setupEnhancedHoverEffects();
            
            console.log('Portfolio: Event listeners setup complete');
        } catch (error) {
            console.error('Portfolio: Error setting up event listeners:', error);
        }
    }

    // FIXED: Enhanced scroll to section with better targeting
    scrollToSection(targetId) {
        try {
            console.log('scrollToSection called with:', targetId);
            
            if (!targetId || !targetId.startsWith('#')) {
                console.error('Invalid target ID:', targetId);
                return;
            }

            const targetSection = document.querySelector(targetId);
            
            if (!targetSection) {
                console.error('Target section not found:', targetId);
                return;
            }

            console.log('Target section found:', targetSection);

            const header = document.querySelector('.header');
            const headerHeight = header ? header.offsetHeight : 70;
            
            // Get accurate position
            const targetPosition = targetSection.offsetTop - headerHeight - 20;
            
            console.log('Scrolling to position:', targetPosition);

            // Multiple scroll methods for better compatibility
            try {
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            } catch (smoothScrollError) {
                console.warn('Smooth scroll failed, using fallback:', smoothScrollError);
                // Fallback for browsers that don't support smooth scroll
                window.scrollTo(0, targetPosition);
            }

            // Force update active nav link after scroll
            setTimeout(() => {
                this.updateActiveNavLinkImmediate(targetId);
            }, 100);

        } catch (error) {
            console.error('Portfolio: Error scrolling to section:', error);
        }
    }

    // FIXED: Immediate nav link update for better UX
    updateActiveNavLinkImmediate(targetId) {
        try {
            const navLinks = document.querySelectorAll('.nav__link');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === targetId) {
                    link.classList.add('active');
                    console.log('Set active nav link:', targetId);
                }
            });
        } catch (error) {
            console.error('Portfolio: Error updating active nav link immediately:', error);
        }
    }

    setupScrollAnimations() {
        try {
            // Enhanced Intersection Observer with better options
            const observerOptions = {
                threshold: [0, 0.1, 0.2, 0.3],
                rootMargin: '0px 0px -100px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (this.debugAnimations) {
                        console.log(`Section ${entry.target.id} intersection:`, {
                            isIntersecting: entry.isIntersecting,
                            intersectionRatio: entry.intersectionRatio,
                            threshold: entry.threshold
                        });
                    }
                    
                    // Trigger animation when element becomes visible
                    if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
                        this.animateStaggeredElements(entry.target);
                        // Keep observing to handle scroll back up
                    }
                });
            }, observerOptions);

            // Observe all sections for staggered animations
            const sections = document.querySelectorAll('.section');
            sections.forEach(section => {
                observer.observe(section);
                if (this.debugAnimations) {
                    console.log(`Observing section: ${section.id}`);
                }
            });

            // Immediate animation for visible sections on load
            setTimeout(() => {
                this.animateVisibleSections();
            }, 500);
            
            console.log('Portfolio: Scroll animations setup complete');
        } catch (error) {
            console.error('Portfolio: Error setting up scroll animations:', error);
            // Fallback: show all content immediately
            this.showAllContent();
        }
    }

    animateVisibleSections() {
        try {
            const sections = document.querySelectorAll('.section');
            const viewportHeight = window.innerHeight;
            
            sections.forEach(section => {
                const rect = section.getBoundingClientRect();
                const isVisible = rect.top < viewportHeight && rect.bottom > 0;
                
                if (isVisible) {
                    this.animateStaggeredElements(section);
                    if (this.debugAnimations) {
                        console.log(`Auto-animating visible section: ${section.id}`);
                    }
                }
            });
        } catch (error) {
            console.error('Portfolio: Error animating visible sections:', error);
        }
    }

    animateStaggeredElements(section) {
        try {
            const staggerItems = section.querySelectorAll('.stagger-item');
            
            if (staggerItems.length === 0) {
                if (this.debugAnimations) {
                    console.log(`No stagger items found in section: ${section.id}`);
                }
                return;
            }
            
            staggerItems.forEach((item, index) => {
                // Don't re-animate already visible items
                if (item.classList.contains('visible') || item.classList.contains('animate-in')) {
                    return;
                }
                
                const delay = parseInt(item.dataset.delay) || (index * 150);
                
                setTimeout(() => {
                    item.classList.add('animate-in', 'visible');
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                    
                    if (this.debugAnimations) {
                        console.log(`Animated item ${index} in section ${section.id} with delay ${delay}ms`);
                    }
                }, delay);
            });
        } catch (error) {
            console.error('Portfolio: Error animating staggered elements:', error);
        }
    }

    initializeStaggeredAnimations() {
        try {
            // Wait for DOM to be fully ready
            setTimeout(() => {
                const staggerItems = document.querySelectorAll('.stagger-item');
                
                staggerItems.forEach((item, index) => {
                    // Only hide items if they're not in critical sections
                    const isInHero = item.closest('#home');
                    const isInHeader = item.closest('.section__header');
                    
                    if (!isInHero && !isInHeader) {
                        // Only hide if JavaScript loaded successfully
                        if (document.body.classList.contains('js-loaded')) {
                            item.style.opacity = '0';
                            item.style.transform = 'translateY(50px)';
                        }
                    } else {
                        // Keep critical content visible
                        item.classList.add('visible');
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }
                });
                
                // Trigger animations for visible sections
                this.animateVisibleSections();
                
                console.log('Portfolio: Staggered animations initialized');
            }, 100);
        } catch (error) {
            console.error('Portfolio: Error initializing staggered animations:', error);
            this.showAllContent();
        }
    }

    setupEnhancedTypingAnimation() {
        try {
            const subtitle = document.getElementById('animatedSubtitle');
            
            if (!subtitle) {
                console.warn('Portfolio: Subtitle element not found');
                return;
            }
            
            const typeText = () => {
                const currentText = this.typingTexts[this.currentTextIndex];
                
                if (this.isDeleting) {
                    // Deleting
                    subtitle.textContent = currentText.substring(0, this.currentCharIndex - 1);
                    this.currentCharIndex--;
                    
                    if (this.currentCharIndex === 0) {
                        this.isDeleting = false;
                        this.currentTextIndex = (this.currentTextIndex + 1) % this.typingTexts.length;
                        setTimeout(typeText, 500); // Pause before typing next text
                        return;
                    }
                    
                    setTimeout(typeText, this.deletingSpeed);
                } else {
                    // Typing
                    subtitle.textContent = currentText.substring(0, this.currentCharIndex + 1);
                    this.currentCharIndex++;
                    
                    if (this.currentCharIndex === currentText.length) {
                        this.isDeleting = true;
                        setTimeout(typeText, this.pauseTime); // Pause before deleting
                        return;
                    }
                    
                    setTimeout(typeText, this.typingSpeed);
                }
            };

            // Start typing animation after hero name animation
            setTimeout(() => {
                subtitle.textContent = '';
                subtitle.classList.add('typing-active');
                typeText();
            }, 1500);
            
            console.log('Portfolio: Typing animation setup complete');
        } catch (error) {
            console.error('Portfolio: Error setting up typing animation:', error);
        }
    }

    createParticles() {
        try {
            const particlesContainer = document.getElementById('particles');
            if (!particlesContainer) {
                console.warn('Portfolio: Particles container not found');
                return;
            }
            
            const particleCount = 50;
            
            // Clear existing particles
            particlesContainer.innerHTML = '';
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                // Random position
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                
                // Random animation duration and delay
                const duration = 4 + Math.random() * 8; // 4-12 seconds
                const delay = Math.random() * 5; // 0-5 seconds delay
                
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.animationDuration = duration + 's';
                particle.style.animationDelay = delay + 's';
                
                // Random color from accent colors
                const colors = ['#4fa0ff', '#52ff4f', '#a855f7', '#f97316'];
                const color = colors[Math.floor(Math.random() * colors.length)];
                particle.style.background = color;
                particle.style.boxShadow = `0 0 10px ${color}`;
                
                particlesContainer.appendChild(particle);
            }
            
            console.log('Portfolio: Particles created');
        } catch (error) {
            console.error('Portfolio: Error creating particles:', error);
        }
    }

    setupParallaxEffects() {
        try {
            // Create parallax elements if they don't exist
            const hero = document.querySelector('.hero');
            if (hero && !hero.querySelector('.parallax-layer-1')) {
                const layer1 = document.createElement('div');
                layer1.className = 'parallax-layer-1';
                layer1.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: radial-gradient(circle at 30% 60%, rgba(79, 160, 255, 0.05) 0%, transparent 60%);
                    pointer-events: none;
                    z-index: 1;
                `;
                hero.appendChild(layer1);
            }
            
            console.log('Portfolio: Parallax effects setup');
        } catch (error) {
            console.error('Portfolio: Error setting up parallax effects:', error);
        }
    }

    handleParallaxScroll() {
        try {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            // Parallax for hero background
            const parallaxLayer = document.querySelector('.parallax-layer-1');
            
            if (parallaxLayer) {
                parallaxLayer.style.transform = `translateY(${rate}px)`;
            }
            
            // Parallax for background shapes
            const shapes = document.querySelectorAll('.shape');
            shapes.forEach((shape, index) => {
                const speed = 0.2 + (index * 0.1);
                const yPos = -(scrolled * speed);
                shape.style.transform = `translateY(${yPos}px)`;
            });
        } catch (error) {
            // Silently handle parallax errors to avoid spam
        }
    }

    setupEnhancedHoverEffects() {
        try {
            // Enhanced hover effects for project cards
            const projectCards = document.querySelectorAll('.project-card');
            projectCards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    this.addRippleEffect(card);
                });
            });

            // Enhanced hover effects for skill tags
            const skillTags = document.querySelectorAll('.skill-tag');
            skillTags.forEach(tag => {
                tag.addEventListener('mouseenter', (e) => {
                    this.createSparkEffect(e.target);
                });
            });
            
            console.log('Portfolio: Enhanced hover effects setup');
        } catch (error) {
            console.error('Portfolio: Error setting up hover effects:', error);
        }
    }

    addRippleEffect(element) {
        try {
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(79, 160, 255, 0.3) 0%, transparent 70%);
                transform: translate(-50%, -50%);
                animation: ripple 0.8s ease-out;
                pointer-events: none;
                z-index: 1;
            `;
            
            element.style.position = 'relative';
            element.appendChild(ripple);
            
            // Add ripple animation if it doesn't exist
            if (!document.querySelector('#ripple-style')) {
                const style = document.createElement('style');
                style.id = 'ripple-style';
                style.textContent = `
                    @keyframes ripple {
                        to {
                            width: 400px;
                            height: 400px;
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.remove();
                }
            }, 800);
        } catch (error) {
            console.error('Portfolio: Error adding ripple effect:', error);
        }
    }

    createSparkEffect(element) {
        try {
            const rect = element.getBoundingClientRect();
            const sparks = 5;
            
            for (let i = 0; i < sparks; i++) {
                const spark = document.createElement('div');
                spark.style.cssText = `
                    position: fixed;
                    width: 4px;
                    height: 4px;
                    background: #52ff4f;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1000;
                    left: ${rect.left + rect.width / 2}px;
                    top: ${rect.top + rect.height / 2}px;
                    animation: spark 1s ease-out forwards;
                `;
                
                // Random direction for each spark
                const angle = (360 / sparks) * i;
                const distance = 30 + Math.random() * 20;
                const endX = Math.cos(angle * Math.PI / 180) * distance;
                const endY = Math.sin(angle * Math.PI / 180) * distance;
                
                spark.style.setProperty('--end-x', endX + 'px');
                spark.style.setProperty('--end-y', endY + 'px');
                
                document.body.appendChild(spark);
                
                setTimeout(() => {
                    if (spark.parentNode) {
                        spark.remove();
                    }
                }, 1000);
            }
            
            // Add spark animation if it doesn't exist
            if (!document.querySelector('#spark-style')) {
                const style = document.createElement('style');
                style.id = 'spark-style';
                style.textContent = `
                    @keyframes spark {
                        0% {
                            transform: translate(0, 0) scale(1);
                            opacity: 1;
                        }
                        100% {
                            transform: translate(var(--end-x), var(--end-y)) scale(0);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
        } catch (error) {
            console.error('Portfolio: Error creating spark effect:', error);
        }
    }

    updateHeaderBackground() {
        try {
            const header = document.querySelector('.header');
            if (!header) return;
            
            const scrolled = window.scrollY > 50;
            
            if (scrolled) {
                header.style.background = 'rgba(25, 25, 25, 0.98)';
                header.style.backdropFilter = 'blur(15px)';
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
            } else {
                header.style.background = 'rgba(25, 25, 25, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
                header.style.boxShadow = 'none';
            }
        } catch (error) {
            console.error('Portfolio: Error updating header background:', error);
        }
    }

    updateActiveNavLink() {
        try {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav__link');
            const headerHeight = document.querySelector('.header')?.offsetHeight || 70;
            
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop - headerHeight - 100;
                const sectionHeight = section.offsetHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            // Default to home if at top
            if (window.scrollY < 100) {
                current = 'home';
            }

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        } catch (error) {
            console.error('Portfolio: Error updating active nav link:', error);
        }
    }

    handleFormSubmit(e) {
        try {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const formObject = {};
            
            // Convert FormData to object
            formData.forEach((value, key) => {
                formObject[key] = value;
            });

            // Basic validation
            if (!this.validateForm(formObject)) {
                return;
            }

            // Simulate form submission
            this.submitForm(formObject);
        } catch (error) {
            console.error('Portfolio: Error handling form submit:', error);
            this.showErrorMessage('There was an error processing your form. Please try again.');
        }
    }

    validateForm(data) {
        try {
            const { name, email, subject, message } = data;
            
            // Clear previous errors
            this.clearFormErrors();

            let isValid = true;

            // Name validation
            if (!name || name.trim().length < 2) {
                this.showFieldError('name', 'Name must be at least 2 characters long');
                isValid = false;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email)) {
                this.showFieldError('email', 'Please enter a valid email address');
                isValid = false;
            }

            // Subject validation
            if (!subject || subject.trim().length < 3) {
                this.showFieldError('subject', 'Subject must be at least 3 characters long');
                isValid = false;
            }

            // Message validation
            if (!message || message.trim().length < 10) {
                this.showFieldError('message', 'Message must be at least 10 characters long');
                isValid = false;
            }

            return isValid;
        } catch (error) {
            console.error('Portfolio: Error validating form:', error);
            return false;
        }
    }

    showFieldError(fieldName, message) {
        try {
            const field = document.getElementById(fieldName);
            if (!field) return;
            
            const formGroup = field.closest('.form-group');
            if (!formGroup) return;
            
            // Remove existing error
            const existingError = formGroup.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }

            // Add error styling
            field.style.borderColor = '#ff4f4f';
            field.style.boxShadow = '0 0 0 3px rgba(255, 79, 79, 0.2)';
            
            // Create error message
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.style.cssText = `
                color: #ff4f4f;
                font-size: 12px;
                margin-top: 4px;
                animation: fadeInUp 0.3s ease;
            `;
            errorDiv.textContent = message;
            
            formGroup.appendChild(errorDiv);
        } catch (error) {
            console.error('Portfolio: Error showing field error:', error);
        }
    }

    clearFormErrors() {
        try {
            // Remove error messages
            const errorMessages = document.querySelectorAll('.error-message');
            errorMessages.forEach(error => error.remove());

            // Reset field styles
            const formControls = document.querySelectorAll('.form-control');
            formControls.forEach(control => {
                control.style.borderColor = '';
                control.style.boxShadow = '';
            });
        } catch (error) {
            console.error('Portfolio: Error clearing form errors:', error);
        }
    }

    async submitForm(data) {
        try {
            const submitButton = document.querySelector('#contactForm button[type="submit"]');
            if (!submitButton) return;
            
            const originalText = submitButton.textContent;
            
            // Show loading state with animation
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            submitButton.style.background = 'linear-gradient(45deg, #4fa0ff, #52ff4f)';
            
            try {
                // Simulate API call
                await this.simulateApiCall(data);
                
                // Show success message
                this.showSuccessMessage('Message sent successfully! I\'ll get back to you soon.');
                
                // Reset form with animation
                this.animateFormReset();
                
            } catch (error) {
                // Show error message
                this.showErrorMessage('There was an error sending your message. Please try again.');
            } finally {
                // Reset button
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    submitButton.style.background = '';
                }, 1000);
            }
        } catch (error) {
            console.error('Portfolio: Error submitting form:', error);
        }
    }

    animateFormReset() {
        try {
            const formControls = document.querySelectorAll('.form-control');
            formControls.forEach((control, index) => {
                setTimeout(() => {
                    control.style.transform = 'scale(0.95)';
                    control.value = '';
                    setTimeout(() => {
                        control.style.transform = 'scale(1)';
                    }, 150);
                }, index * 100);
            });
        } catch (error) {
            console.error('Portfolio: Error animating form reset:', error);
        }
    }

    simulateApiCall(data) {
        return new Promise((resolve, reject) => {
            // Simulate network delay
            setTimeout(() => {
                // Simulate success (90% of the time)
                if (Math.random() > 0.1) {
                    console.log('Form submitted:', data);
                    resolve();
                } else {
                    reject(new Error('Network error'));
                }
            }, 2000);
        });
    }

    showSuccessMessage(message) {
        this.showNotification(message, 'success');
    }

    showErrorMessage(message) {
        this.showNotification(message, 'error');
    }

    showNotification(message, type) {
        try {
            // Remove existing notifications
            const existingNotifications = document.querySelectorAll('.notification');
            existingNotifications.forEach(notification => notification.remove());

            // Create notification
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                padding: 16px 24px;
                border-radius: 12px;
                color: white;
                font-weight: 500;
                z-index: 10000;
                transform: translateX(100%) scale(0.8);
                transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                max-width: 300px;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                backdrop-filter: blur(10px);
            `;

            if (type === 'success') {
                notification.style.background = 'linear-gradient(135deg, #52ff4f, #4fa0ff)';
                notification.style.color = '#191919';
            } else {
                notification.style.background = 'linear-gradient(135deg, #ff4f4f, #f97316)';
            }

            notification.textContent = message;
            document.body.appendChild(notification);

            // Animate in
            setTimeout(() => {
                notification.style.transform = 'translateX(0) scale(1)';
            }, 100);

            // Auto remove after 5 seconds
            setTimeout(() => {
                notification.style.transform = 'translateX(100%) scale(0.8)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 400);
            }, 5000);
        } catch (error) {
            console.error('Portfolio: Error showing notification:', error);
        }
    }

    // Throttle function for performance
    throttle(func, limit) {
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

    // Handle window resize for particles
    handleResize() {
        try {
            this.createParticles();
        } catch (error) {
            console.error('Portfolio: Error handling resize:', error);
        }
    }
}

// Additional animation styles
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .typing-active::after {
        content: '|';
        animation: blink 1s infinite;
        color: #4fa0ff;
    }
    
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
    
    .notification {
        font-family: var(--font-family-base);
        font-size: 14px;
        line-height: 1.4;
    }
    
    @keyframes float {
        0%, 100% {
            transform: translateY(0px) rotate(0deg);
        }
        33% {
            transform: translateY(-10px) rotate(1deg);
        }
        66% {
            transform: translateY(-5px) rotate(-1deg);
        }
    }
    
    .particle {
        animation: float 6s infinite ease-in-out;
    }
    
    /* Enhanced loading states */
    .btn:disabled {
        position: relative;
        overflow: hidden;
    }
    
    .btn:disabled::after {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        animation: loading 1.5s infinite;
    }
    
    @keyframes loading {
        0% { left: -100%; }
        100% { left: 100%; }
    }
`;
document.head.appendChild(additionalStyles);

// Initialize portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('DOM loaded, initializing Portfolio...');
        const portfolio = new Portfolio();
        
        // Handle window resize
        window.addEventListener('resize', portfolio.throttle(() => {
            portfolio.handleResize();
        }, 250));
        
        // Initialize particles on load
        setTimeout(() => {
            portfolio.createParticles();
        }, 1000);
        
        // Debug mode toggle (for development)
        window.toggleAnimationDebug = () => {
            portfolio.debugAnimations = !portfolio.debugAnimations;
            console.log('Animation debug:', portfolio.debugAnimations ? 'ON' : 'OFF');
        };
        
        // FIXED: Manual navigation functions for debugging
        window.scrollToAbout = () => portfolio.scrollToSection('#about');
        window.scrollToSkills = () => portfolio.scrollToSection('#skills');
        window.scrollToProjects = () => portfolio.scrollToSection('#projects');
        window.scrollToContact = () => portfolio.scrollToSection('#contact');
        window.scrollToHome = () => portfolio.scrollToSection('#home');
        
        console.log('Portfolio initialization complete');
        console.log('Debug functions available: scrollToAbout(), scrollToSkills(), scrollToProjects(), scrollToContact(), scrollToHome()');
    } catch (error) {
        console.error('Critical error initializing Portfolio:', error);
        
        // Emergency fallback - make all content visible
        setTimeout(() => {
            const staggerItems = document.querySelectorAll('.stagger-item');
            staggerItems.forEach(item => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
                item.classList.add('visible');
            });
        }, 100);
    }
});

// Add some utility functions for enhanced functionality
window.PortfolioUtils = {
    // Debounce function for performance
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Check if element is in viewport
    isInViewport: (element) => {
        try {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        } catch (error) {
            return false;
        }
    },

    // Generate random color from palette
    getRandomAccentColor: () => {
        const colors = ['#4fa0ff', '#52ff4f', '#a855f7', '#f97316', '#ff4f4f'];
        return colors[Math.floor(Math.random() * colors.length)];
    },
    
    // Create custom cursor trail effect
    createCursorTrail: () => {
        try {
            let mouseX = 0, mouseY = 0;
            let trailElements = [];
            
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                const trail = document.createElement('div');
                trail.style.cssText = `
                    position: fixed;
                    width: 6px;
                    height: 6px;
                    background: ${PortfolioUtils.getRandomAccentColor()};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9999;
                    left: ${mouseX}px;
                    top: ${mouseY}px;
                    animation: cursorTrail 1s ease-out forwards;
                `;
                
                document.body.appendChild(trail);
                trailElements.push(trail);
                
                setTimeout(() => {
                    if (trail.parentNode) {
                        trail.remove();
                    }
                    trailElements = trailElements.filter(el => el !== trail);
                }, 1000);
            });
            
            // Add cursor trail animation
            if (!document.querySelector('#cursor-trail-style')) {
                const style = document.createElement('style');
                style.id = 'cursor-trail-style';
                style.textContent = `
                    @keyframes cursorTrail {
                        0% {
                            transform: scale(1);
                            opacity: 0.8;
                        }
                        100% {
                            transform: scale(0);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
        } catch (error) {
            console.error('Error creating cursor trail:', error);
        }
    }
};

// Optional: Enable cursor trail on non-mobile devices
if (window.innerWidth > 768) {
    // Uncomment the line below to enable cursor trail effect
    // PortfolioUtils.createCursorTrail();
}