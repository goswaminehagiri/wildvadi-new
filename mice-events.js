(() => {
  const flows = {
    conference: {
      description: 'A balanced conference day with strategic sessions, energising breaks and a high-impact closing experience.',
      items: [
        ['09:00', 'Welcome & Registration', 'Check-in, coffee and a clear event journey.'],
        ['10:00', 'Keynote Session', 'Opening ideas in a focused, well-equipped hall.'],
        ['13:00', 'Lunch & Networking', 'Fresh dining with room for conversations.'],
        ['15:00', 'Team Experience', 'Adventure-led energy to refresh the room.'],
        ['17:30', 'Closing & Recognition', 'Celebrate outcomes with a memorable finale.']
      ]
    },
    incentive: {
      description: 'A reward-focused itinerary that mixes recognition, adventure and relaxed celebration.',
      items: [
        ['10:00', 'Welcome Celebration', 'A lively arrival with music and refreshments.'],
        ['11:00', 'Adventure Challenges', 'Curated activities for every confidence level.'],
        ['13:30', 'Incentive Lunch', 'A generous feast with time to reconnect.'],
        ['15:30', 'Recognition Ceremony', 'Celebrate achievement in an open-air setting.'],
        ['17:00', 'Sunset Finale', 'Music, photos and a memorable close.']
      ]
    },
    exhibition: {
      description: 'A flexible showcase flow with clear zones for demonstrations, networking and discovery.',
      items: [
        ['09:30', 'Exhibit Setup', 'Final checks across booths and demonstration zones.'],
        ['11:00', 'Opening Walkthrough', 'A guided introduction to the exhibition.'],
        ['13:00', 'Lunch & Business Meetings', 'Hosted dining and scheduled conversations.'],
        ['14:30', 'Live Demonstrations', 'Interactive showcases across the venue.'],
        ['17:00', 'Partner Networking', 'Close the day with relaxed conversations.']
      ]
    },
    offsite: {
      description: 'A leadership-focused day that creates room for clarity, alignment and stronger team bonds.',
      items: [
        ['09:30', 'Arrival & Coffee', 'A calm start with a clear agenda.'],
        ['10:00', 'Strategy Session', 'Focused discussion in an equipped indoor hall.'],
        ['13:00', 'Shared Lunch', 'Good food and informal team conversation.'],
        ['14:30', 'Collaborative Challenge', 'A practical team exercise outside the boardroom.'],
        ['17:00', 'Commitments & Close', 'Turn decisions into clear next steps.']
      ]
    },
    launch: {
      description: 'A theatrical launch flow designed to build anticipation and leave a lasting impression.',
      items: [
        ['10:00', 'Guest Arrival', 'Welcome zones, brand touchpoints and refreshments.'],
        ['11:30', 'Product Reveal', 'A staged launch with presentation and media moments.'],
        ['13:00', 'Experience Lunch', 'Dining designed around the brand story.'],
        ['14:30', 'Interactive Showcase', 'Hands-on experiences and demonstrations.'],
        ['17:00', 'Celebration Finale', 'Music, recognition and shareable moments.']
      ]
    }
  };

  const formatButtons = Array.from(document.querySelectorAll('[data-format]'));
  const description = document.getElementById('miceFlowDescription');
  const timeline = document.getElementById('miceTimeline');

  const renderFlow = (name) => {
    const flow = flows[name];
    if (!flow || !timeline) return;
    formatButtons.forEach((button) => {
      const active = button.dataset.format === name;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    if (description) description.textContent = flow.description;
    timeline.innerHTML = flow.items.map(([time, title, text]) =>
      `<article><span>${time}</span><strong>${title}</strong><p>${text}</p></article>`
    ).join('');
  };

  formatButtons.forEach((button) => button.addEventListener('click', () => renderFlow(button.dataset.format)));

  const form = document.getElementById('miceEnquiryForm');
  const status = document.getElementById('miceFormStatus');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();

    if (!name || !email || !phone) {
      status.hidden = false;
      status.className = 'mice-form-status is-error';
      status.textContent = 'Please add your name, work email and phone number.';
      return;
    }

    status.hidden = false;
    status.className = 'mice-form-status is-success';
    status.textContent = `Thank you, ${name}. Our business events desk will contact you with a tailored proposal.`;
    form.reset();
  });

  const miceWhatsappBtn = document.getElementById('miceWhatsappBtn');
  miceWhatsappBtn?.addEventListener('click', () => {
    if (!form) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const company = String(data.get('company') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const eventType = String(data.get('event') || '').trim();
    const guests = String(data.get('guests') || '').trim();
    const brief = String(data.get('brief') || '').trim();

    if (!name || !email || !phone) {
      status.hidden = false;
      status.className = 'mice-form-status is-error';
      status.textContent = 'Please add your name, work email and phone number.';
      return;
    }

    const msg = [
      'Hi WildVadi Business Events Desk,',
      `Name: ${name}`,
      company ? `Company: ${company}` : '',
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Format: ${eventType}`,
      `Guests: ${guests}`,
      brief ? `Brief: ${brief}` : ''
    ].filter(Boolean).join('\n');

    status.hidden = false;
    status.className = 'mice-form-status is-success';
    status.textContent = 'Opening WhatsApp with your MICE proposal brief...';
    window.open(`https://wa.me/919599595678?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });
})();
