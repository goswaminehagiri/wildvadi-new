/* =========================================================
   WILDVADI TEAM BUILDING - INTERACTIVE BUILDER & FILTERS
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

  // 2. Interactive Team Day Blueprint Builder
  const goalPresets = {
    bonding: {
      label: 'Bonding & Energy',
      formats: ['Team Challenges', 'Precision & Coordination', 'Fun Engagement & Finale']
    },
    adrenaline: {
      label: 'High-Adrenaline Grit',
      formats: ['Adventure Challenges', 'Competitive Arena', 'Fun Engagement & Finale']
    },
    tournament: {
      label: 'Tournament & Rivalry',
      formats: ['Sports Events', 'Competitive Arena', 'Team Challenges']
    },
    allround: {
      label: 'All-Round Offsite',
      formats: ['Team Challenges', 'Adventure Challenges', 'Sports Events', 'Fun Engagement & Finale']
    }
  };

  let activeGoal = 'allround';
  let selectedFormats = [...goalPresets.allround.formats];

  const goalButtons = document.querySelectorAll('.tb-goal-btn[data-goal]');
  const addButtons = document.querySelectorAll('.tb-add-btn[data-format]');
  const trayEl = document.getElementById('tbSelectedTray');
  const timelineEl = document.getElementById('tbTimeline');
  const badgeEl = document.getElementById('tbPreviewBadge');
  const sizeSelect = document.getElementById('tbTeamSize');
  const dateInput = document.getElementById('tbDate');
  const whatsappBtn = document.getElementById('tbWhatsappPlan');
  const applyFormBtn = document.getElementById('tbApplyToForm');

  const syncAddButtons = () => {
    addButtons.forEach((btn) => {
      const name = btn.dataset.format;
      const active = selectedFormats.includes(name);
      btn.classList.toggle('is-selected', active);
      btn.textContent = active ? '✓ Added to Plan' : '+ Add to Blueprint';
    });
  };

  const renderTray = () => {
    if (!trayEl) return;
    if (selectedFormats.length === 0) {
      trayEl.innerHTML = '<span style="color: rgba(255,255,255,0.65); font-size: 0.85rem;">Pick at least one format above to build your schedule.</span>';
      return;
    }
    trayEl.innerHTML = selectedFormats
      .map(
        (item) => `
          <span class="tb-tray-chip">
            ${item}
            <button type="button" data-remove="${item}" aria-label="Remove ${item}">&times;</button>
          </span>`
      )
      .join('');

    trayEl.querySelectorAll('button[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.remove;
        selectedFormats = selectedFormats.filter((f) => f !== name);
        renderAll();
      });
    });
  };

  const renderTimeline = () => {
    if (!timelineEl) return;
    const morning = selectedFormats.slice(0, 2).join(' + ') || 'Icebreakers & Team Challenges';
    const afternoon = selectedFormats.slice(2).join(' + ') || 'Sports Tournaments & Rain Dance Finale';
    const teamSize = sizeSelect ? sizeSelect.value : '50-100';

    if (badgeEl) {
      badgeEl.textContent = `${selectedFormats.length} Format${selectedFormats.length === 1 ? '' : 's'} · ${teamSize} Guests`;
    }

    timelineEl.innerHTML = `
      <li>
        <time>09:30 AM</time>
        <div>
          <strong>Arrival, Squad Badges &amp; Breakfast</strong>
          <span>Check-in at Culinary Safari for breakfast (09:30–11:30 AM) &amp; marshal briefing.</span>
        </div>
      </li>
      <li>
        <time>10:30 AM</time>
        <div>
          <strong>Morning Hosted Heats: ${morning}</strong>
          <span>Rotating squad circuits with timed scoring and dedicated WildVadi marshals.</span>
        </div>
      </li>
      <li>
        <time>01:00 PM</time>
        <div>
          <strong>Culinary Safari Lunch &amp; Live Counters</strong>
          <span>Refuel together with North Indian buffet (01:00–03:00 PM) &amp; live snacks.</span>
        </div>
      </li>
      <li>
        <time>02:30 PM</time>
        <div>
          <strong>Afternoon Showdown: ${afternoon}</strong>
          <span>Final brackets, Splash Zone / Rain Dance cooldown, and hosted trophy &amp; scoreboard awards.</span>
        </div>
      </li>
    `;
  };

  const buildSummaryText = () => {
    const goalLabel = goalPresets[activeGoal]?.label || 'Custom Team Day';
    const teamSize = sizeSelect ? sizeSelect.value : '50-100';
    const prefDate = dateInput && dateInput.value ? dateInput.value : 'Flexible date';
    const formatsList = selectedFormats.length ? selectedFormats.join(', ') : 'Custom mix';
    return `Hi WildVadi, I'd like a structured Team Building proposal.\nGoal: ${goalLabel}\nTeam Size: ${teamSize} guests\nPreferred Date: ${prefDate}\nFormats: ${formatsList}`;
  };

  const syncWhatsAppLink = () => {
    if (!whatsappBtn) return;
    whatsappBtn.href = `https://wa.me/919599595678?text=${encodeURIComponent(buildSummaryText())}`;
  };

  const renderAll = () => {
    syncAddButtons();
    renderTray();
    renderTimeline();
    syncWhatsAppLink();
  };

  goalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const goal = btn.dataset.goal;
      if (!goalPresets[goal]) return;
      activeGoal = goal;
      goalButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      selectedFormats = [...goalPresets[goal].formats];
      renderAll();
    });
  });

  addButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.format;
      if (!name) return;
      if (selectedFormats.includes(name)) {
        selectedFormats = selectedFormats.filter((f) => f !== name);
      } else {
        selectedFormats.push(name);
      }
      renderAll();
    });
  });

  if (sizeSelect) sizeSelect.addEventListener('change', renderAll);
  if (dateInput) dateInput.addEventListener('change', syncWhatsAppLink);

  if (applyFormBtn) {
    applyFormBtn.addEventListener('click', () => {
      const notes = document.getElementById('tbNotes');
      const formTeamSize = document.getElementById('tbFormTeamSize');
      const formDate = document.getElementById('tbFormDate');
      if (notes) notes.value = buildSummaryText();
      if (formTeamSize && sizeSelect) formTeamSize.value = sizeSelect.value;
      if (formDate && dateInput && dateInput.value) formDate.value = dateInput.value;
    });
  }

  renderAll();

  // 4. Bottom Team Building Enquiry Form
  const form = document.getElementById('tbEnquiryForm');
  const statusEl = document.getElementById('tbFormStatus');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const company = document.getElementById('tbCompany')?.value.trim() || '';
      const name = document.getElementById('tbContactName')?.value.trim() || '';
      const email = document.getElementById('tbEmail')?.value.trim() || '';
      const phone = document.getElementById('tbPhone')?.value.trim() || '';
      const size = document.getElementById('tbFormTeamSize')?.value || '';
      const date = document.getElementById('tbFormDate')?.value || 'Flexible';
      const notes = document.getElementById('tbNotes')?.value.trim() || '';

      if (!company || !name || !email || !phone) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = 'Please fill in Company Name, Your Name, Work Email, and Phone Number.';
        }
        return;
      }

      const message = [
        'Hi WildVadi Team Building Desk,',
        `Company: ${company}`,
        `Contact: ${name} (${phone}, ${email})`,
        `Team Size: ${size} guests`,
        `Preferred Date: ${date}`,
        notes ? `Plan / Notes: ${notes}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = 'Opening WhatsApp with your structured team-building brief...';
      }
      window.open(`https://wa.me/919599595678?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  }
})();
