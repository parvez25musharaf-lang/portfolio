/* 
  PARVEZ MUSHARRAF - PORTFOLIO JAVASCRIPT (BRIGHT EDITION)
  Implements Roles Typing, Tech Stack Filters, Stats Counter, Scroll Spy, & Form Alerts
*/

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. MOBILE MENU TOGGLE
  // ==========================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
      });
    });
  }

  // ==========================================
  // 2. HERO ROLES TYPING EFFECT
  // ==========================================
  const typingText = document.getElementById('typing-text');
  const devRoles = [
    'Python Developer',
    'Web Developer',
    'Data Analytics Learner'
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeRoles() {
    if (!typingText) return;
    const currentRole = devRoles[roleIdx];
    
    if (isDeleting) {
      typingText.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50;
    } else {
      typingText.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 120;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      typingSpeed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % devRoles.length;
      typingSpeed = 400; // Pause before typing next word
    }

    setTimeout(typeRoles, typingSpeed);
  }

  typeRoles();

  // ==========================================
  // 4. STATS COUNTER ANIMATION
  // ==========================================
  function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      let current = 0;
      const duration = 2000; // 2 seconds
      const increment = target / (duration / 16); // 60fps
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          stat.textContent = target;
          clearInterval(timer);
        } else {
          stat.textContent = Math.floor(current);
        }
      }, 16);
    });
  }

  // ==========================================
  // 5. VIEWPORT OBSERVATION & REVEALS
  // ==========================================
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => revealObserver.observe(el));

  // Trigger counters when stats bar is viewed
  const statsBar = document.getElementById('stats');
  let statsTriggered = false;
  if (statsBar) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsTriggered) {
          animateStats();
          statsTriggered = true;
        }
      });
    }, { threshold: 0.15 });
    statsObserver.observe(statsBar);
  }

  // ==========================================
  // 6. SCROLL SPY ACTIVE NAVIGATION LINK
  // ==========================================
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollOffset = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollOffset >= sectionTop && scrollOffset < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // WHY CHOOSE ME ACCORDION INTERACTION
  // ==========================================
  const whyHireCards = document.querySelectorAll('.why-hire-card');
  whyHireCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.why-hire-card-content')) {
        return;
      }
      
      const isActive = card.classList.contains('active');
      
      whyHireCards.forEach(c => {
        c.classList.remove('active');
      });
      
      if (!isActive) {
        card.classList.add('active');
      }
    });
  });

  // ==========================================
  // 7. CONTACT FORM SUBMISSION
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const toastBanner = document.getElementById('toast-banner');
  const toastText = toastBanner ? toastBanner.querySelector('.toast-banner-text') : null;

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const message = document.getElementById('form-message').value.trim();
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      if (!name || !email || !message) {
        triggerToast('Please fill in all inputs before submitting.', 'warning');
        return;
      }

      // Simulation of submission loading state
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        
        triggerToast('Thank you! Your message has been received successfully.', 'success');
      }, 1500);
    });
  }

  function triggerToast(msg, type = 'success') {
    if (!toastBanner || !toastText) return;
    
    toastText.textContent = msg;
    const icon = toastBanner.querySelector('.toast-banner-icon');

    if (type === 'warning') {
      toastBanner.style.borderLeftColor = '#EC4899'; // Pink
      if (icon) {
        icon.className = 'fas fa-exclamation-circle toast-banner-icon';
        icon.style.color = '#EC4899';
      }
    } else {
      toastBanner.style.borderLeftColor = '#06B6D4'; // Cyan
      if (icon) {
        icon.className = 'fas fa-check-circle toast-banner-icon';
        icon.style.color = '#06B6D4';
      }
    }

    toastBanner.classList.add('visible');

    setTimeout(() => {
      toastBanner.classList.remove('visible');
    }, 4000);
  }

  // ==========================================
  // 8. RESUME DOWNLOAD & DROPDOWN SYSTEM
  // ==========================================
  const resumeMainBtn = document.querySelector('.resume-main-btn');
  const resumeToggleBtn = document.getElementById('resume-toggle');
  const resumeMenu = document.getElementById('resume-menu');

  if (resumeMainBtn) {
    resumeMainBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const icon = resumeMainBtn.querySelector('i');
      const text = resumeMainBtn.querySelector('span');
      
      if (icon && text) {
        const originalIconClass = icon.className;
        const originalText = text.textContent;
        
        // Show loading state
        icon.className = 'fas fa-spinner fa-spin';
        text.textContent = 'Preparing...';
        resumeMainBtn.style.pointerEvents = 'none';
        
        setTimeout(() => {
          // Restore state
          icon.className = originalIconClass;
          text.textContent = originalText;
          resumeMainBtn.style.pointerEvents = 'auto';
          
          // Trigger download programmatically
          const link = document.createElement('a');
          link.href = resumeMainBtn.getAttribute('href');
          link.download = resumeMainBtn.getAttribute('download');
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }, 800);
      }
    });
  }

  if (resumeToggleBtn && resumeMenu) {
    resumeToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resumeMenu.classList.toggle('show');
    });

    document.addEventListener('click', () => {
      resumeMenu.classList.remove('show');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        resumeMenu.classList.remove('show');
      }
    });
  }
});
