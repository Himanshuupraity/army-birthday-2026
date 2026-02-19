// Confetti Animation
function createConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confetti = [];
    const confettiCount = 150;
    const colors = ['#ffd700', '#ff0000', '#0000ff', '#ffffff', '#ff1493', '#00ff00', '#ffa500'];
    
    // Create confetti particles
    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 2,
            d: Math.random() * confettiCount,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 10,
            tiltAngleIncrement: Math.random() * 0.07 + 0.05,
            tiltAngle: Math.random() * Math.PI
        });
    }
    
    function drawConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confetti.forEach((particle, index) => {
            ctx.beginPath();
            ctx.lineWidth = particle.r;
            ctx.strokeStyle = particle.color;
            ctx.moveTo(particle.x + particle.tilt + particle.r, particle.y);
            ctx.lineTo(particle.x + particle.tilt, particle.y + particle.tilt + particle.r);
            ctx.stroke();
            
            particle.tiltAngle += particle.tiltAngleIncrement;
            particle.y += (Math.cos(particle.d) + 3 + particle.r / 2) / 2;
            particle.tilt = Math.sin(particle.tiltAngle) * 15;
            
            if (particle.y > canvas.height) {
                particle.x = Math.random() * canvas.width;
                particle.y = -20;
                particle.tilt = Math.random() * 10 - 10;
            }
        });
        
        requestAnimationFrame(drawConfetti);
    }
    
    drawConfetti();
    
    // Stop confetti after 5 seconds
    setTimeout(() => {
        const fadeOut = setInterval(() => {
            confetti.forEach(particle => {
                particle.r *= 0.98;
            });
            if (confetti[0].r < 0.1) {
                clearInterval(fadeOut);
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }, 50);
    }, 5000);
}

// Intersection Observer for Scroll Animations
function initScrollAnimations() {
    // Better mobile support - adjust threshold based on screen size
    const isMobile = window.innerWidth <= 768;
    const observerOptions = {
        threshold: isMobile ? 0.05 : 0.1, // Lower threshold for mobile
        rootMargin: isMobile ? '0px 0px -20px 0px' : '0px 0px -50px 0px' // Less margin needed on mobile
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add a small delay for smoother animation on mobile
                const delay = isMobile ? 50 : 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll(
        '.fade-in, .fade-in-up, .slide-in-left, .slide-in-right, .zoom-in, .hero-image-container'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Re-initialize on resize for responsive threshold adjustment
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Re-observe elements if needed (for dynamic threshold changes)
            animatedElements.forEach(el => {
                if (!el.classList.contains('visible')) {
                    observer.observe(el);
                }
            });
        }, 250);
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link, .scroll-arrow');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(30, 60, 114, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.4)';
        } else {
            navbar.style.background = 'rgba(30, 60, 114, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        }
        
        lastScroll = currentScroll;
    });
}

// Parallax Effect for Hero Section
function initParallax() {
    const hero = document.querySelector('.hero');
    const heroBackground = document.querySelector('.hero-background');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;
        
        if (scrolled < heroHeight) {
            const parallaxSpeed = scrolled * 0.5;
            heroBackground.style.transform = `translateY(${parallaxSpeed}px)`;
        }
    });
}

// Add staggered animation delays to cards
function addStaggeredDelays() {
    const retirementCards = document.querySelectorAll('.retirement-card');
    const birthdayCards = document.querySelectorAll('.birthday-card');
    
    retirementCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.2}s`;
    });
    
    birthdayCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.2}s`;
    });
}

// Handle Window Resize
function handleResize() {
    const canvas = document.getElementById('confetti-canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createConfetti();
    initScrollAnimations();
    initSmoothScrolling();
    initNavbarScroll();
    initParallax();
    addStaggeredDelays();
    
    window.addEventListener('resize', handleResize);
    
    // Trigger initial animations for elements in viewport
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        // Immediate animation on load for hero content
        setTimeout(() => {
            heroContent.classList.add('visible');
        }, 100);
    }
    
    // Mobile fallback: Ensure animations trigger on scroll/touch
    let ticking = false;
    function checkAnimations() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                // Force check for elements in viewport on mobile
                const animatedElements = document.querySelectorAll(
                    '.fade-in:not(.visible), .fade-in-up:not(.visible), .slide-in-left:not(.visible), .slide-in-right:not(.visible), .zoom-in:not(.visible), .hero-image-container:not(.visible)'
                );
                
                animatedElements.forEach(el => {
                    const rect = el.getBoundingClientRect();
                    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
                    const isVisible = rect.top < windowHeight * 0.9 && rect.bottom > 0;
                    if (isVisible) {
                        el.classList.add('visible');
                    }
                });
                
                ticking = false;
            });
            ticking = true;
        }
    }
    
    // Add scroll listener for mobile fallback (works even if Intersection Observer fails)
    window.addEventListener('scroll', checkAnimations, { passive: true });
    // Also check on load and after a short delay
    setTimeout(checkAnimations, 300);
    setTimeout(checkAnimations, 1000);
    
    // Touch event support for mobile
    if ('ontouchstart' in window) {
        document.addEventListener('touchmove', checkAnimations, { passive: true });
    }
});

// Add mouse move effect for hero section
document.addEventListener('mousemove', (e) => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const rect = hero.getBoundingClientRect();
    const isInHero = e.clientY < rect.bottom && e.clientY > rect.top;
    
    if (isInHero) {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.backgroundPosition = `${x}% ${y}%`;
        }
    }
});

// Add click effect for cards
document.querySelectorAll('.retirement-card, .birthday-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});
