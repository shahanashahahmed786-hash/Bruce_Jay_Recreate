// 3D Carousel Controller
class Carousel3D {
    constructor() {
        this.carousels = [];
        this.init();
    }
    
    init() {
        this.initLogoCarousel();
        this.initImageCarousels();
        this.setupAutoplay();              // ✅ now implemented below
        this.setupResponsiveHandling();
    }
    
    // ---- NEW: central autoplay bootstrap (prevents the missing-method error)
    setupAutoplay() {
        // Ensure all existing carousels have autoplay running with proper intervals
        this.carousels.forEach((c) => {
            const interval = c.type === 'logo' ? 3000 : 5000;
            this.startAutoplay(c, interval);
        });
    }

    // Logo carousel initialization
    initLogoCarousel() {
        const logoCarousel = document.querySelector('.logo-carousel-3d');
        if (!logoCarousel) return;
        
        const logoTrack = logoCarousel.querySelector('.logo-track-3d');
        const logoItems = logoCarousel.querySelectorAll('.logo-item-3d');
        const prevBtn = logoCarousel.querySelector('.carousel-prev-3d');
        const nextBtn = logoCarousel.querySelector('.carousel-next-3d');
        
        if (!logoTrack || logoItems.length === 0) return;
        
        const carousel = {
            element: logoCarousel,
            track: logoTrack,
            items: logoItems,
            prevBtn: prevBtn,
            nextBtn: nextBtn,
            currentIndex: 0,
            totalItems: logoItems.length,
            itemWidth: 190, // 150px + 40px margin
            visibleItems: this.getVisibleItems(),
            autoplayInterval: null,
            isAnimating: false,
            type: 'logo'
        };
        
        this.setupCarouselControls(carousel);
        this.setupCarousel3DEffects(carousel);
        this.carousels.push(carousel);
        
        // Start autoplay for logo carousel
        this.startAutoplay(carousel, 3000);
    }
    
    // Image carousel initialization (for galleries)
    initImageCarousels() {
        const imageCarousels = document.querySelectorAll('.image-carousel-3d');
        
        imageCarousels.forEach(carouselElement => {
            const track = carouselElement.querySelector('.carousel-track-3d');
            const items = carouselElement.querySelectorAll('.carousel-item-3d');
            const prevBtn = carouselElement.querySelector('.carousel-prev-3d');
            const nextBtn = carouselElement.querySelector('.carousel-next-3d');
            const indicators = carouselElement.querySelectorAll('.carousel-indicator');
            
            if (!track || items.length === 0) return;
            
            const carousel = {
                element: carouselElement,
                track: track,
                items: items,
                prevBtn: prevBtn,
                nextBtn: nextBtn,
                indicators: indicators,
                currentIndex: 0,
                totalItems: items.length,
                autoplayInterval: null,
                isAnimating: false,
                type: 'image'
            };
            
            this.setupCarouselControls(carousel);
            this.setupImageCarousel3DEffects(carousel);
            this.carousels.push(carousel);
            
            // Start autoplay for image carousels
            this.startAutoplay(carousel, 5000);
        });
    }
    
    // Setup carousel navigation controls
    setupCarouselControls(carousel) {
        // Previous button
        if (carousel.prevBtn) {
            carousel.prevBtn.addEventListener('click', () => {
                this.previousSlide(carousel);
            });
        }
        
        // Next button
        if (carousel.nextBtn) {
            carousel.nextBtn.addEventListener('click', () => {
                this.nextSlide(carousel);
            });
        }
        
        // Indicator dots (for image carousels)
        if (carousel.indicators) {
            carousel.indicators.forEach((indicator, index) => {
                indicator.addEventListener('click', () => {
                    this.goToSlide(carousel, index);
                });
            });
        }
        
        // Pause autoplay on hover
        carousel.element.addEventListener('mouseenter', () => {
            this.pauseAutoplay(carousel);
        });
        
        carousel.element.addEventListener('mouseleave', () => {
            if (carousel.type === 'logo') {
                this.startAutoplay(carousel, 3000);
            } else {
                this.startAutoplay(carousel, 5000);
            }
        });
        
        // Touch/swipe support
        this.setupTouchControls(carousel);
    }
    
    // Setup 3D effects for logo carousel
    setupCarousel3DEffects(carousel) {
        carousel.items.forEach((item, index) => {
            // Initial 3D positioning
            const offset = index * carousel.itemWidth;
            item.style.transform = `translateX(${offset}px) translateZ(20px) rotateY(5deg)`;
            
            // Enhanced hover effects
            item.addEventListener('mouseenter', () => {
                if (!carousel.isAnimating) {
                    item.style.transform = `translateX(${offset}px) translateZ(40px) rotateY(0deg) scale(1.1)`;
                    item.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
                }
            });
            
            item.addEventListener('mouseleave', () => {
                if (!carousel.isAnimating) {
                    item.style.transform = `translateX(${offset}px) translateZ(20px) rotateY(5deg) scale(1)`;
                    item.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                }
            });
        });
    }
    
    // Setup 3D effects for image carousel
    setupImageCarousel3DEffects(carousel) {
        carousel.items.forEach((item, index) => {
            item.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            if (index === carousel.currentIndex) {
                item.style.transform = 'translateZ(0px) rotateY(0deg) scale(1)';
                item.style.opacity = '1';
            } else {
                const offset = index < carousel.currentIndex ? -30 : 30;
                item.style.transform = `translateZ(-50px) rotateY(${offset}deg) scale(0.8)`;
                item.style.opacity = '0.3';
            }
        });
    }
    
    // Touch/swipe controls
    setupTouchControls(carousel) {
        let startX = 0;
        let currentX = 0;
        let isDragging = false;
        
        carousel.element.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
            this.pauseAutoplay(carousel);
        });
        
        carousel.element.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
            e.preventDefault();
        });
        
        carousel.element.addEventListener('touchend', () => {
            if (!isDragging) return;
            
            const diff = startX - currentX;
            const threshold = 50;
            
            if (Math.abs(diff) > threshold) {
                if (diff > 0) {
                    this.nextSlide(carousel);
                } else {
                    this.previousSlide(carousel);
                }
            }
            
            isDragging = false;
            
            // Restart autoplay after touch
            setTimeout(() => {
                if (carousel.type === 'logo') {
                    this.startAutoplay(carousel, 3000);
                } else {
                    this.startAutoplay(carousel, 5000);
                }
            }, 2000);
        });
    }
    
    // Navigate to next slide
    nextSlide(carousel) {
        if (carousel.isAnimating) return;
        
        carousel.isAnimating = true;
        
        if (carousel.type === 'logo') {
            this.animateLogoCarousel(carousel, 'next');
        } else {
            carousel.currentIndex = (carousel.currentIndex + 1) % carousel.totalItems;
            this.updateImageCarousel(carousel);
            this.updateIndicators(carousel);
        }
        
        setTimeout(() => {
            carousel.isAnimating = false;
        }, 600);
    }
    
    // Navigate to previous slide
    previousSlide(carousel) {
        if (carousel.isAnimating) return;
        
        carousel.isAnimating = true;
        
        if (carousel.type === 'logo') {
            this.animateLogoCarousel(carousel, 'prev');
        } else {
            carousel.currentIndex = carousel.currentIndex === 0 
                ? carousel.totalItems - 1 
                : carousel.currentIndex - 1;
            this.updateImageCarousel(carousel);
            this.updateIndicators(carousel);
        }
        
        setTimeout(() => {
            carousel.isAnimating = false;
        }, 600);
    }
    
    // Go to specific slide
    goToSlide(carousel, index) {
        if (carousel.isAnimating || index === carousel.currentIndex) return;
        
        carousel.isAnimating = true;
        carousel.currentIndex = index;
        
        this.updateImageCarousel(carousel);
        this.updateIndicators(carousel);
        
        setTimeout(() => {
            carousel.isAnimating = false;
        }, 600);
    }
    
    // Animate logo carousel
    animateLogoCarousel(carousel, direction) {
        const translateX = direction === 'next' 
            ? -carousel.itemWidth 
            : carousel.itemWidth;
        
        // Apply transition to track
        carousel.track.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        // use current computed transform and add our translation
        const currentTransform = getComputedStyle(carousel.track).transform;
        if (currentTransform === 'none') {
            carousel.track.style.transform = `translateX(${translateX}px)`;
        } else {
            carousel.track.style.transform = `${currentTransform} translateX(${translateX}px)`;
        }
        
        // Add 3D rotation effect during transition
        carousel.items.forEach((item) => {
            const rotationY = direction === 'next' ? -15 : 15;
            item.style.transform += ` rotateY(${rotationY}deg)`;
        });
        
        // Reset after animation
        setTimeout(() => {
            // Move first/last item to opposite end
            if (direction === 'next') {
                carousel.track.appendChild(carousel.track.firstElementChild);
            } else {
                carousel.track.insertBefore(carousel.track.lastElementChild, carousel.track.firstElementChild);
            }
            
            // Reset track position
            carousel.track.style.transition = 'none';
            carousel.track.style.transform = 'translateX(0)';

            // 🔄 Refresh items NodeList so index/order matches DOM after move
            carousel.items = carousel.element.querySelectorAll('.logo-item-3d');

            // Reset item transforms based on NEW order
            carousel.items.forEach((item, index) => {
                const offset = index * carousel.itemWidth;
                item.style.transform = `translateX(${offset}px) translateZ(20px) rotateY(5deg) scale(1)`;
            });
        }, 600);
    }
    
    // Update image carousel
    updateImageCarousel(carousel) {
        carousel.items.forEach((item, index) => {
            if (index === carousel.currentIndex) {
                item.style.transform = 'translateZ(0px) rotateY(0deg) scale(1)';
                item.style.opacity = '1';
                item.style.zIndex = '10';
            } else {
                const offset = index < carousel.currentIndex ? -30 : 30;
                item.style.transform = `translateZ(-50px) rotateY(${offset}deg) scale(0.8)`;
                item.style.opacity = '0.3';
                item.style.zIndex = '1';
            }
        });
    }
    
    // Update carousel indicators
    updateIndicators(carousel) {
        if (!carousel.indicators) return;
        
        carousel.indicators.forEach((indicator, index) => {
            if (index === carousel.currentIndex) {
                indicator.classList.add('active');
                indicator.style.transform = 'translateZ(30px) scale(1.2)';
            } else {
                indicator.classList.remove('active');
                indicator.style.transform = 'translateZ(20px) scale(1)';
            }
        });
    }
    
    // Autoplay functionality
    startAutoplay(carousel, interval) {
        this.pauseAutoplay(carousel);
        
        carousel.autoplayInterval = setInterval(() => {
            this.nextSlide(carousel);
        }, interval);
    }
    
    pauseAutoplay(carousel) {
        if (carousel.autoplayInterval) {
            clearInterval(carousel.autoplayInterval);
            carousel.autoplayInterval = null;
        }
    }
    
    // Get number of visible items based on screen size
    getVisibleItems() {
        const width = window.innerWidth;
        if (width >= 1200) return 4;
        if (width >= 768) return 3;
        if (width >= 480) return 2;
        return 1;
    }
    
    // Responsive handling
    setupResponsiveHandling() {
        let resizeTimer;
        
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                this.handleResize();
            }, 250);
        });
    }
    
    handleResize() {
        this.carousels.forEach(carousel => {
            if (carousel.type === 'logo') {
                carousel.visibleItems = this.getVisibleItems();
                
                // Recalculate item positions
                // (refresh list in case DOM changed)
                carousel.items = carousel.element.querySelectorAll('.logo-item-3d');
                carousel.items.forEach((item, index) => {
                    const offset = index * carousel.itemWidth;
                    item.style.transform = `translateX(${offset}px) translateZ(20px) rotateY(5deg) scale(1)`;
                });
            }
        });
    }
    
    // Performance optimization
    optimizePerformance() {
        // Reduce animation quality on low-end devices
        if (this.isLowEndDevice()) {
            document.body.classList.add('reduced-carousel-animations');
        }
        
        // Pause carousels when page is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.carousels.forEach(carousel => {
                    this.pauseAutoplay(carousel);
                });
            } else {
                this.carousels.forEach(carousel => {
                    const interval = carousel.type === 'logo' ? 3000 : 5000;
                    this.startAutoplay(carousel, interval);
                });
            }
        });
    }
    
    isLowEndDevice() {
        return (
            (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) ||
            (navigator.deviceMemory && navigator.deviceMemory < 4) ||
            /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
        );
    }
    
    // Public methods for external control
    pause(carouselElement) {
        const carousel = this.carousels.find(c => c.element === carouselElement);
        if (carousel) {
            this.pauseAutoplay(carousel);
        }
    }
    
    resume(carouselElement) {
        const carousel = this.carousels.find(c => c.element === carouselElement);
        if (carousel) {
            const interval = carousel.type === 'logo' ? 3000 : 5000;
            this.startAutoplay(carousel, interval);
        }
    }
    
    destroy(carouselElement) {
        const carouselIndex = this.carousels.findIndex(c => c.element === carouselElement);
        if (carouselIndex !== -1) {
            const carousel = this.carousels[carouselIndex];
            this.pauseAutoplay(carousel);
            this.carousels.splice(carouselIndex, 1);
        }
    }
    
    // Utility method to create new carousel dynamically
    createCarousel(element, options = {}) {
        const defaultOptions = {
            type: 'image',
            autoplay: true,
            interval: 5000,
            loop: true,
            controls: true,
            indicators: true
        };
        
        const config = { ...defaultOptions, ...options };
        
        // Add necessary HTML structure if not present
        this.addCarouselStructure(element, config);
        
        // Initialize the new carousel
        if (config.type === 'logo') {
            this.initLogoCarousel();
        } else {
            this.initImageCarousels();
        }
    }
    
    addCarouselStructure(element, config) {
        if (!element.querySelector('.carousel-track-3d')) {
            const track = document.createElement('div');
            track.className = 'carousel-track-3d';
            
            // Move existing items to track
            while (element.firstChild) {
                track.appendChild(element.firstChild);
            }
            
            element.appendChild(track);
        }
        
        // Add controls if requested
        if (config.controls && !element.querySelector('.carousel-prev-3d')) {
            const prevBtn = document.createElement('button');
            prevBtn.className = 'carousel-prev-3d';
            prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
            
            const nextBtn = document.createElement('button');
            nextBtn.className = 'carousel-next-3d';
            nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
            
            element.appendChild(prevBtn);
            element.appendChild(nextBtn);
        }
        
        // Add indicators if requested
        if (config.indicators && config.type === 'image') {
            const items = element.querySelectorAll('.carousel-item-3d');
            if (items.length > 1) {
                const indicatorsContainer = document.createElement('div');
                indicatorsContainer.className = 'carousel-indicators-3d';
                
                items.forEach((_, index) => {
                    const indicator = document.createElement('span');
                    indicator.className = 'carousel-indicator';
                    indicator.dataset.slide = index;
                    indicatorsContainer.appendChild(indicator);
                });
                
                element.appendChild(indicatorsContainer);
            }
        }
    }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const carousel3D = new Carousel3D();
    carousel3D.optimizePerformance();
    
    // Make carousel instance globally available
    window.Carousel3D = carousel3D;
});

// Add CSS styles for performance optimization
const carouselStyles = `
    .reduced-carousel-animations * {
        animation-duration: 0.1s !important;
        transition-duration: 0.1s !important;
    }
    
    .carousel-track-3d {
        transform-style: preserve-3d;
        position: relative;
    }
    
    .carousel-item-3d {
        transform-style: preserve-3d;
        backface-visibility: hidden;
    }
    
    .carousel-indicators-3d {
        position: absolute;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 10px;
        z-index: 20;
    }
    
    .carousel-indicator {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        cursor: pointer;
        transition: all 0.3s ease;
        transform: translateZ(20px);
    }
    
    .carousel-indicator.active {
        background: white;
        transform: translateZ(30px) scale(1.2);
        box-shadow: 0 5px 15px rgba(255, 255, 255, 0.3);
    }
    
    @media (max-width: 768px) {
        .logo-track-3d {
            animation-duration: 15s !important;
        }
        
        .logo-item-3d {
            margin: 0 10px;
        }
        
        .carousel-prev-3d,
        .carousel-next-3d {
            width: 35px;
            height: 35px;
            font-size: 14px;
        }
    }
    
    @media (max-width: 480px) {
        .logo-track-3d {
            animation-duration: 12s !important;
        }
        
        .carousel-indicators-3d {
            bottom: 10px;
        }
        
        .carousel-indicator {
            width: 8px;
            height: 8px;
        }
    }
`;

// Inject carousel styles
const carouselStyleElement = document.createElement('style');
carouselStyleElement.textContent = carouselStyles;
document.head.appendChild(carouselStyleElement);
