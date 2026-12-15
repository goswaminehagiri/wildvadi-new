(() => {
  const assetPath = 'assets/Photo%20Clips%20-20261211T060533Z-1-001/';
  const zones = {
    'catch-the-sky': {
      title: 'Catch the Sky',
      category: 'Thrills',
      intro: 'Climb higher, move with confidence and take in the park from above.',
      description: 'Catch the Sky brings elevated ropes, balance challenges and high-energy adventures together in one unforgettable zone.',
      experience: 'High ropes & sky activities',
      audience: 'Teens & adults',
      number: '01',
      image: `${assetPath}IMG-20260922-WA0080.jpg`,
      highlights: ['Elevated ropes', 'Balance challenges', 'Open-sky views']
    },
    'jungle-safari': {
      title: 'Jungle Safari',
      category: 'Nature',
      intro: 'Ride into a green escape filled with discovery and playful surprises.',
      description: 'Slow down for a guided park adventure through leafy trails and nature-inspired scenes made for curious explorers.',
      experience: 'Mini safari ride',
      audience: 'Families & children',
      number: '02',
      image: `${assetPath}IMG-20260922-WA0081.jpg`,
      highlights: ['Nature trail', 'Safari ride', 'Photo moments']
    },
    'fun-under-the-sun': {
      title: 'Fun Under the Sun',
      category: 'Family',
      intro: 'An easy-going outdoor playground for shared laughs and active fun.',
      description: 'Enjoy open-air games and colourful play experiences that give every age a reason to join in.',
      experience: 'Outdoor games',
      audience: 'Families & groups',
      number: '03',
      image: `${assetPath}IMG-20261027-WA0043.jpg`,
      highlights: ['Outdoor play', 'Group games', 'All-age fun']
    },
    'wicket-box': {
      title: 'Wicket Box',
      category: 'Sports',
      intro: 'Step up to the crease and bring your best batting energy.',
      description: 'A lively cricket challenge for friends, classmates and teams looking for a friendly competition.',
      experience: 'Cricket challenge',
      audience: 'Friends & teams',
      number: '04',
      image: `${assetPath}IMG-20261027-WA0049.jpg`,
      highlights: ['Batting challenge', 'Team play', 'Quick rounds']
    },
    'volleyball': {
      title: 'Volley Ball',
      category: 'Sports',
      intro: 'Serve, set and spike your way through a spirited match.',
      description: 'Bring your crew together for a relaxed outdoor volleyball session with plenty of room for team energy.',
      experience: 'Outdoor volleyball',
      audience: 'Friends & groups',
      number: '05',
      image: `${assetPath}IMG-20261027-WA0049.jpg`,
      highlights: ['Outdoor court', 'Team matches', 'Active breaks']
    },
    'do-or-dye': {
      title: 'Do or Dye',
      category: 'Thrills',
      intro: 'Plan your move, work as a team and take on a colourful paintball challenge.',
      description: 'Do or Dye combines tactical games, teamwork and energetic outdoor play in a memorable battle arena.',
      experience: 'Paintball arena',
      audience: 'Teams & thrill seekers',
      number: '06',
      image: `${assetPath}IMG-20261010-WA0030.jpg`,
      highlights: ['Paintball battles', 'Tactical teamwork', 'Group challenges']
    },
    'challenge-zone': {
      title: 'Challenge Zone',
      category: 'Thrills',
      intro: 'Test your balance, courage and coordination across playful challenges.',
      description: 'A high-energy zone for groups that want to compete, cheer and discover what they can accomplish together.',
      experience: 'Adventure challenges',
      audience: 'Groups & teens',
      number: '07',
      image: `${assetPath}IMG-20260922-WA0080.jpg`,
      highlights: ['Skill challenges', 'Group competition', 'Adventure games']
    },
    'culinary-safari': {
      title: 'Culinary Safari',
      category: 'Family',
      intro: 'Recharge with flavour and make room for the next adventure.',
      description: 'Take a delicious pause with fresh park meals and relaxed dining spaces designed for families and groups.',
      experience: 'Food & refreshments',
      audience: 'Everyone',
      number: '08',
      image: `${assetPath}IMG-20261003-WA0077.jpg`,
      highlights: ['Fresh meals', 'Group dining', 'Relaxed breaks']
    },
    'bazaar-of-wonders': {
      title: 'Bazaar of Wonders',
      category: 'Family',
      intro: 'Explore colourful corners, cheerful details and memorable park finds.',
      description: 'A playful stop for browsing, discovering little surprises and adding a bright moment to your WildVadi day.',
      experience: 'Park marketplace',
      audience: 'Families & friends',
      number: '09',
      image: `${assetPath}IMG-20260208-WA0019.jpg`,
      highlights: ['Colourful discoveries', 'Photo spots', 'Park souvenirs']
    },
    'tiny-tots-kingdom': {
      title: 'Tiny Tots Kingdom',
      category: 'Family',
      intro: 'A joyful, age-friendly playground made for little explorers.',
      description: 'Tiny Tots Kingdom offers playful activities and a welcoming space for children to move, imagine and have fun.',
      experience: 'Kids play zone',
      audience: 'Young children',
      number: '10',
      image: `${assetPath}IMG-20260129-WA0010.jpg`,
      highlights: ['Child-friendly play', 'Safe exploration', 'Imagination games']
    },
    'mini-safari': {
      title: 'Mini Safari',
      category: 'Nature',
      intro: 'A short, cheerful journey through the park’s natural side.',
      description: 'Mini Safari is a relaxed ride for younger visitors and families who want a gentle nature-focused adventure.',
      experience: 'Family safari ride',
      audience: 'Children & families',
      number: '11',
      image: `${assetPath}IMG-20260922-WA0081.jpg`,
      highlights: ['Gentle ride', 'Nature views', 'Family fun']
    },
    'splash-zone': {
      title: 'Splash Zone',
      category: 'Family',
      intro: 'Cool off, splash around and turn up the energy.',
      description: 'Splash Zone is the park’s refreshing escape with water play, lively surroundings and plenty of family fun.',
      experience: 'Water play',
      audience: 'Families & all ages',
      number: '12',
      image: `${assetPath}IMG-20260705-WA0026.jpg`,
      highlights: ['Water play', 'Cooling breaks', 'Family activities']
    }
  };

  const params = new URLSearchParams(window.location.search);
  const zone = zones[params.get('zone')] || zones['catch-the-sky'];
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  document.title = `${zone.title} | WildVadi`;
  setText('zoneDetailCategory', `${zone.category} · Zone ${zone.number}`);
  setText('zoneDetailTitle', zone.title);
  setText('zoneDetailIntro', zone.intro);
  setText('zoneDetailHeading', `Discover ${zone.title}.`);
  setText('zoneDetailDescription', zone.description);
  setText('zoneDetailExperience', zone.experience);
  setText('zoneDetailAudience', zone.audience);
  setText('zoneDetailNumber', `${zone.number} / 12`);

  const image = document.getElementById('zoneDetailImage');
  if (image) {
    image.src = zone.image;
    image.alt = `${zone.title} at WildVadi`;
  }

  const highlights = document.getElementById('zoneDetailHighlights');
  if (highlights) {
    highlights.innerHTML = zone.highlights
      .map((highlight, index) => `<article><span>0${index + 1}</span><h3>${highlight}</h3></article>`)
      .join('');
  }
})();
