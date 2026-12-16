/* =========================================================
   WILDVADI REWARDS & RECOGNITION EVENTS - JS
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

  // 2. R&R Format Switcher
  const modes = {
    quarterly: [
      { step: '01', title: 'Welcome & Red-Carpet Photos', desc: 'Refreshments & celebratory photo ops for nominees and teams.' },
      { step: '02', title: 'Leadership Appreciation Address', desc: 'Keynote shoutouts & milestone stories in Twin AC Halls.' },
      { step: '03', title: 'Achievers’ Trophy Ceremony', desc: 'Stage, wireless mics & spotlights for individual and team awards.' },
      { step: '04', title: 'DJ Mixer & Culinary Feast', desc: '40+ dish Culinary Safari buffet, live chaat & celebration music.' }
    ],
    incentive: [
      { step: '01', title: 'VIP Top-Performer Arrival', desc: 'Hot breakfast & exclusive adventure pass check-in.' },
      { step: '02', title: 'Curated Thrill Circuit', desc: 'Flying Fox Zipline, Sky Cycle, Paintball & ATV dirt-track runs.' },
      { step: '03', title: 'Winners’ Lunch & Recognition', desc: 'North Indian feast + informal award toast in AC lounge.' },
      { step: '04', title: 'Splash & Evening Chai', desc: 'Poolside chill, Rain Dance & live jalebi/chaat finale.' }
    ],
    appreciation: [
      { step: '01', title: 'Department Check-In & Games', desc: 'Lighthearted Tug-of-War & lawn warmups to spark smiles.' },
      { step: '02', title: 'Thank-You & Service Milestones', desc: 'Stage recognition for dedication, culture champions & tenure.' },
      { step: '03', title: 'Shared Feast & Live Counters', desc: 'Full-day Culinary Safari dining together.' },
      { step: '04', title: 'Live Entertainment & DJ Floor', desc: 'Close with music, team photos & high-energy celebration.' }
    ]
  };

  let currentMode = 'quarterly';
  const modeTabs = document.querySelectorAll('.rr-mode-tab[data-mode]');
  const modeStrip = document.getElementById('rrModeStrip');

  const renderMode = (mode) => {
    if (!modeStrip || !modes[mode]) return;
    modeStrip.innerHTML = modes[mode]
      .map(
        (item) => `
        <article class="rr-mode-card">
          <span>STAGE ${item.step}</span>
          <strong>${item.title}</strong>
          <p>${item.desc}</p>
        </article>`
      )
      .join('');
  };

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentMode = tab.dataset.mode || 'quarterly';
      modeTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      renderMode(currentMode);
      renderSummary();
    });
  });

  // 3. Interactive R&R Planner
  const selectedFeatures = new Set([
    'Achievers’ Awards Stage & Mic',
    'Employee Appreciation Hosting',
    'Culinary Safari Celebration Feast',
    'Twin AC Banquet Hall'
  ]);

  const toggleChips = document.querySelectorAll('.rr-toggle-chip[data-feature]');
  const summaryList = document.getElementById('rrSummaryList');
  const guestSelect = document.getElementById('rrGuestCount');
  const dateInput = document.getElementById('rrPrefDate');
  const waBtn = document.getElementById('rrWhatsappBrief');
  const applyBtn = document.getElementById('rrApplyBrief');

  const modeLabels = {
    quarterly: 'Quarterly Achievers’ Awards',
    incentive: 'Top-Performer Incentive Outing',
    appreciation: 'Employee Appreciation Day'
  };

  const buildBrief = () => {
    const guests = guestSelect ? guestSelect.value : '50-100';
    const prefDate = dateInput && dateInput.value ? dateInput.value : 'Flexible date';
    const feats = selectedFeatures.size ? Array.from(selectedFeatures).join(', ') : 'Custom R&R Event';
    return `Hi WildVadi, I'd like a Rewards & Recognition Event proposal.\nFormat: ${modeLabels[currentMode]}\nGuests / Achievers: ${guests}\nDate: ${prefDate}\nInclusions: ${feats}`;
  };

  const renderSummary = () => {
    const guests = guestSelect ? guestSelect.value : '50-100';
    if (summaryList) {
      summaryList.innerHTML = [
        `<li>🏆 <strong>Format:</strong> ${modeLabels[currentMode]}</li>`,
        `<li>👥 <strong>Group Size:</strong> ${guests} guests</li>`,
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
      const notes = document.getElementById('rrNotes');
      const formSize = document.getElementById('rrFormSize');
      const formDate = document.getElementById('rrFormDate');
      if (notes) notes.value = buildBrief();
      if (formSize && guestSelect) formSize.value = guestSelect.value;
      if (formDate && dateInput && dateInput.value) formDate.value = dateInput.value;
    });
  }

  renderMode(currentMode);
  renderSummary();

  // 4. Bottom Enquiry Form
  const form = document.getElementById('rrEnquiryForm');
  const statusEl = document.getElementById('rrFormStatus');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const company = document.getElementById('rrCompany')?.value.trim() || '';
      const name = document.getElementById('rrContactName')?.value.trim() || '';
      const email = document.getElementById('rrEmail')?.value.trim() || '';
      const phone = document.getElementById('rrPhone')?.value.trim() || '';
      const size = document.getElementById('rrFormSize')?.value || '';
      const date = document.getElementById('rrFormDate')?.value || 'Flexible';
      const notes = document.getElementById('rrNotes')?.value.trim() || '';

      if (!company || !name || !email || !phone) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = 'Please fill in Company Name, Your Name, Work Email, and Phone Number.';
        }
        return;
      }

      const msg = [
        'Hi WildVadi Rewards & Recognition Desk,',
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
        statusEl.textContent = 'Opening WhatsApp with your Rewards & Recognition brief...';
      }
      window.open(`https://wa.me/919599595678?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }
})();
