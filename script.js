/**
 * =============================================
 * DOKUMENTASI KEGIATAN - JavaScript
 * Kunjungan Akademik ITS Surabaya & Kota Batu
 * =============================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // =============================================
    // 1. LOADING SCREEN
    // =============================================
    const loadingScreen = document.getElementById('loading-screen');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 1200);
    });

    // =============================================
    // 2. NAVBAR - Sticky & Hamburger
    // =============================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        const expanded = navToggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
        navToggle.setAttribute('aria-expanded', expanded);
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // =============================================
    // 3. DARK MODE
    // =============================================
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    // =============================================
    // 4. SMOOTH SCROLL (all anchors)
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =============================================
    // 5. BACK TO TOP
    // =============================================
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // =============================================
    // 6. REVEAL ANIMATION (Intersection Observer)
    // =============================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // =============================================
    // 7. COUNTER ANIMATION
    // =============================================
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 60;
        const stepTime = 2000 / 60;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, stepTime);
    }

    // =============================================
    // 8. GALLERY FILTER
    // =============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.classList.remove('hidden');
                    // Re-trigger reveal animation
                    item.classList.remove('visible');
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, 50);
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // =============================================
    // 9. GALLERY LIGHTBOX
    // =============================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption-text');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');

    let currentIndex = 0;
    const galleryImages = [];

    // Collect all visible gallery images
    function getVisibleGalleryItems() {
        const visibleItems = document.querySelectorAll('.gallery-item:not(.hidden)');
        galleryImages.length = 0;
        visibleItems.forEach((item, index) => {
            const img = item.querySelector('img');
            galleryImages.push({
                src: img.src,
                alt: img.alt || 'Foto dokumentasi',
                element: item
            });
            item.dataset.lightboxIndex = index;
        });
    }

    // Initial collect
    getVisibleGalleryItems();

    // Re-collect when filter changes
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setTimeout(getVisibleGalleryItems, 100);
        });
    });

    // Click to open lightbox
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const foundIndex = galleryImages.findIndex(g => g.src === img.src);
            if (foundIndex !== -1) {
                currentIndex = foundIndex;
            } else {
                const allItems = document.querySelectorAll('.gallery-item:not(.hidden) img');
                for (let i = 0; i < allItems.length; i++) {
                    if (allItems[i].src === img.src) {
                        currentIndex = i;
                        break;
                    }
                }
            }
            openLightbox(currentIndex);
        });
    });

    function openLightbox(index) {
        if (galleryImages.length === 0) return;
        const data = galleryImages[index] || galleryImages[0];
        lightboxImg.src = data.src;
        lightboxImg.alt = data.alt;
        lightboxCaption.textContent = data.alt;
        lightboxCounter.textContent = `${index + 1} / ${galleryImages.length}`;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function prevImage() {
        if (galleryImages.length === 0) return;
        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        openLightbox(currentIndex);
    }

    function nextImage() {
        if (galleryImages.length === 0) return;
        currentIndex = (currentIndex + 1) % galleryImages.length;
        openLightbox(currentIndex);
    }

    // Lightbox event listeners
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', prevImage);
    lightboxNext.addEventListener('click', nextImage);

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
    });

    // Close on click outside image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // =============================================
    // 10. HERO SCROLL INDICATOR
    // =============================================
    const heroScroll = document.querySelector('.hero-scroll');
    if (heroScroll) {
        heroScroll.addEventListener('click', () => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // =============================================
    // 11. PARALLAX EFFECT on Hero
    // =============================================
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        if (scrollY < window.innerHeight) {
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
            }
        }
    });

    // =============================================
    // 12. COUNTER - Re-trigger on filter change
    // =============================================
    const statsSection = document.getElementById('stats');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(el => {
                    const target = parseInt(el.getAttribute('data-target'));
                    const currentText = el.textContent;
                    if (currentText === '0' || currentText === '') {
                        animateCounter(el, target);
                    }
                });
            }
        });
    }, { threshold: 0.3 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    // =============================================
    // 13. HERO SLIDESHOW - 1 FOTO PER PINDAH
    // =============================================
    const dots = document.querySelectorAll('.dot');
    const slideTrack = document.querySelector('.slide-track');
    let slideInterval;
    let currentSlide = 0;
    let isTransitioning = false;

    // Function to go to specific slide
    function goToSlide(index) {
        if (isTransitioning) return;
        isTransitioning = true;
        
        currentSlide = index;
        const translateValue = -(index * 25);
        
        // Use CSS transition for smooth movement
        slideTrack.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        slideTrack.style.transform = `translateX(${translateValue}%)`;
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // Reset transition after animation completes
        setTimeout(() => {
            slideTrack.style.transition = '';
            isTransitioning = false;
        }, 700);
    }

    // Go to next slide
    function nextSlide() {
        const nextIndex = (currentSlide + 1) % 4;
        goToSlide(nextIndex);
    }

    // Go to previous slide
    function prevSlide() {
        const prevIndex = (currentSlide - 1 + 4) % 4;
        goToSlide(prevIndex);
    }

    // Reset animation
    function resetSlideShow() {
        // Disable CSS animation
        slideTrack.style.animation = 'none';
        // Force reflow
        void slideTrack.offsetHeight;
        // Re-enable animation
        slideTrack.style.animation = 'slideShow 16s ease-in-out infinite';
    }

    // Dot click handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            // Pause animation
            slideTrack.style.animationPlayState = 'paused';
            goToSlide(index);
            // Reset auto-play timer
            clearInterval(slideInterval);
            // Resume animation after 3 seconds
            setTimeout(() => {
                slideTrack.style.animationPlayState = 'running';
                startAutoPlay();
            }, 3000);
        });
    });

    // Auto play
    function startAutoPlay() {
        clearInterval(slideInterval);
        slideInterval = setInterval(() => {
            // Update dots based on current position
            const currentTransform = slideTrack.style.transform;
            if (currentTransform) {
                const match = currentTransform.match(/translateX\(-?(\d+)/);
                if (match) {
                    const percent = parseInt(match[1]);
                    const currentIndex = Math.round(percent / 25) % 4;
                    dots.forEach((dot, i) => {
                        dot.classList.toggle('active', i === currentIndex);
                    });
                }
            }
        }, 4000); // Check every 4 seconds (matches animation timing)
    }

    // Start auto-play after initial load
    setTimeout(() => {
        startAutoPlay();
        // Ensure first dot is active
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === 0);
        });
    }, 500);

    // Pause on hover
    const slideshowContainer = document.querySelector('.hero-slideshow');
    if (slideshowContainer) {
        slideshowContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
            slideTrack.style.animationPlayState = 'paused';
        });
        slideshowContainer.addEventListener('mouseleave', () => {
            slideTrack.style.animationPlayState = 'running';
            startAutoPlay();
        });
    }

    // Touch/Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    let isSwiping = false;
    
    if (slideshowContainer) {
        slideshowContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            isSwiping = true;
        }, { passive: true });
        
        slideshowContainer.addEventListener('touchmove', (e) => {
            // Prevent default to avoid page scroll while swiping
            if (isSwiping) {
                e.preventDefault();
            }
        }, { passive: false });
        
        slideshowContainer.addEventListener('touchend', (e) => {
            if (!isSwiping) return;
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            isSwiping = false;
        }, { passive: true });
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            // Pause animation
            slideTrack.style.animationPlayState = 'paused';
            
            if (diff > 0) {
                // Swipe left - next slide
                nextSlide();
            } else {
                // Swipe right - previous slide
                prevSlide();
            }
            
            // Reset auto-play timer
            clearInterval(slideInterval);
            setTimeout(() => {
                slideTrack.style.animationPlayState = 'running';
                startAutoPlay();
            }, 3000);
        }
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Only work if not in input/textarea
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        if (e.key === 'ArrowLeft') {
            slideTrack.style.animationPlayState = 'paused';
            prevSlide();
            clearInterval(slideInterval);
            setTimeout(() => {
                slideTrack.style.animationPlayState = 'running';
                startAutoPlay();
            }, 3000);
        } else if (e.key === 'ArrowRight') {
            slideTrack.style.animationPlayState = 'paused';
            nextSlide();
            clearInterval(slideInterval);
            setTimeout(() => {
                slideTrack.style.animationPlayState = 'running';
                startAutoPlay();
            }, 3000);
        }
    });

    // Sync dots with animation
    function syncDotsWithAnimation() {
        const currentTransform = slideTrack.style.transform;
        if (currentTransform) {
            const match = currentTransform.match(/translateX\(-?(\d+)/);
            if (match) {
                const percent = parseInt(match[1]);
                const currentIndex = Math.round(percent / 25) % 4;
                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === currentIndex);
                });
            }
        }
    }

    // Update dots on transition end
    slideTrack.addEventListener('transitionend', () => {
        syncDotsWithAnimation();
    });

    console.log('🎠 Hero Slideshow: 1 foto berpindah per animasi');
    console.log('📱 Support swipe & keyboard navigation');
    
    // =============================================
    // 14. CONSOLE LOG
    // =============================================
    console.log('============================================');
    console.log('📸 DOKUMENTASI KUNJUNGAN AKADEMIK');
    console.log('🏛️ ITS Surabaya & Kota Batu');
    console.log('👥 101 Peserta | 4 Hari Perjalanan');
    console.log('============================================');
    console.log('✨ Website dibangun dengan HTML, CSS, JavaScript murni');
    console.log('📱 Responsif & Siap Publikasi');
    console.log('🎠 Hero Slideshow dengan 4 foto berganti ke kiri');
    console.log('============================================');
});