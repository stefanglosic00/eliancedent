/* ========================================
   ELIANCE DENT - Main JavaScript
   Core functionality
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all components
  initHeader();
  initMobileMenu();
  initContactForm();
});

/* ----------------------------------------
   Header Scroll Behavior
   ---------------------------------------- */
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  const scrollThreshold = 50;
  let lastScrollY = 0;

  function handleScroll() {
    const currentScrollY = window.scrollY;

    // Add/remove scrolled class based on scroll position
    if (currentScrollY > scrollThreshold) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }

    lastScrollY = currentScrollY;
  }

  // Throttle scroll event for performance
  let ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Initial check
  handleScroll();
}

/* ----------------------------------------
   Mobile Menu
   ---------------------------------------- */
function initMobileMenu() {
  const menuToggle = document.querySelector('.header__menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.mobile-menu-overlay');
  const menuLinks = document.querySelectorAll('.mobile-menu__nav-link');

  if (!menuToggle || !mobileMenu) return;

  function openMenu() {
    menuToggle.classList.add('header__menu-toggle--active');
    mobileMenu.classList.add('mobile-menu--open');
    if (overlay) overlay.classList.add('mobile-menu-overlay--visible');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menuToggle.classList.remove('header__menu-toggle--active');
    mobileMenu.classList.remove('mobile-menu--open');
    if (overlay) overlay.classList.remove('mobile-menu-overlay--visible');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (mobileMenu.classList.contains('mobile-menu--open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Event listeners
  menuToggle.addEventListener('click', toggleMenu);

  if (overlay) {
    overlay.addEventListener('click', closeMenu);
  }

  // Close menu when clicking a link
  menuLinks.forEach(function(link) {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('mobile-menu--open')) {
      closeMenu();
    }
  });

  // Close menu on window resize (if switching to desktop)
  window.addEventListener('resize', function() {
    if (window.innerWidth >= 768 && mobileMenu.classList.contains('mobile-menu--open')) {
      closeMenu();
    }
  });
}

/* ----------------------------------------
   Contact Form
   ---------------------------------------- */
function initContactForm() {
  const form = document.querySelector('.contact__form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(form);
    const data = {};
    formData.forEach(function(value, key) {
      data[key] = value;
    });

    // Basic validation
    const errors = validateForm(data);
    
    if (errors.length > 0) {
      showFormMessage(form, errors.join('<br>'), 'error');
      return;
    }

    // Simulate form submission (replace with actual submission logic)
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Se trimite...';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(function() {
      showFormMessage(form, 'Mesajul a fost trimis cu succes! Vom lua legatura cu dumneavoastra in curand.', 'success');
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });
}

function validateForm(data) {
  const errors = [];

  // Name validation
  if (!data.name || data.name.trim().length < 2) {
    errors.push('Va rugam introduceti un nume valid.');
  }

  // Phone validation
  const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
  if (!data.phone || !phoneRegex.test(data.phone)) {
    errors.push('Va rugam introduceti un numar de telefon valid.');
  }

  return errors;
}

function showFormMessage(form, message, type) {
  // Remove existing message
  const existingMessage = form.querySelector('.form-message');
  if (existingMessage) {
    existingMessage.remove();
  }

  // Create message element
  const messageEl = document.createElement('div');
  messageEl.className = 'form-message form-message--' + type;
  messageEl.innerHTML = message;

  // Style the message
  messageEl.style.cssText = [
    'margin-top: 1rem',
    'padding: 0.75rem 1rem',
    'border-radius: 0.5rem',
    'font-size: 0.875rem',
    type === 'error' 
      ? 'background-color: #FEE2E2; color: #991B1B; border: 1px solid #FECACA'
      : 'background-color: #D1FAE5; color: #065F46; border: 1px solid #A7F3D0'
  ].join(';');

  // Insert after submit button
  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.parentNode.insertBefore(messageEl, submitBtn.nextSibling);

  // Auto-remove success message after 5 seconds
  if (type === 'success') {
    setTimeout(function() {
      messageEl.remove();
    }, 5000);
  }
}

/* ----------------------------------------
   Smooth Scroll for Anchor Links
   ---------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      
      const header = document.querySelector('.header');
      const promoBar = document.querySelector('.promo-bar');
      const headerHeight = header ? header.offsetHeight : 0;
      const promoHeight = promoBar ? promoBar.offsetHeight : 0;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight - promoHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});