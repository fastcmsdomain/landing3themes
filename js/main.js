/**
 * Design System - Main JavaScript
 * Theme switching, accordion, mobile menu, and smooth scroll functionality
 */

(function() {
  'use strict';

  // Theme Switcher
  function initThemeSwitcher() {
    const buttons = document.querySelectorAll('.theme-switcher__btn');
    
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        document.documentElement.setAttribute('data-theme', theme);
        
        // Update active state
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Persist theme preference
        localStorage.setItem('preferred-theme', theme);
      });
    });

    // Load saved theme preference
    const savedTheme = localStorage.getItem('preferred-theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
      buttons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === savedTheme);
      });
    }
  }

  // Accordion
  function initAccordion() {
    const triggers = document.querySelectorAll('.accordion__trigger');
    
    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.parentElement;
        const wasActive = item.classList.contains('active');
        
        // Close all items
        document.querySelectorAll('.accordion__item').forEach(i => {
          i.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!wasActive) {
          item.classList.add('active');
        }
      });
    });
  }

  // Mobile Menu Toggle
  function initMobileMenu() {
    const menuToggle = document.querySelector('.header__menu-toggle');
    const nav = document.querySelector('.header__nav');
    
    if (menuToggle && nav) {
      menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', nav.classList.contains('active'));
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !nav.contains(e.target)) {
          nav.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  // Header Scroll Effect
  function initHeaderScroll() {
    const header = document.querySelector('.header');
    
    if (header) {
      const handleScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
      };
      
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll(); // Initial check
    }
  }

  // Smooth Scroll for Anchor Links
  function initSmoothScroll() {
    const nav = document.querySelector('.header__nav');
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') return;
        
        const target = document.querySelector(href);
        
        if (target) {
          e.preventDefault();
          
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Close mobile menu if open
          if (nav) {
            nav.classList.remove('active');
          }
          
          // Update URL without jumping
          history.pushState(null, null, href);
        }
      });
    });
  }

  // Active Navigation Link
  function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.header__nav-link');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -80% 0px',
      threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
  }

  // Initialize all functionality
  function init() {
    initThemeSwitcher();
    initAccordion();
    initMobileMenu();
    initHeaderScroll();
    initSmoothScroll();
    initActiveNavigation();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
