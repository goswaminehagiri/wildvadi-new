(() => {
  const section = document.querySelector('.wild-booking-section');
  if (!section) return;

  const panels = Array.from(section.querySelectorAll('[data-booking-panel]'));
  const navSteps = Array.from(section.querySelectorAll('[data-step-nav]'));
  const visitDate = document.getElementById('visitDate');
  const heroVisitDate = document.getElementById('heroVisitDate');
  const adultOutput = document.getElementById('adultQty');
  const childOutput = document.getElementById('childQty');
  const mealAddOn = document.getElementById('mealAddOn');
  const nextButton = document.getElementById('bookingNext');
  const backButton = document.getElementById('bookingBack');
  const stepLabel = document.getElementById('bookingStepLabel');
  const summaryDate = document.getElementById('summaryDate');
  const summaryVisitors = document.getElementById('summaryVisitors');
  const summaryPass = document.getElementById('summaryPass');
  const summaryMeal = document.getElementById('summaryMeal');
  const status = document.getElementById('ticketCartStatus');

  let currentStep = 1;
  let adults = 2;
  let children = 1;
  let calendarMonth = new Date();

  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  visitDate.min = today;
  if (heroVisitDate) heroVisitDate.min = today;
  if (!visitDate.value) visitDate.value = '2026-12-26' >= today ? '2026-12-26' : today;

  const calendarDays = document.getElementById('calendarDays');
  const calendarMonthLabel = document.getElementById('calendarMonth');
  const selectedDateLabel = document.getElementById('selectedDateLabel');

  const formatDate = (value) => {
    if (!value) return 'Not selected';
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime())
      ? value
      : new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
  };

  const toDateKey = (date) => {
    const offsetDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return offsetDate.toISOString().slice(0, 10);
  };

  const renderCalendar = () => {
    if (!calendarDays || !calendarMonthLabel) return;
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    calendarMonthLabel.textContent = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(calendarMonth);
    calendarDays.innerHTML = '';
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let i = 0; i < firstDay; i++) {
      calendarDays.insertAdjacentHTML('beforeend', '<span class="ticket-calendar__empty"></span>');
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const key = toDateKey(date);
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = String(day);
      button.dataset.date = key;
      button.disabled = key < today;
      button.classList.toggle('is-selected', key === visitDate.value);
      button.addEventListener('click', () => {
        visitDate.value = key;
        if (heroVisitDate) heroVisitDate.value = key;
        if (selectedDateLabel) selectedDateLabel.textContent = formatDate(key);
        updateSummary();
        renderCalendar();
      });
      calendarDays.appendChild(button);
    }
  };

  if (visitDate.value) {
    const initialDate = new Date(`${visitDate.value}T00:00:00`);
    calendarMonth = new Date(initialDate.getFullYear(), initialDate.getMonth(), 1);
  }
  document.getElementById('calendarPrev')?.addEventListener('click', () => {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
    renderCalendar();
  });
  document.getElementById('calendarNext')?.addEventListener('click', () => {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
    renderCalendar();
  });
  if (selectedDateLabel) selectedDateLabel.textContent = formatDate(visitDate.value);
  renderCalendar();

  const selectedPass = () => {
    return section.querySelector('input[name="selectedPass"]:checked')?.value || 'Not selected';
  };

  const updateSummary = () => {
    if (summaryDate) summaryDate.textContent = formatDate(visitDate.value);
    if (summaryVisitors) summaryVisitors.textContent = String(adults + children);
    if (summaryPass) summaryPass.textContent = selectedPass();
    if (summaryMeal) summaryMeal.textContent = mealAddOn.checked ? 'Selected' : 'Not selected';
    const reviewDate = document.getElementById('reviewDate');
    const reviewVisitors = document.getElementById('reviewVisitors');
    const reviewPass = document.getElementById('reviewPass');
    const reviewMeal = document.getElementById('reviewMeal');
    if (reviewDate) reviewDate.textContent = formatDate(visitDate.value);
    if (reviewVisitors) reviewVisitors.textContent = String(adults + children);
    if (reviewPass) reviewPass.textContent = selectedPass();
    if (reviewMeal) reviewMeal.textContent = mealAddOn.checked ? 'Selected' : 'Not selected';
  };

  const showStep = (step) => {
    currentStep = Math.max(1, Math.min(4, step));
    panels.forEach((panel) => panel.classList.toggle('is-active', Number(panel.dataset.bookingPanel) === currentStep));
    navSteps.forEach((item) => {
      const itemStep = Number(item.dataset.stepNav);
      item.classList.toggle('is-active', itemStep === currentStep);
      item.classList.toggle('is-complete', itemStep < currentStep);
    });
    stepLabel.textContent = `Step ${currentStep} of 4`;
    backButton.hidden = currentStep === 1;
    nextButton.textContent = [
      'Continue to Choose Pass →',
      'Continue to Add Extras →',
      'Continue to Checkout →',
      'Review booking on this page →'
    ][currentStep - 1];
  };

  const syncGuestOutputs = () => {
    adultOutput.textContent = String(adults);
    childOutput.textContent = String(children);
    updateSummary();
  };

  section.querySelectorAll('[data-guest-step]').forEach((button) => {
    button.addEventListener('click', () => {
      const [type, change] = button.dataset.guestStep.split(':');
      const amount = Number(change);
      if (type === 'adult') adults = Math.max(0, Math.min(99, adults + amount));
      if (type === 'child') children = Math.max(0, Math.min(99, children + amount));
      syncGuestOutputs();
    });
  });

  section.querySelectorAll('[data-party-option]').forEach((option) => {
    option.addEventListener('change', () => {
      const partyCounts = {
        solo: [1, 0],
        couple: [2, 0],
        family: [2, 1],
        group: [10, 0]
      };
      [adults, children] = partyCounts[option.dataset.partyOption] || [adults, children];
      syncGuestOutputs();

      const partyOffers = {
        solo: ['Solo explorer offer', 'A simple pass for one guest.'],
        couple: ['Couple day offer', 'Plan a shared day for two adults.'],
        family: ['Family day bundle', 'Explore passes designed for families.'],
        group: ['Group booking offer', 'Special arrangements for larger groups.']
      };
      const [offerTitle, offerText] = partyOffers[option.dataset.partyOption] || partyOffers.family;
      const titleElement = document.getElementById('partyOfferTitle');
      const textElement = document.getElementById('partyOfferText');
      if (titleElement) titleElement.textContent = offerTitle;
      if (textElement) textElement.textContent = offerText;
    });
  });

  visitDate.addEventListener('change', () => {
    if (heroVisitDate) heroVisitDate.value = visitDate.value;
    updateSummary();
  });

  if (heroVisitDate) {
    heroVisitDate.value = visitDate.value;
    heroVisitDate.addEventListener('change', () => {
      visitDate.value = heroVisitDate.value;
      updateSummary();
    });
  }

  section.querySelectorAll('input[name="selectedPass"]').forEach((radio) => {
    radio.addEventListener('change', updateSummary);
  });
  mealAddOn.addEventListener('change', updateSummary);

  nextButton.addEventListener('click', () => {
    if (currentStep === 1 && !visitDate.value) {
      status.textContent = 'Choose a visit date to continue.';
      visitDate.focus();
      return;
    }
    status.textContent = '';
    if (currentStep === 4) {
      status.textContent = 'Your booking is complete in this page preview.';
      return;
    }
    if (currentStep < 4) showStep(currentStep + 1);
  });

  document.getElementById('ticketBookNow')?.addEventListener('click', () => {
    status.textContent = 'Razorpay payment gateway is not configured yet. Add the Razorpay key_id and secure order API to enable checkout.';
  });

  backButton.addEventListener('click', () => showStep(currentStep - 1));
  navSteps.forEach((item) => {
    item.addEventListener('click', () => showStep(Number(item.dataset.stepNav)));
  });

  syncGuestOutputs();
  updateSummary();
  showStep(1);

  const parkZones = {
    adventure: {
      number: 'Zone 01',
      name: 'Adventure Zone',
      description: 'Outdoor thrills and high-energy experiences for guests seeking an added rush.',
      pass: 'Explorer and All-Day concepts'
    },
    family: {
      number: 'Zone 02',
      name: 'Family Zone',
      description: 'Shared experiences designed for groups and families visiting together.',
      pass: 'Family and All-Day concepts'
    },
    kids: {
      number: 'Zone 03',
      name: "Kids' Zone",
      description: 'Colourful play and creative experiences designed for younger adventurers.',
      pass: 'Little Explorer and family concepts'
    },
    dining: {
      number: 'Zone 04',
      name: 'Culinary Safari',
      description: 'Breakfast, lunch and meal experiences to keep every part of the day energised.',
      pass: 'Optional meal add-ons and All-Day concept'
    },
    group: {
      number: 'Zone 05',
      name: 'Group Pavilion',
      description: 'Celebration, school and larger-group arrangements with coordinated experiences.',
      pass: 'Group packages; pass eligibility varies'
    }
  };

  document.querySelectorAll('[data-zone]').forEach((zone) => {
    zone.addEventListener('click', () => {
      document.querySelectorAll('[data-zone]').forEach((item) => item.classList.toggle('is-active', item === zone));
      const details = parkZones[zone.dataset.zone];
      if (!details) return;
      document.getElementById('parkZoneNumber').textContent = details.number;
      document.getElementById('parkZoneName').textContent = details.name;
      document.getElementById('parkZoneDescription').textContent = details.description;
      document.getElementById('parkZonePass').textContent = details.pass;
    });
  });
})();
