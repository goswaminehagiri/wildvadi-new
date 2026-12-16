/* =========================================================
   WILDVADI CORPORATE ANNUAL DAY - INTERACTIVITY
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

  // 2. Six Pillars Full-Image Sharp Slider
  const pillarTrack = document.getElementById('adPillarTrack');
  const pillarSlides = document.querySelectorAll('.ad-pillar-slide');
  const pillarPrev = document.getElementById('adPillarPrev');
  const pillarNext = document.getElementById('adPillarNext');
  const totalPillars = pillarSlides.length || 6;
  let currentPillar = 0;

  const goToPillar = (idx) => {
    currentPillar = (idx + totalPillars) % totalPillars;
    if (pillarTrack) {
      pillarTrack.style.transform = `translateX(-${currentPillar * 100}%)`;
    }
  };

  if (pillarPrev) pillarPrev.addEventListener('click', () => goToPillar(currentPillar - 1));
  if (pillarNext) pillarNext.addEventListener('click', () => goToPillar(currentPillar + 1));

  // 3. Interactive Annual Day Showflow Switcher
  const flows = {
    hybrid: [
      { time: '11:00 AM', title: 'Welcome & Park Adventures', desc: 'Arrival snacks, group photo ops & optional zipline, paintball or lawn warm-ups.' },
      { time: '01:30 PM', title: 'Culinary Safari Lunch', desc: 'Generous North Indian buffet, traditional kitchen & live chaat counters.' },
      { time: '04:30 PM', title: 'Leadership Keynote & Townhall', desc: 'Gather in our Twin AC Banquet Halls with stage, mic, and AV setup.' },
      { time: '06:00 PM', title: 'Awards & Employee Recognition', desc: 'Spotlight moments, milestone trophies, and team applause on the main stage.' },
      { time: '07:30 PM', title: 'Live Performances, DJ & Gala Dinner', desc: 'Cultural acts, high-energy DJ dance floor, and celebratory evening feast.' }
    ],
    evening: [
      { time: '05:00 PM', title: 'Red-Carpet Arrival & Mocktails', desc: 'Welcome drinks, photo booth moments, and evening chaat & snacks.' },
      { time: '06:00 PM', title: 'Opening Act & Year-in-Review', desc: 'Leadership welcome address with full stage, mic, and sound production.' },
      { time: '06:45 PM', title: 'Annual Awards & Recognition', desc: 'Honouring top performers, long-service milestones, and winning teams.' },
      { time: '08:00 PM', title: 'Live Performances & DJ Floor', desc: 'Energetic live acts followed by a full DJ & lighting dance party.' },
      { time: '09:00 PM', title: 'Grand Gala Buffet Dinner', desc: 'Freshly prepared multi-cuisine dinner spread & desserts.' }
    ]
  };

  const flowTabs = document.querySelectorAll('.ad-flow-tab[data-flow]');
  const flowGrid = document.getElementById('adFlowGrid');

  const renderFlow = (mode) => {
    if (!flowGrid || !flows[mode]) return;
    flowGrid.innerHTML = flows[mode]
      .map(
        (step) => `
        <article class="ad-flow-step">
          <span class="ad-flow-time">${step.time}</span>
          <h3>${step.title}</h3>
          <p>${step.desc}</p>
        </article>`
      )
      .join('');
  };

  flowTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.flow;
      flowTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      renderFlow(mode);
    });
  });

  renderFlow('hybrid');

  // 3. Interactive Annual Day Experience Configurator
  let selectedVenue = 'Twin AC Halls + Lawns';
  const selectedFeatures = new Set([
    'Awards Stage & Mic',
    'Employee Recognition',
    'Live DJ & Lighting',
    'Gala Buffet & Live Chaat'
  ]);

  const venueBtns = document.querySelectorAll('.ad-venue-btn[data-venue]');
  const toggleChips = document.querySelectorAll('.ad-toggle-chip[data-feature]');
  const summaryList = document.getElementById('adSummaryList');
  const guestSelect = document.getElementById('adGuestCount');
  const dateInput = document.getElementById('adPrefDate');
  const waBtn = document.getElementById('adWhatsappBrief');
  const applyBtn = document.getElementById('adApplyBrief');

  const buildBriefText = () => {
    const guests = guestSelect ? guestSelect.value : '100-250';
    const prefDate = dateInput && dateInput.value ? dateInput.value : 'Flexible date';
    const feats = selectedFeatures.size ? Array.from(selectedFeatures).join(', ') : 'Custom Gala Setup';
    return `Hi WildVadi, I'd like a Corporate Annual Day proposal.\nVenue: ${selectedVenue}\nGuests: ${guests}\nDate: ${prefDate}\nInclusions: ${feats}`;
  };

  const renderSummary = () => {
    const guests = guestSelect ? guestSelect.value : '100-250';
    if (summaryList) {
      const items = [
        `<li>🏛️ <strong>Venue:</strong> ${selectedVenue}</li>`,
        `<li>👥 <strong>Estimated Guests:</strong> ${guests}</li>`,
        ...Array.from(selectedFeatures).map((f) => `<li>✨ ${f}</li>`)
      ];
      summaryList.innerHTML = items.join('');
    }
    if (waBtn) {
      waBtn.href = `https://wa.me/919599595678?text=${encodeURIComponent(buildBriefText())}`;
    }
  };

  venueBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedVenue = btn.dataset.venue || selectedVenue;
      venueBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderSummary();
    });
  });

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
      const notes = document.getElementById('adNotes');
      const formSize = document.getElementById('adFormSize');
      const formDate = document.getElementById('adFormDate');
      if (notes) notes.value = buildBriefText();
      if (formSize && guestSelect) formSize.value = guestSelect.value;
      if (formDate && dateInput && dateInput.value) formDate.value = dateInput.value;
    });
  }

  renderSummary();

  // 4. Bottom Enquiry Form
  const form = document.getElementById('adEnquiryForm');
  const statusEl = document.getElementById('adFormStatus');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const company = document.getElementById('adCompany')?.value.trim() || '';
      const name = document.getElementById('adContactName')?.value.trim() || '';
      const email = document.getElementById('adEmail')?.value.trim() || '';
      const phone = document.getElementById('adPhone')?.value.trim() || '';
      const size = document.getElementById('adFormSize')?.value || '';
      const date = document.getElementById('adFormDate')?.value || 'Flexible';
      const notes = document.getElementById('adNotes')?.value.trim() || '';

      if (!company || !name || !email || !phone) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = 'Please fill in Company Name, Your Name, Work Email, and Phone Number.';
        }
        return;
      }

      const msg = [
        'Hi WildVadi Annual Day Desk,',
        `Company: ${company}`,
        `Contact: ${name} (${phone}, ${email})`,
        `Guests: ${size}`,
        `Preferred Date: ${date}`,
        notes ? `Event Brief: ${notes}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = 'Opening WhatsApp with your Annual Day brief...';
      }
      window.open(`https://wa.me/919599595678?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }
})();
