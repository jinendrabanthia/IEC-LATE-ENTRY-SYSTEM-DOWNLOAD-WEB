// ============================================
// LOADER SCREEN LOGIC
// ============================================
(function() {
  const loaderScreen = document.getElementById('loader-screen');
  const loaderSteps = document.querySelectorAll('.loader-step');
  const progressBar = document.querySelector('.loader-progress-bar');
  
  if (!loaderScreen) return;

  // Step animation sequence
  const steps = [
    { index: 0, delay: 400, label: 'Initializing' },
    { index: 1, delay: 1000, label: 'Loading Assets' },
    { index: 2, delay: 1600, label: 'Preparing UI' },
    { index: 3, delay: 2200, label: 'Ready' }
  ];

  // Animate steps
  steps.forEach((step, i) => {
    setTimeout(() => {
      // Mark previous steps as done
      for (let j = 0; j < i; j++) {
        if (loaderSteps[j]) {
          loaderSteps[j].classList.remove('active');
          loaderSteps[j].classList.add('done');
        }
      }
      // Activate current step
      if (loaderSteps[step.index]) {
        loaderSteps[step.index].classList.add('active');
      }
      // Update progress bar
      if (progressBar) {
        progressBar.setAttribute('aria-valuenow', Math.round((i + 1) / steps.length * 100));
      }
    }, step.delay);
  });

  // Hide loader after animation completes
  const totalDuration = 2800; // ms
  setTimeout(() => {
    loaderScreen.classList.add('hidden');
    loaderScreen.setAttribute('aria-busy', 'false');
    // Trigger scroll animations after loader hides
    document.documentElement.classList.add('loader-done');
    // Dispatch custom event for other scripts
    window.dispatchEvent(new CustomEvent('loaderComplete'));
  }, totalDuration);

  // Fallback: hide loader after max 5 seconds
  setTimeout(() => {
    if (!loaderScreen.classList.contains('hidden')) {
      loaderScreen.classList.add('hidden');
      loaderScreen.setAttribute('aria-busy', 'false');
      window.dispatchEvent(new CustomEvent('loaderComplete'));
    }
  }, 5000);
})();

// Scroll Reveal Intersection Observer
(function() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.querySelectorAll('.scroll-reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  });

  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
})();

// Stagger animation for lists
(function() {
  const staggerItems = document.querySelectorAll('.stagger-item');
  staggerItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
  });
})();

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Interactive Screenshot Carousel on Home Page
  const screenTabs = document.querySelectorAll('[data-screen-tab]');
  const screenImg = document.getElementById('hero-screen-img');
  const screenTitle = document.getElementById('hero-screen-title');
  const screenDesc = document.getElementById('hero-screen-desc');

  if (screenTabs.length && screenImg) {
    screenTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        screenTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        screenImg.src = tab.dataset.img;
        screenImg.alt = tab.dataset.title;
        if (screenTitle) screenTitle.textContent = tab.dataset.title;
        if (screenDesc) screenDesc.textContent = tab.dataset.desc;
      });
    });
  }

  // Interactive Role Explorer on Features Page
  const roleButtons = document.querySelectorAll('[data-role-btn]');
  const rolePanels = document.querySelectorAll('[data-role-panel]');
  if (roleButtons.length && rolePanels.length) {
    roleButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.roleBtn;
        roleButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        rolePanels.forEach((panel) => {
          if (panel.dataset.rolePanel === target) {
            panel.classList.remove('hidden');
          } else {
            panel.classList.add('hidden');
          }
        });
      });
    });
  }

  // Copy SHA-256 Checksum Button
  const copyBtns = document.querySelectorAll('[data-copy-text]');
  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copyText;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      } catch {
        // Fallback ignored if clipboard blocked
      }
    });
  });

  // Auto-detect if college-logo.png or club-logo.png exist
  const logoImages = document.querySelectorAll('[data-optional-logo]');
  logoImages.forEach((img) => {
    img.addEventListener('load', () => {
      img.classList.remove('hidden');
      const slot = img.closest('.logo-slot');
      if (slot) {
        slot.classList.add('has-image');
        const placeholder = slot.querySelector('[data-logo-placeholder]');
        if (placeholder) placeholder.classList.add('hidden');
      }
    });
    img.addEventListener('error', () => {
      img.classList.add('hidden');
    });
  });

  // About & FAQ Modals
  const openModal = (name) => {
    const modal = document.getElementById(`modal-${name}`);
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  };

  const closeAllModals = () => {
    document.querySelectorAll('[data-modal]').forEach((m) => {
      m.classList.add('hidden');
      m.classList.remove('flex');
    });
    document.body.classList.remove('overflow-hidden');
  };

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      }
      openModal(trigger.dataset.openModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('[data-modal]').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  const modalParam = new URLSearchParams(window.location.search).get('modal');
  if (modalParam === 'about' || modalParam === 'faq') {
    openModal(modalParam);
  }
});
