/* =========================================================
   WILDVADI SCHOOL & COLLEGE EVENTS - INTERACTIVITY
   ========================================================= */

(() => {
  // 1. Header Scroll State & Mobile Nav
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const syncHeader = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Age & Campus Track Tabs
  const trackTabs = document.querySelectorAll('.sc-track-tab[data-track]');
  const trackPanels = document.querySelectorAll('.sc-track-panel[data-track-panel]');

  const activateTrack = (trackName) => {
    trackTabs.forEach((btn) => {
      const active = btn.dataset.track === trackName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    trackPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.trackPanel === trackName);
    });
  };

  trackTabs.forEach((btn) => {
    btn.addEventListener('click', () => activateTrack(btn.dataset.track));
  });

  // Hero quick-jump pills can also pre-select the matching track
  document.querySelectorAll('[data-jump-track]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetTrack = link.dataset.jumpTrack;
      if (targetTrack) activateTrack(targetTrack);
    });
  });

  // 3. FAQ Accordion
  const faqItems = document.querySelectorAll('.sc-faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.sc-faq-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.sc-faq-btn');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 4. Student & Complimentary Faculty Pass Estimator
  const studentRange = document.getElementById('scStudentRange');
  const studentOut = document.getElementById('scStudentOut');
  const freeStaffOut = document.getElementById('scFreeStaffOut');
  const busEstOut = document.getElementById('scBusEstOut');
  const studentInput = document.getElementById('scStudentCountInput');

  const updateEstimator = (count) => {
    const num = Math.max(25, Math.min(600, Number(count) || 80));
    if (studentOut) studentOut.textContent = `${num} Students`;
    if (freeStaffOut) freeStaffOut.textContent = String(Math.max(1, Math.floor(num / 15)));
    if (busEstOut) busEstOut.textContent = String(Math.max(1, Math.ceil(num / 45)));
    if (studentInput && document.activeElement !== studentInput) {
      studentInput.value = String(num);
    }
  };

  if (studentRange) {
    studentRange.addEventListener('input', () => updateEstimator(studentRange.value));
    updateEstimator(studentRange.value);
  }

  // 5. Send excursion enquiries to WhatsApp
  const form = document.getElementById('scEnquiryForm');
  const statusEl = document.getElementById('scFormStatus');

  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        statusEl.hidden = false;
        statusEl.className = 'sc-form-status is-error';
        statusEl.textContent = 'Please complete the required fields with valid contact details.';
        return;
      }

      const formData = new FormData(form);
      const value = (name) => String(formData.get(name) || '').trim();
      const selectedText = (id) => {
        const select = document.getElementById(id);
        return select && select.selectedOptions.length
          ? select.selectedOptions[0].textContent.trim()
          : '';
      };
      const message = [
        'Hi WildVadi, I would like a school or college group quote.',
        `Institution: ${value('institution')}`,
        `Coordinator: ${value('coordinator')}`,
        `Phone: ${value('phone')}`,
        `Email: ${value('email') || 'Not provided'}`,
        `Group category: ${selectedText('scTrackSelect')}`,
        `Approximate students: ${value('students') || 'To be confirmed'}`,
        `Preferred date: ${value('date') || 'Flexible'}`,
        `Meal preference: ${selectedText('scFoodPref')}`,
        `Special requests: ${value('notes') || 'None specified'}`
      ].join('\n');

      window.location.assign(`https://wa.me/919599595678?text=${encodeURIComponent(message)}`);
    });
  }
})();
