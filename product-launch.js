/* =========================================================
   WILDVADI PRODUCT LAUNCH & BRAND ACTIVATION - JS
   ========================================================= */

(() => {
  // 1. Header Scroll State, Mobile Nav & Dropdowns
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

  const dropdowns = document.querySelectorAll('.nav-links .nav-dropdown');
  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !dropdown.classList.contains('is-open');
      dropdowns.forEach((d) => {
        d.classList.remove('is-open');
        const t = d.querySelector('.nav-dropdown-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      dropdown.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });

    dropdown.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      dropdown.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus();
    });
  });

  document.addEventListener('click', (event) => {
    dropdowns.forEach((dropdown) => {
      if (dropdown.contains(event.target)) return;
      dropdown.classList.remove('is-open');
      const trigger = dropdown.querySelector('.nav-dropdown-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  });

  // 2. Activation Format Switcher
  const modes = {
    indoor: [
      { step: '01', title: 'VIP & Media Welcome', desc: 'Registration desk, brand arch photo-op & welcome refreshments.' },
      { step: '02', title: 'Keynote & Product Unveiling', desc: 'Twin AC Hall stage reveal with spotlights, mics & sound.' },
      { step: '03', title: 'Live Demo & Sampling Pods', desc: 'Hands-on product demonstrations & guided brand showcases.' },
      { step: '04', title: 'Hospitality & Networking', desc: 'Culinary Safari buffet, live chaat & influencer interviews.' }
    ],
    outdoor: [
      { step: '01', title: 'Branded Park Takeover', desc: 'High-visibility entrance branding & open-air showcase booths.' },
      { step: '02', title: 'Stage Ceremony & Emcee', desc: 'Open-air product unveiling with DJ sound & crowd engagement.' },
      { step: '03', title: 'Sampling & Customer Trials', desc: 'Interactive product sampling across high-footfall park zones.' },
      { step: '04', title: 'Adventure & Celebration', desc: 'Pair brand experiences with WildVadi attractions & music.' }
    ],
    influencer: [
      { step: '01', title: 'Creator Check-In & Kit Drop', desc: 'Curated welcome lounge & branded unboxing moments.' },
      { step: '02', title: 'First-Look Showcase', desc: 'Intimate product briefing & creator Q&A in AC hall.' },
      { step: '03', title: 'Content & Experience Zones', desc: 'Scenic backdrops, live demos & experiential park challenges.' },
      { step: '04', title: 'Sunset Mixer & Dining', desc: 'Culinary Safari spread, music & social reel wrap-up.' }
    ]
  };

  let currentMode = 'indoor';
  const modeTabs = document.querySelectorAll('.pl-mode-tab[data-mode]');
  const modeStrip = document.getElementById('plModeStrip');

  const renderMode = (mode) => {
    if (!modeStrip || !modes[mode]) return;
    modeStrip.innerHTML = modes[mode]
      .map(
        (item) => `
        <article class="pl-mode-card">
          <span>STEP ${item.step}</span>
          <strong>${item.title}</strong>
          <p>${item.desc}</p>
        </article>`
      )
      .join('');
  };

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentMode = tab.dataset.mode || 'indoor';
      modeTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      renderMode(currentMode);
      renderSummary();
    });
  });

  // 3. Interactive Brand Launch Configurator
  const selectedFeatures = new Set([
    'Product Unveiling Stage & Mic',
    'Brand Showcase & Demo Booths',
    'Sampling & Customer Trials',
    'Culinary Safari Hospitality'
  ]);

  const toggleChips = document.querySelectorAll('.pl-toggle-chip[data-feature]');
  const summaryList = document.getElementById('plSummaryList');
  const guestSelect = document.getElementById('plGuestCount');
  const dateInput = document.getElementById('plPrefDate');
  const waBtn = document.getElementById('plWhatsappBrief');
  const applyBtn = document.getElementById('plApplyBrief');

  const modeLabels = {
    indoor: 'Indoor AC Stage Reveal',
    outdoor: 'Open-Air Festival Activation',
    influencer: 'Influencer & Media Experience'
  };

  const buildBrief = () => {
    const guests = guestSelect ? guestSelect.value : '100-250';
    const prefDate = dateInput && dateInput.value ? dateInput.value : 'Flexible date';
    const feats = selectedFeatures.size ? Array.from(selectedFeatures).join(', ') : 'Custom Brand Activation';
    return `Hi WildVadi, I'd like a Product Launch & Brand Activation proposal.\nFormat: ${modeLabels[currentMode]}\nExpected Guests: ${guests}\nDate: ${prefDate}\nRequirements: ${feats}`;
  };

  const renderSummary = () => {
    const guests = guestSelect ? guestSelect.value : '100-250';
    if (summaryList) {
      summaryList.innerHTML = [
        `<li>🚀 <strong>Format:</strong> ${modeLabels[currentMode]}</li>`,
        `<li>👥 <strong>Audience:</strong> ${guests} guests</li>`,
        ...Array.from(selectedFeatures).map((f) => `<li>✓ ${f}</li>`)
      ].join('');
    }
    if (waBtn) {
      waBtn.href = `https://wa.me/919599595678?text=${encodeURIComponent(buildBrief())}`;
    }
  };

  toggleChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const feat = chip.dataset.feature;
      if (!feat) return;
      if (selectedFeatures.has(feat)) {
        selectedFeatures.delete(feat);
        chip.classList.remove('is-active');
      } else {
        selectedFeatures.add(feat);
        chip.classList.add('is-active');
      }
      renderSummary();
    });
  });

  if (guestSelect) guestSelect.addEventListener('change', renderSummary);
  if (dateInput) dateInput.addEventListener('change', renderSummary);

  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const notes = document.getElementById('plNotes');
      const formSize = document.getElementById('plFormSize');
      const formDate = document.getElementById('plFormDate');
      if (notes) notes.value = buildBrief();
      if (formSize && guestSelect) formSize.value = guestSelect.value;
      if (formDate && dateInput && dateInput.value) formDate.value = dateInput.value;
    });
  }

  renderMode(currentMode);
  renderSummary();

  // 4. Bottom Enquiry Form
  const form = document.getElementById('plEnquiryForm');
  const statusEl = document.getElementById('plFormStatus');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const company = document.getElementById('plCompany')?.value.trim() || '';
      const name = document.getElementById('plContactName')?.value.trim() || '';
      const email = document.getElementById('plEmail')?.value.trim() || '';
      const phone = document.getElementById('plPhone')?.value.trim() || '';
      const size = document.getElementById('plFormSize')?.value || '';
      const date = document.getElementById('plFormDate')?.value || 'Flexible';
      const notes = document.getElementById('plNotes')?.value.trim() || '';

      if (!company || !name || !email || !phone) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = 'Please fill in Brand / Company Name, Your Name, Work Email, and Phone Number.';
        }
        return;
      }

      const msg = [
        'Hi WildVadi Brand Activation Desk,',
        `Brand / Company: ${company}`,
        `Contact: ${name} (${phone}, ${email})`,
        `Expected Guests: ${size}`,
        `Preferred Date: ${date}`,
        notes ? `Launch Brief: ${notes}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = 'Opening WhatsApp with your Product Launch brief...';
      }
      window.open(`https://wa.me/919599595678?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }
})();
