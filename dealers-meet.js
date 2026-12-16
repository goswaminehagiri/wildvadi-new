/* =========================================================
   WILDVADI DEALERS & DISTRIBUTORS MEET - INTERACTIVITY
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

  // 2. Summit Flow Mode Switcher
  const flows = {
    halfday: [
      { time: '02:00 PM', title: 'Partner Check-In & Welcome Tea', desc: 'Registration desk, badge pickup & refreshments in Twin AC Halls.' },
      { time: '03:00 PM', title: 'Dealer Conference & Business Deck', desc: 'Leadership keynote, annual roadmap & Q&A with stage, mic & sound.' },
      { time: '05:30 PM', title: 'Networking & High-Tea Lawn Mixer', desc: 'Peer-to-peer distributor networking over live snacks & chai.' },
      { time: '07:00 PM', title: 'Partner Awards & Gala Dinner', desc: 'Top-performer recognition, DJ celebration & 40+ dish gala buffet.' }
    ],
    fullday: [
      { time: '10:00 AM', title: 'Welcome Breakfast & Registration', desc: 'Hot breakfast spread (09:30–11:30 AM) & partner kit distribution.' },
      { time: '11:30 AM', title: 'Business Presentations & Panels', desc: 'Regional sales review, product briefings & distributor alignment.' },
      { time: '01:30 PM', title: 'Networking Lunch & Icebreakers', desc: 'Culinary Safari lunch buffet + optional afternoon park activities.' },
      { time: '05:30 PM', title: 'Partner Recognition & Gala Night', desc: 'Stage awards, live entertainment, DJ floor & celebratory dinner.' }
    ],
    awards: [
      { time: '05:00 PM', title: 'Red-Carpet Partner Arrival', desc: 'Welcome mocktails, photo backdrop & executive networking.' },
      { time: '06:15 PM', title: 'Leadership Address & Showcase', desc: 'Concise business vision & milestone highlights on the main stage.' },
      { time: '07:15 PM', title: 'Distributor Excellence Awards', desc: 'Spotlight trophies for top dealers, regional champions & partners.' },
      { time: '08:30 PM', title: 'Live DJ & Gala Buffet Feast', desc: 'Celebratory dining, live counters & music.' }
    ]
  };

  let currentMode = 'halfday';
  const modeTabs = document.querySelectorAll('.dm-mode-tab[data-mode]');
  const flowStrip = document.getElementById('dmFlowStrip');

  const renderFlow = (mode) => {
    if (!flowStrip || !flows[mode]) return;
    flowStrip.innerHTML = flows[mode]
      .map(
        (item) => `
        <article class="dm-flow-item">
          <time>${item.time}</time>
          <strong>${item.title}</strong>
          <span>${item.desc}</span>
        </article>`
      )
      .join('');
  };

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentMode = tab.dataset.mode || 'halfday';
      modeTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      renderFlow(currentMode);
      renderSummary();
    });
  });

  // 3. Interactive Dealer Meet Configurator
  const selectedFeatures = new Set([
    'Twin AC Conference Hall',
    'Stage, Mic & Business AV',
    'Partner Recognition & Awards',
    'Networking Lunch / Gala Dinner'
  ]);

  const toggleChips = document.querySelectorAll('.dm-toggle-chip[data-feature]');
  const summaryList = document.getElementById('dmSummaryList');
  const guestSelect = document.getElementById('dmGuestCount');
  const dateInput = document.getElementById('dmPrefDate');
  const waBtn = document.getElementById('dmWhatsappBrief');
  const applyBtn = document.getElementById('dmApplyBrief');

  const modeLabels = {
    halfday: 'Half-Day Summit + Gala',
    fullday: 'Full-Day Partner Conference',
    awards: 'Regional Dealers Awards Night'
  };

  const buildBrief = () => {
    const guests = guestSelect ? guestSelect.value : '100-250';
    const prefDate = dateInput && dateInput.value ? dateInput.value : 'Flexible date';
    const feats = selectedFeatures.size ? Array.from(selectedFeatures).join(', ') : 'Custom Conference & Gala';
    return `Hi WildVadi, I'd like a Dealers & Distributors Meet proposal.\nFormat: ${modeLabels[currentMode]}\nDelegates: ${guests}\nDate: ${prefDate}\nRequirements: ${feats}`;
  };

  const renderSummary = () => {
    const guests = guestSelect ? guestSelect.value : '100-250';
    if (summaryList) {
      summaryList.innerHTML = [
        `<li>📋 <strong>Format:</strong> ${modeLabels[currentMode]}</li>`,
        `<li>🤝 <strong>Delegates:</strong> ${guests} partners</li>`,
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
      const notes = document.getElementById('dmNotes');
      const formSize = document.getElementById('dmFormSize');
      const formDate = document.getElementById('dmFormDate');
      if (notes) notes.value = buildBrief();
      if (formSize && guestSelect) formSize.value = guestSelect.value;
      if (formDate && dateInput && dateInput.value) formDate.value = dateInput.value;
    });
  }

  renderFlow(currentMode);
  renderSummary();

  // 4. Bottom Enquiry Form
  const form = document.getElementById('dmEnquiryForm');
  const statusEl = document.getElementById('dmFormStatus');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const company = document.getElementById('dmCompany')?.value.trim() || '';
      const name = document.getElementById('dmContactName')?.value.trim() || '';
      const email = document.getElementById('dmEmail')?.value.trim() || '';
      const phone = document.getElementById('dmPhone')?.value.trim() || '';
      const size = document.getElementById('dmFormSize')?.value || '';
      const date = document.getElementById('dmFormDate')?.value || 'Flexible';
      const notes = document.getElementById('dmNotes')?.value.trim() || '';

      if (!company || !name || !email || !phone) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = 'Please fill in Company Name, Your Name, Work Email, and Phone Number.';
        }
        return;
      }

      const msg = [
        'Hi WildVadi Dealers Meet Desk,',
        `Company: ${company}`,
        `Contact: ${name} (${phone}, ${email})`,
        `Delegates: ${size}`,
        `Preferred Date: ${date}`,
        notes ? `Summit Brief: ${notes}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = 'Opening WhatsApp with your Dealers & Distributors Meet brief...';
      }
      window.open(`https://wa.me/919599595678?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }
})();
