// GigPulse Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Live Ticker Animation
    initLiveTicker();
    
    // Gallery Carousel
    initGalleryCarousel();
    
    // Smooth Scrolling for Navigation Links
    initSmoothScrolling();
    
    // Tab Switching Animation
    initTabAnimations();
    
    // Add scroll effects
    initScrollEffects();
});

// Live Ticker with Dynamic Content
function initLiveTicker() {
    const tickerText = document.getElementById('tickerText');
    const gigs = [
        'The Jazz Trio @ Cafe Noir - May 12',
        'Electric Dreams @ The Blue Note - May 15',
        'Sarah Chen @ Grand Theater - May 18',
        'Rock Revolution @ Underground Club - May 20',
        'Soul Sisters @ Jazz Lounge - May 22',
        'Acoustic Vibes @ Coffee House - May 25',
        'Metal Mayhem @ Rock Arena - May 28',
        'Classical Quartet @ Symphony Hall - May 30'
    ];
    
    let currentIndex = 0;
    
    // Update ticker content every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % gigs.length;
        tickerText.style.opacity = '0';
        
        setTimeout(() => {
            tickerText.textContent = gigs[currentIndex];
            tickerText.style.opacity = '1';
        }, 300);
    }, 5000);
    
    // Add hover pause effect
    const ticker = document.querySelector('.top-ticker');
    ticker.addEventListener('mouseenter', () => {
        ticker.style.animationPlayState = 'paused';
    });
    
    ticker.addEventListener('mouseleave', () => {
        ticker.style.animationPlayState = 'running';
    });
}

// Gallery Carousel Functionality
function initGalleryCarousel() {
    const track = document.getElementById('galleryTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const items = document.querySelectorAll('.gallery-item');
    
    if (!track || !prevBtn || !nextBtn) return;
    
    let currentIndex = 0;
    const itemWidth = 320; // 300px + 20px gap
    const visibleItems = Math.floor(track.parentElement.offsetWidth / itemWidth);
    const maxIndex = Math.max(0, items.length - visibleItems);
    
    function updateCarousel() {
        const translateX = -currentIndex * itemWidth;
        track.style.transform = `translateX(${translateX}px)`;
        
        // Update button states
        prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
    }
    
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    });
    
    // Auto-scroll carousel
    setInterval(() => {
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateCarousel();
    }, 4000);
    
    // Initialize
    updateCarousel();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        const newVisibleItems = Math.floor(track.parentElement.offsetWidth / itemWidth);
        const newMaxIndex = Math.max(0, items.length - newVisibleItems);
        if (currentIndex > newMaxIndex) {
            currentIndex = newMaxIndex;
        }
        updateCarousel();
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Tab Switching Animations
function initTabAnimations() {
    const tabButtons = document.querySelectorAll('[data-bs-toggle="tab"]');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Scroll Effects and Animations
function initScrollEffects() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.step-card, .profile-card, .testimonial-card, .pricing-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-link {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Add interactive hover effects for buttons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add keyboard navigation for accessibility
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Add focus styles for keyboard navigation
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .keyboard-navigation *:focus {
        outline: 2px solid #FF00FF !important;
        outline-offset: 2px !important;
    }
`;
document.head.appendChild(focusStyle);
