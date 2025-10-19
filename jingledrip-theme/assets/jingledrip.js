/* Jingle Drip Main JavaScript */

(function() {
  'use strict';

  // Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
      
      const menuIcon = this.querySelector('.menu-icon');
      const closeIcon = this.querySelector('.close-icon');
      
      if (menuIcon && closeIcon) {
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
      }
    });
  }

  // Sticky Navigation
  const nav = document.getElementById('main-nav');
  if (nav) {
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
      
      lastScroll = currentScroll;
    });
  }

  // Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Close mobile menu if open
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }
      }
    });
  });

  // Initialize Animations on Scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-slide-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe product cards and sections
  document.querySelectorAll('.product-card, .glass-gold').forEach(el => {
    observer.observe(el);
  });

  // Add to Cart Animation
  document.querySelectorAll('.product-form').forEach(form => {
    form.addEventListener('submit', function(e) {
      const button = this.querySelector('button[type=\"submit\"]');
      if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<span class=\"animate-spin inline-block\">🔔</span> Adding...';
        button.disabled = true;
        
        // Re-enable after 2 seconds (Shopify handles the actual cart add)
        setTimeout(() => {
          button.innerHTML = ' Added!';
          setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
          }, 1000);
        }, 1000);
      }
    });
  });

  // Image Lazy Loading Enhancement
  if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading=\"lazy\"]');
    images.forEach(img => {
      img.addEventListener('load', function() {
        this.classList.add('loaded');
      });
    });
  }

  // Console Easter Egg
  console.log('%c Jingle Drip ', 'font-size: 24px; color: #fbbf24; font-weight: bold;');
  console.log('%cHoliday Collection 2025', 'font-size: 14px; color: #60a5fa;');
  console.log('%cLooking for a developer role? Email us!', 'font-size: 12px; color: #10b981;');

})();
