// 3D Animation Controller
class Animation3D {
    constructor() {
        this.init();
    }
    
    init() {
        this.initPropertySlider();
        this.initVideoCards();
        this.initHoverEffects();
        this.initParallaxEffects();
        this.initFloatingElements();
        this.setupPerformanceOptimization();
    }
    
    // Property slider 3D effects
    initPropertySlider() {
        const slides = document.querySelectorAll('.slide-3d');
        const prevBtn = document.querySelector('.prev-btn-3d');
        const nextBtn = document.querySelector('.next-btn-3d');
        const dots = document.querySelectorAll('.dot-3d');
        
        let currentSlide = 0;
        const totalSlides = slides.length;
        
        // Auto-slide functionality
        let slideInterval = setInterval(() => nextSlide(), 5000);
        
        const showSlide = (n) => {
            slides.forEach((slide, index) => {
                slide.classList.remove('active', 'prev', 'next');
                
                if (index === n) {
                    slide.classList.add('active');
                } else if (index === (n - 1 + totalSlides) % totalSlides) {
                    slide.classList.add('prev');
                } else if (index === (n + 1) % totalSlides) {
                    slide.classList.add('next');
                }
            });
            
            // Update dots
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === n);
            });
        };
        
        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
            this.add3DTransitionEffect(); // ✅ fixed: now has correct `this`
        };
        
        const prevSlide = () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(currentSlide);
            this.add3DTransitionEffect(); // ✅ fixed
        };
        
        // Event listeners
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                clearInterval(slideInterval);
                nextSlide();
                slideInterval = setInterval(() => nextSlide(), 5000);
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                clearInterval(slideInterval);
                prevSlide();
                slideInterval = setInterval(() => nextSlide(), 5000);
            });
        }
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(slideInterval);
                currentSlide = index;
                showSlide(currentSlide);
                this.add3DTransitionEffect(); // ✅ fixed: added here too
                slideInterval = setInterval(() => nextSlide(), 5000);
            });
        });
        
        // Pause on hover
        const sliderContainer = document.querySelector('.property-slider-3d');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            
            sliderContainer.addEventListener('mouseleave', () => {
                slideInterval = setInterval(() => nextSlide(), 5000);
            });
        }
    }
    
    // Add 3D transition effects
    add3DTransitionEffect() {
        const activeSlide = document.querySelector('.slide-3d.active');
        if (activeSlide) {
            // Add a brief 3D flip effect
            activeSlide.style.transform = 'translateZ(0) rotateY(10deg)';
            setTimeout(() => {
                activeSlide.style.transform = 'translateZ(0) rotateY(0deg)';
            }, 200);
        }
    }
    
    // Video cards 3D animations
    initVideoCards() {
        const videoCards = document.querySelectorAll('.video-card-3d');
        
        videoCards.forEach((card, index) => {
            // Staggered entrance animation
            card.style.animationDelay = `${index * 0.1}s`;
            
            // Enhanced hover effects
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateZ(50px) rotateX(-5deg) rotateY(10deg)';
                this.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.3)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateZ(20px) rotateX(5deg)';
                this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.1)';
            });
            
            // Video play/pause 3D effects
            const video = card.querySelector('video');
            if (video) {
                video.addEventListener('play', () => {
                    card.classList.add('playing');
                    card.style.transform = 'translateZ(60px) scale(1.02)';
                });
                
                video.addEventListener('pause', () => {
                    card.classList.remove('playing');
                    card.style.transform = 'translateZ(50px) scale(1)';
                });
            }
        });
    }
    
    // Enhanced hover effects for all 3D elements
    initHoverEffects() {
        // Property cards
        const propertyCards = document.querySelectorAll('.property-card-3d');
        propertyCards.forEach(card => {
            this.addCardHoverEffect(card);
        });
        
        // Service cards
        const serviceCards = document.querySelectorAll('.service-card-3d');
        serviceCards.forEach(card => {
            this.addServiceCardEffect(card);
        });
        
        // Buttons
        const buttons3D = document.querySelectorAll('.btn, .search-btn-3d, .submit-btn-3d');
        buttons3D.forEach(button => {
            this.addButtonHoverEffect(button);
        });
        
        // Form fields
        const formFields = document.querySelectorAll('.search-field-3d, .form-field-3d');
        formFields.forEach(field => {
            this.addFormFieldEffect(field);
        });
    }
    
    addCardHoverEffect(card) {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateZ(50px) rotateX(0deg) rotateY(8deg)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2)';
            
            // Animate image
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.1) translateZ(20px)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateZ(20px) rotateX(5deg)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1) translateZ(0px)';
            }
        });
    }
    
    addServiceCardEffect(card) {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateZ(60px) rotateY(10deg)';
            
            const icon = this.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'translateZ(50px) rotateZ(360deg) scale(1.1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateZ(20px) rotateY(0deg)';
            
            const icon = this.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'translateZ(30px) rotateZ(0deg) scale(1)';
            }
        });
    }
    
    addButtonHoverEffect(button) {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateZ(30px) scale(1.05)';
            this.style.boxShadow = '0 15px 30px rgba(0, 123, 255, 0.4)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateZ(20px) scale(1)';
            this.style.boxShadow = '0 8px 25px rgba(0, 123, 255, 0.3)';
        });
        
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateZ(15px) scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateZ(30px) scale(1.05)';
        });
    }
    
    addFormFieldEffect(field) {
        const input = field.querySelector('input, select, textarea');
        
        if (input) {
            input.addEventListener('focus', function() {
                field.style.transform = 'translateZ(25px) rotateX(-2deg)';
                field.style.boxShadow = '0 10px 25px rgba(0, 123, 255, 0.2)';
            });
            
            input.addEventListener('blur', function() {
                field.style.transform = 'translateZ(10px) rotateX(0deg)';
                field.style.boxShadow = 'none';
            });
        }
    }
    
    // Parallax effects for 3D depth
    initParallaxEffects() {
        const parallaxElements = [
            { selector: '.hero-3d', speed: 0.5 },
            { selector: '.video-section-3d', speed: 0.3 },
            { selector: '.contact-section-3d', speed: 0.4 }
        ];
        
        window.addEventListener('scroll', throttle(() => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(({ selector, speed }) => {
                const elements = document.querySelectorAll(selector);
                elements.forEach(element => {
                    const yPos = -(scrolled * speed);
                    element.style.transform = `translateZ(${yPos * 0.05}px) translateY(${yPos}px)`;
                });
            });
        }, 16)); // 60fps throttling
    }
    
    // Floating elements animation
    initFloatingElements() {
        const floatingElements = document.querySelectorAll('.logo-item-3d, .dot-3d');
        
        floatingElements.forEach((element, index) => {
            const amplitude = 10 + (index % 3) * 5;
            const frequency = 2000 + (index % 4) * 500;
            
            this.addFloatingAnimation(element, amplitude, frequency);
        });
    }
    
    addFloatingAnimation(element, amplitude, frequency) {
        let startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const y = Math.sin(elapsed / frequency) * amplitude;
            
            element.style.transform += ` translateY(${y}px)`;
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    // Performance optimization
    setupPerformanceOptimization() {
        // Reduce animations on low-end devices
        if (this.isLowEndDevice()) {
            document.body.classList.add('reduce-motion');
            return;
        }
        
        // Pause animations when tab is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                document.body.classList.add('paused');
            } else {
                document.body.classList.remove('paused');
            }
        });
        
        // Optimize based on scroll position
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.optimizeAnimationsOnScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
    
    isLowEndDevice() {
        // Simple heuristic for low-end device detection
        return (
            navigator.hardwareConcurrency < 4 ||
            navigator.deviceMemory < 4 ||
            /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
        );
    }
    
    optimizeAnimationsOnScroll() {
        const scrollPosition = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        // Pause animations for elements far from viewport
        const animatedElements = document.querySelectorAll('.video-card-3d, .property-card-3d, .service-card-3d');
        
        animatedElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const isVisible = rect.top < windowHeight * 1.5 && rect.bottom > -windowHeight * 0.5;
            
            if (isVisible) {
                element.classList.remove('paused');
            } else {
                element.classList.add('paused');
            }
        });
    }
}

// Utility function for throttling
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

// Initialize 3D animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Animation3D();
});

// CSS for reduced motion
const reducedMotionStyles = `
    .reduce-motion * {
        animation-duration: 0.001s !important;
        animation-delay: 0s !important;
        transition-duration: 0.001s !important;
        transition-delay: 0s !important;
    }
    
    .paused * {
        animation-play-state: paused !important;
    }
    
    .paused .video-card-3d,
    .paused .property-card-3d,
    .paused .service-card-3d {
        transform: translateZ(20px) !important;
    }
`;

// Inject reduced motion styles
const animationStyleElement = document.createElement('style');
animationStyleElement.textContent = reducedMotionStyles;
document.head.appendChild(animationStyleElement);
