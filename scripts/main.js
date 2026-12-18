// ============================================
// LOADER SCREEN LOGIC
// ============================================
(function() {
  const loaderScreen = document.getElementById('loader-screen');
  const loaderSteps = document.querySelectorAll('.loader-step');
  const progressBar = document.querySelector('.loader-progress-bar');

  if (!loaderScreen) return;

  const steps = [400, 1000, 1600, 2200];

  steps.forEach((delay, i) => {
    setTimeout(() => {
      for (let j = 0; j < i; j++) {
        if (loaderSteps[j]) {
          loaderSteps[j].classList.remove('active');
          loaderSteps[j].classList.add('done');
        }
      }
      if (loaderSteps[i]) loaderSteps[i].classList.add('active');
      if (progressBar) {
        progressBar.setAttribute('aria-valuenow', Math.round((i + 1) / steps.length * 100));
      }
    }, delay);
  });

  const totalDuration = 2800;
  setTimeout(() => {
    loaderScreen.classList.add('hidden');
    loaderScreen.setAttribute('aria-busy', 'false');
    document.documentElement.classList.add('loader-done');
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

// Scroll progress bar at the top of the page
(function() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const progress = document.createElement('div');
  progress.id = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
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
          panel.classList.toggle('hidden', panel.dataset.rolePanel !== target);
        });
        const activePanel = document.querySelector(`[data-role-panel="${target}"]`);
        if (activePanel) {
          activePanel.classList.remove('panel-in');
          void activePanel.offsetWidth;
          activePanel.classList.add('panel-in');
        }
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
        setTimeout(() => { btn.textContent = orig; }, 1800);
      } catch {
        // Clipboard blocked
      }
    });
  });

  // Auto-detect optional logos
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

  // Header shadow, back-to-top button
  const header = document.querySelector('header');
  const backToTop = document.createElement('button');
  backToTop.id = 'back-to-top';
  backToTop.type = 'button';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(backToTop);
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const onScroll = () => {
    if (header) header.classList.toggle('header-scrolled', window.scrollY > 8);
    backToTop.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Count-up numbers
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      counters.forEach((el) => { el.textContent = el.dataset.count; });
    } else {
      const animateCount = (el) => {
        const target = parseFloat(el.dataset.count);
        const duration = 900;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased).toString();
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = el.dataset.count;
        };
        requestAnimationFrame(tick);
      };
      const countObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      counters.forEach((el) => countObserver.observe(el));
    }
  }

  // Soft fade when the home page screenshot changes
  if (screenImg && screenTabs.length) {
    screenTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        screenImg.classList.remove('screen-in');
        void screenImg.offsetWidth;
        screenImg.classList.add('screen-in');
      });
    });
  }
});
