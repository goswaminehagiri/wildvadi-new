/* =========================================================
   WILDVADI CORPORATE FESTIVAL CELEBRATIONS - JS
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

  // 2. Festival Theme Switcher
  const modes = {
    holi: [
      { step: '01', title: 'Festive Welcome & Lawn Warmup', desc: 'Open-air arrival with upbeat dhol/DJ & welcome refreshments.' },
      { step: '02', title: 'Rain Dance & DJ Floor', desc: 'High-energy Splash Zone rain showers & curated Holi beats.' },
      { step: '03', title: 'Team Tug-of-War & Lawn Games', desc: 'Fun Under the Sun group competitions for all departments.' },
      { step: '04', title: 'Live Chaat, Jalebi & Buffet', desc: 'Hot North Indian lunch & fresh evening snacks.' }
    ],
    diwali: [
      { step: '01', title: 'Decorated Arch & Ethnic Welcome', desc: 'Festive entrance photo ops & welcome chai/snacks.' },
      { step: '02', title: 'Diwali Mela & Carnival Stalls', desc: 'Bazaar of Wonders games, stage emcee & team contests.' },
      { step: '03', title: 'Twin AC Hall Cultural Stage', desc: 'Performances, recognition & festive lighting in AC halls.' },
      { step: '04', title: 'Grand Festive Dinner Feast', desc: '40+ Culinary Safari dishes & traditional Indian desserts.' }
    ],
    christmas: [
      { step: '01', title: 'Winter Carnival Arrival', desc: 'Cheerful outdoor lawns, kids/family corners & hot beverages.' },
      { step: '02', title: 'Carnival Games & Magic Corner', desc: 'Trampoline, inflatables, puppet/magic show & team games.' },
      { step: '03', title: 'Stage Carols, Music & Awards', desc: 'Hosted stage entertainment, Secret Santa & team cheers.' },
      { step: '04', title: 'Festive Lunch & Live Counters', desc: 'Warm winter comfort dishes, pasta, Chinese & Indian favourites.' }
    ],
    newyear: [
      { step: '01', title: 'Day-to-Night Park Celebration', desc: 'Optional afternoon zipline, paintball & lawn warmups.' },
      { step: '02', title: 'Year-End Toast & Stage Recap', desc: 'Leadership thank-you & team highlights on the main stage.' },
      { step: '03', title: 'DJ Party & Dance Floor', desc: 'Full sound, party lighting & high-energy celebration.' },
      { step: '04', title: 'Gala Buffet & Desserts', desc: '40+ dish Culinary Safari feast to ring in the new year.' }
    ]
  };

  let currentMode = 'holi';
  const modeTabs = document.querySelectorAll('.cf-mode-tab[data-mode]');
  const modeStrip = document.getElementById('cfModeStrip');

  const renderMode = (mode) => {
    if (!modeStrip || !modes[mode]) return;
    modeStrip.innerHTML = modes[mode]
      .map(
        (item) => `
        <article class="cf-mode-card">
          <span>HIGHLIGHT ${item.step}</span>
          <strong>${item.title}</strong>
          <p>${item.desc}</p>
        </article>`
      )
      .join('');
  };

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentMode = tab.dataset.mode || 'holi';
      modeTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      renderMode(currentMode);
      renderSummary();
    });
  });

  // 3. Interactive Festival Planner
  const selectedFeatures = new Set([
    'DJ & Rain Dance Floor',
    'Festive Carnival & Lawn Games',
    'Stage, Mic & Emcee Hosting',
    '40+ Dish Festive Feast'
  ]);

  const toggleChips = document.querySelectorAll('.cf-toggle-chip[data-feature]');
  const summaryList = document.getElementById('cfSummaryList');
  const guestSelect = document.getElementById('cfGuestCount');
  const dateInput = document.getElementById('cfPrefDate');
  const waBtn = document.getElementById('cfWhatsappBrief');
  const applyBtn = document.getElementById('cfApplyBrief');

  const modeLabels = {
    holi: 'Holi Celebration & Rain Dance',
    diwali: 'Diwali Gala & Festive Mela',
    christmas: 'Christmas Carnival',
    newyear: 'New Year Celebration'
  };

  const buildBrief = () => {
    const guests = guestSelect ? guestSelect.value : '100-250';
    const prefDate = dateInput && dateInput.value ? dateInput.value : 'Flexible date';
    const feats = selectedFeatures.size ? Array.from(selectedFeatures).join(', ') : 'Custom Festival Celebration';
    return `Hi WildVadi, I'd like a Corporate Festival Celebration proposal.\nTheme: ${modeLabels[currentMode]}\nGuests: ${guests}\nPreferred Date: ${prefDate}\nInclusions: ${feats}`;
  };

  const renderSummary = () => {
    const guests = guestSelect ? guestSelect.value : '100-250';
    if (summaryList) {
      summaryList.innerHTML = [
        `<li>🎉 <strong>Theme:</strong> ${modeLabels[currentMode]}</li>`,
        `<li>👥 <strong>Guests:</strong> ${guests}</li>`,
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
      const notes = document.getElementById('cfNotes');
      const formSize = document.getElementById('cfFormSize');
      const formDate = document.getElementById('cfFormDate');
      if (notes) notes.value = buildBrief();
      if (formSize && guestSelect) formSize.value = guestSelect.value;
      if (formDate && dateInput && dateInput.value) formDate.value = dateInput.value;
    });
  }

  renderMode(currentMode);
  renderSummary();

  // 4. Bottom Enquiry Form
  const form = document.getElementById('cfEnquiryForm');
  const statusEl = document.getElementById('cfFormStatus');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const company = document.getElementById('cfCompany')?.value.trim() || '';
      const name = document.getElementById('cfContactName')?.value.trim() || '';
      const email = document.getElementById('cfEmail')?.value.trim() || '';
      const phone = document.getElementById('cfPhone')?.value.trim() || '';
      const size = document.getElementById('cfFormSize')?.value || '';
      const date = document.getElementById('cfFormDate')?.value || 'Flexible';
      const notes = document.getElementById('cfNotes')?.value.trim() || '';

      if (!company || !name || !email || !phone) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = 'Please fill in Company Name, Your Name, Work Email, and Phone Number.';
        }
        return;
      }

      const msg = [
        'Hi WildVadi Corporate Festivals Desk,',
        `Company: ${company}`,
        `Contact: ${name} (${phone}, ${email})`,
        `Guests: ${size}`,
        `Preferred Date: ${date}`,
        notes ? `Festival Plan: ${notes}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = 'Opening WhatsApp with your Festival Celebration brief...';
      }
      window.open(`https://wa.me/919599595678?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }
})();
