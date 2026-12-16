/* =========================================================
   WILDVADI CORPORATE FAMILY DAY - INTERACTIVITY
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

  // 2. 4-Generation Passport Explorer
  const assetBase = 'assets/Photo%20Clips%20-20261211T060533Z-1-001/';
  const genData = {
    kids: {
      img: `${assetBase}IMG-20261010-WA0025.jpg`,
      alt: 'Children enjoying indoor play and carnival games at WildVadi',
      title: 'Kids’ Carnival & Tiny Tots Kingdom',
      desc: 'Cushioned play areas, cheerful rides, and carnival-style entertainment designed for little explorers.',
      items: ['🎪 Trampoline & Inflatables', '🎭 Puppet & Magic Show', '🦁 Mini Jungle Safari Ride', '💦 Gentle Splash & Mist Zone']
    },
    teens: {
      img: `${assetBase}IMG-20260922-WA0080.jpg`,
      alt: 'Teens and young adults on Sky Cycle and high ropes at WildVadi',
      title: 'Sky Thrills, Paintball & ATV Trails',
      desc: 'High-energy adventure zones for older kids, teens, and thrill-seeking family members.',
      items: ['🦅 Flying Fox & Zip Line', '🚴 Tandem Sky Cycle & Roller', '🎯 Paintball & Archery', '🏎️ Off-Road ATV Dirt Trails']
    },
    parents: {
      img: `${assetBase}IMG-20261027-WA0049.jpg`,
      alt: 'Parents and colleagues playing outdoor lawn games at WildVadi',
      title: 'Family Lawn Games & Splash Finale',
      desc: 'Friendly multi-family competitions, sports courts, and a lively DJ & Rain Dance celebration together.',
      items: ['🪢 Family Tug-of-War', '🏏 Wicket Box Cricket & Volley Ball', '🎶 Rain Dance & DJ Floor', '🍽️ 40+ Dish Culinary Safari']
    },
    elders: {
      img: `${assetBase}IMG-20261003-WA0079.jpg`,
      alt: 'Comfortable indoor AC hall dining and shaded seating at WildVadi',
      title: 'AC Lounge Comfort, Safari & Dining',
      desc: 'Shaded outdoor seating, air-conditioned Twin AC Halls, gentle safari rides, and warm Indian hospitality.',
      items: ['🏛️ Twin AC Hall Seating', '🐪 Gentle Camel & Safari Rides', '☕ Tea, Chai & Live Snacks', '🩺 On-Site First-Aid Support']
    }
  };

  const genTabs = document.querySelectorAll('.fd-gen-tab[data-gen]');
  const genImg = document.getElementById('fdGenImg');
  const genTitle = document.getElementById('fdGenTitle');
  const genDesc = document.getElementById('fdGenDesc');
  const genList = document.getElementById('fdGenList');

  const renderGen = (key) => {
    const data = genData[key];
    if (!data) return;
    if (genImg) {
      genImg.src = data.img;
      genImg.alt = data.alt;
    }
    if (genTitle) genTitle.textContent = data.title;
    if (genDesc) genDesc.textContent = data.desc;
    if (genList) {
      genList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join('');
    }
  };

  genTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.gen;
      genTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderGen(key);
    });
  });

  renderGen('kids');

  // 3. Interactive Family Day Planner
  const selectedFeatures = new Set([
    'Kids Carnival & Inflatables',
    'Puppet & Magic Show',
    'Family Tug-of-War & Lawn Games',
    'Culinary Safari Family Feast'
  ]);

  const toggleBtns = document.querySelectorAll('.fd-toggle-btn[data-feature]');
  const summaryList = document.getElementById('fdSummaryList');
  const guestSelect = document.getElementById('fdGuestCount');
  const dateInput = document.getElementById('fdPrefDate');
  const waBtn = document.getElementById('fdWhatsappPlan');
  const applyBtn = document.getElementById('fdApplyPlan');

  const buildBrief = () => {
    const guests = guestSelect ? guestSelect.value : '100-250';
    const prefDate = dateInput && dateInput.value ? dateInput.value : 'Flexible date';
    const feats = selectedFeatures.size ? Array.from(selectedFeatures).join(', ') : 'Full Family Day Package';
    return `Hi WildVadi, I'd like a Corporate Family Day proposal.\nGuests (Employees + Families): ${guests}\nPreferred Date: ${prefDate}\nHighlights: ${feats}`;
  };

  const renderPlanner = () => {
    const guests = guestSelect ? guestSelect.value : '100-250';
    if (summaryList) {
      summaryList.innerHTML = [
        `<li>👨‍👩‍👧‍👦 <strong>Group Size:</strong> ${guests} guests</li>`,
        ...Array.from(selectedFeatures).map((f) => `<li>✓ ${f}</li>`)
      ].join('');
    }
    if (waBtn) {
      waBtn.href = `https://wa.me/919599595678?text=${encodeURIComponent(buildBrief())}`;
    }
  };

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const feat = btn.dataset.feature;
      if (!feat) return;
      if (selectedFeatures.has(feat)) {
        selectedFeatures.delete(feat);
        btn.classList.remove('is-active');
      } else {
        selectedFeatures.add(feat);
        btn.classList.add('is-active');
      }
      renderPlanner();
    });
  });

  if (guestSelect) guestSelect.addEventListener('change', renderPlanner);
  if (dateInput) dateInput.addEventListener('change', renderPlanner);

  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const notes = document.getElementById('fdNotes');
      const formSize = document.getElementById('fdFormSize');
      const formDate = document.getElementById('fdFormDate');
      if (notes) notes.value = buildBrief();
      if (formSize && guestSelect) formSize.value = guestSelect.value;
      if (formDate && dateInput && dateInput.value) formDate.value = dateInput.value;
    });
  }

  renderPlanner();

  // 4. Bottom Enquiry Form
  const form = document.getElementById('fdEnquiryForm');
  const statusEl = document.getElementById('fdFormStatus');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const company = document.getElementById('fdCompany')?.value.trim() || '';
      const name = document.getElementById('fdContactName')?.value.trim() || '';
      const email = document.getElementById('fdEmail')?.value.trim() || '';
      const phone = document.getElementById('fdPhone')?.value.trim() || '';
      const size = document.getElementById('fdFormSize')?.value || '';
      const date = document.getElementById('fdFormDate')?.value || 'Flexible';
      const notes = document.getElementById('fdNotes')?.value.trim() || '';

      if (!company || !name || !email || !phone) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = 'Please fill in Company Name, Your Name, Work Email, and Phone Number.';
        }
        return;
      }

      const msg = [
        'Hi WildVadi Corporate Family Day Desk,',
        `Company: ${company}`,
        `Contact: ${name} (${phone}, ${email})`,
        `Guests: ${size}`,
        `Preferred Date: ${date}`,
        notes ? `Family Day Plan: ${notes}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = 'Opening WhatsApp with your Corporate Family Day brief...';
      }
      window.open(`https://wa.me/919599595678?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }
})();
