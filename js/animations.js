/* ========================================
   ELIANCE DENT - Animations
   Scroll-triggered animations
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
  initScrollAnimations();
  initReviewsCarousel();
  initPromoBarAnimation();
});

/* ----------------------------------------
   Scroll Animations (Fade In)
   ---------------------------------------- */
function initScrollAnimations() {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    // Show all elements immediately if reduced motion is preferred
    document.querySelectorAll('.fade-in').forEach(function(el) {
      el.classList.add('fade-in--visible');
    });
    return;
  }

  // Elements to animate
  const animatedElements = document.querySelectorAll('.fade-in');

  if (animatedElements.length === 0) return;

  // Intersection Observer options
  const observerOptions = {
    root: null, // viewport
    rootMargin: '0px 0px -50px 0px', // Trigger slightly before element enters viewport
    threshold: 0.1 // 10% of element visible
  };

  // Create observer
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in--visible');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all animated elements
  animatedElements.forEach(function(el) {
    observer.observe(el);
  });
}

/* ----------------------------------------
   Reviews Carousel
   ---------------------------------------- */
function initReviewsCarousel() {
  const carousel = document.querySelector('.reviews-carousel');
  if (!carousel) return;

  const track = carousel.querySelector('.reviews-carousel__track');
  const slides = carousel.querySelectorAll('.reviews-carousel__slide');
  const prevBtn = carousel.querySelector('.reviews-carousel__btn--prev');
  const nextBtn = carousel.querySelector('.reviews-carousel__btn--next');
  const dotsContainer = carousel.querySelector('.reviews-carousel__dots');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let slidesPerView = getSlidesPerView();
  let maxIndex = Math.max(0, slides.length - slidesPerView);
  let autoplayInterval = null;

  // Create dots
  if (dotsContainer) {
    createDots();
  }

  // Update carousel position
  function updateCarousel() {
    const slideWidth = slides[0].offsetWidth;
    const translateX = -currentIndex * slideWidth;
    track.style.transform = 'translateX(' + translateX + 'px)';
    updateDots();
  }

  // Get slides per view based on viewport
  function getSlidesPerView() {
    if (window.innerWidth >= 1280) return 3;
    if (window.innerWidth >= 1024) return 2;
    return 1;
  }

  // Create dots
  function createDots() {
    dotsContainer.innerHTML = '';
    const dotsCount = maxIndex + 1;
    
    for (let i = 0; i < dotsCount; i++) {
      const dot = document.createElement('button');
      dot.className = 'reviews-carousel__dot' + (i === 0 ? ' reviews-carousel__dot--active' : '');
      dot.setAttribute('aria-label', 'Slide ' + (i + 1));
      dot.addEventListener('click', function() {
        goToSlide(i);
      });
      dotsContainer.appendChild(dot);
    }
  }

  // Update dots
  function updateDots() {
    if (!dotsContainer) return;
    
    const dots = dotsContainer.querySelectorAll('.reviews-carousel__dot');
    dots.forEach(function(dot, index) {
      if (index === currentIndex) {
        dot.classList.add('reviews-carousel__dot--active');
      } else {
        dot.classList.remove('reviews-carousel__dot--active');
      }
    });
  }

  // Navigation functions
  function goToSlide(index) {
    currentIndex = Math.max(0, Math.min(index, maxIndex));
    updateCarousel();
    resetAutoplay();
  }

  function nextSlide() {
    if (currentIndex >= maxIndex) {
      currentIndex = 0;
    } else {
      currentIndex++;
    }
    updateCarousel();
  }

  function prevSlide() {
    if (currentIndex <= 0) {
      currentIndex = maxIndex;
    } else {
      currentIndex--;
    }
    updateCarousel();
  }

  // Event listeners
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      prevSlide();
      resetAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      nextSlide();
      resetAutoplay();
    });
  }

  // Touch/Swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      resetAutoplay();
    }
  }

  // Autoplay
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Pause on hover
  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);

  // Handle resize
  let resizeTimeout;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
      const newSlidesPerView = getSlidesPerView();
      if (newSlidesPerView !== slidesPerView) {
        slidesPerView = newSlidesPerView;
        maxIndex = Math.max(0, slides.length - slidesPerView);
        currentIndex = Math.min(currentIndex, maxIndex);
        createDots();
        updateCarousel();
      }
    }, 250);
  });

  // Initialize
  updateCarousel();
  startAutoplay();

  // Keyboard navigation
  carousel.setAttribute('tabindex', '0');
  carousel.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
      prevSlide();
      resetAutoplay();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      resetAutoplay();
    }
  });
}

/* ----------------------------------------
   Parallax Effect (Optional)
   ---------------------------------------- */
function initParallax() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const parallaxElements = document.querySelectorAll('[data-parallax]');
  if (parallaxElements.length === 0) return;

  window.addEventListener('scroll', function() {
    const scrollY = window.scrollY;
    
    parallaxElements.forEach(function(el) {
      const speed = parseFloat(el.dataset.parallax) || 0.5;
      const offset = scrollY * speed;
      el.style.transform = 'translateY(' + offset + 'px)';
    });
  }, { passive: true });
}

/* ----------------------------------------
   Counter Animation (Optional)
   ---------------------------------------- */
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length === 0) return;

  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.counter, 10);
        const duration = parseInt(counter.dataset.duration, 10) || 2000;
        
        animateCounter(counter, 0, target, duration);
        observer.unobserve(counter);
      }
    });
  }, observerOptions);

  counters.forEach(function(counter) {
    observer.observe(counter);
  });
}

function animateCounter(element, start, end, duration) {
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function (ease-out)
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (end - start) * easeOut);
    
    element.textContent = current;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = end;
    }
  }
  
  requestAnimationFrame(update);
}

/* ----------------------------------------
   Promo Bar Animation
   ---------------------------------------- */
function initPromoBarAnimation() {
  const promoBar = document.querySelector('.promo-bar');
  if (!promoBar) return;

  // Add fade-in class for animation
  promoBar.classList.add('fade-in');
  
  // Immediate animation for top elements (like promo bar)
  setTimeout(function() {
    promoBar.classList.add('fade-in--visible');
  }, 100);
}