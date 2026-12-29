/* ==========================================================================
   NexHack 2026 — Interactive Application Logic (Vanilla ES6+ JavaScript)
   Key Concepts Demonstrated:
   - DOM Selection, Manipulation & Event Delegation
   - Array Methods (filter, sort, map, some, find)
   - WAI-ARIA Tabbed Navigation & Keyboard Accessibility
   - Real-Time Countdown Timer with setInterval()
   - Regular Expression (Regex) Form Validation & Inline Feedback
   - Safe Client-Side Persistence with Web Storage API (localStorage)
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. CONFIGURATION & APPLICATION DATA
   -------------------------------------------------------------------------- */

// localStorage keys namespaced to avoid collisions with other projects
const STORAGE_KEYS = {
  theme: 'nexhack-theme',
  savedEvents: 'nexhack-saved-events',
  registrations: 'nexhack-registrations',
};

// Target Hackathon Kickoff Timestamp (ISO 8601 with IST timezone offset)
const HACKATHON_START = new Date('2027-01-15T09:00:00+05:30');

// Events & Workshops catalog rendered inside the Explorer Grid
const EVENTS_DATA = [
  {
    id: 'evt-flagship-hack',
    title: '36-Hour Flagship Hackathon',
    category: 'Hackathon',
    difficulty: 'Intermediate',
    teamSize: '2–4 Members',
    prizePool: '₹1,00,000',
    description:
      'Design, build, and pitch a production-ready prototype solving real campus, civic, or sustainability problems.',
    venue: 'Main Innovation Hall',
  },
  {
    id: 'evt-greentech',
    title: 'GreenTech Product Buildathon',
    category: 'Hackathon',
    difficulty: 'Beginner–Int',
    teamSize: '2–4 Members',
    prizePool: '₹35,000',
    description:
      'Rapid climate-tech sprint focused on smart energy tracking, waste reduction, and open environmental data.',
    venue: 'Block C Auditorium',
  },
  {
    id: 'evt-zeroday-ctf',
    title: 'ZeroDay Jeopardy CTF',
    category: 'CTF / Security',
    difficulty: 'Advanced',
    teamSize: '1–3 Members',
    prizePool: '₹50,000',
    description:
      'Capture flags across web exploitation, cryptography, forensics, OSINT, and binary pwn challenges.',
    venue: 'Cyber Security Lab 204',
  },
  {
    id: 'evt-rev-eng',
    title: 'Reverse Engineering & Pwn Lab',
    category: 'CTF / Security',
    difficulty: 'Intermediate',
    teamSize: 'Individual',
    prizePool: 'Cert + Kits',
    description:
      'Hands-on workshop covering ELF binary analysis, stack frames, memory debugging, and safe exploit mitigation.',
    venue: 'Systems Lab 108',
  },
  {
    id: 'evt-frontend-sprint',
    title: 'Next-Gen Frontend Sprint',
    category: 'Web Dev',
    difficulty: 'Beginner–Int',
    teamSize: '1–2 Members',
    prizePool: '₹30,000',
    description:
      'Craft an accessible, blazing-fast responsive web app under strict Core Web Vitals and UX judging criteria.',
    venue: 'Web Studio 302',
  },
  {
    id: 'evt-api-jam',
    title: 'Full-Stack API Architecture Jam',
    category: 'Web Dev',
    difficulty: 'Advanced',
    teamSize: '1–3 Members',
    prizePool: '₹10,000 + Credits',
    description:
      'Architect resilient REST endpoints with authentication, rate limiting, caching, and automated tests.',
    venue: 'Cloud Compute Lab',
  },
  {
    id: 'evt-genai-rag',
    title: 'Generative AI & RAG Lab',
    category: 'AI & Cloud',
    difficulty: 'Intermediate',
    teamSize: '1–2 Members',
    prizePool: '₹25,000',
    description:
      'Build grounded retrieval-augmented assistants with vector indexing, prompt safety, and evaluation harnesses.',
    venue: 'AI Research Center',
  },
  {
    id: 'evt-cloud-devops',
    title: 'Cloud-Native DevOps Workshop',
    category: 'AI & Cloud',
    difficulty: 'Beginner',
    teamSize: 'Individual',
    prizePool: 'Cert + Swag',
    description:
      'Learn containerization, CI/CD pipelines, observability dashboards, and zero-downtime deployment patterns.',
    venue: 'Seminar Hall B',
  },
];

// Schedule data organized by day key for the accessible tabbed timeline
const SCHEDULE_DATA = {
  day1: [
    {
      time: '08:30 – 09:15',
      category: 'Hackathon',
      title: 'Team Check-In & Badge Distribution',
      description: 'Verify college IDs, collect NexHack swag kits, and test lab network access.',
      speaker: 'Organizing Committee',
      venue: 'Innovation Block Lobby',
    },
    {
      time: '09:30 – 10:30',
      category: 'AI & Cloud',
      title: 'Opening Keynote: Shipping Reliable AI Systems',
      description: 'Practical lessons on taking LLM prototypes from notebook demos to production scale.',
      speaker: 'Dr. Meera Krishnan · Principal Architect',
      venue: 'Main Auditorium',
    },
    {
      time: '11:00 – 13:00',
      category: 'CTF / Security',
      title: 'ZeroDay CTF Kickoff & Wave 1 Release',
      description: 'Initial set of web, crypto, and forensics challenges go live on the campus arena.',
      speaker: 'SecOps Student Guild',
      venue: 'Cyber Security Lab 204',
    },
    {
      time: '14:00 – 16:00',
      category: 'Web Dev',
      title: 'Workshop: Modern CSS Layout & Web Accessibility',
      description: 'Live coding session covering CSS Grid, custom properties, ARIA patterns, and CWV tuning.',
      speaker: 'Rohan Deshmukh · Staff UI Engineer',
      venue: 'Web Studio 302',
    },
    {
      time: '16:30 – 18:00',
      category: 'Hackathon',
      title: 'Problem Statements Reveal & Hacking Begins',
      description: 'Track leads unveil sponsor challenges; teams lock in scopes and initialize repositories.',
      speaker: 'Track Chairs & Mentors',
      venue: 'Main Innovation Hall',
    },
    {
      time: '21:00 – 22:30',
      category: 'AI & Cloud',
      title: 'Mentor Checkpoint #1 & Midnight Fuel',
      description: 'Rapid architecture reviews with alumni engineers plus coffee and snacks.',
      speaker: 'Industry Mentor Panel',
      venue: 'Innovation Hall Floor',
    },
  ],
  day2: [
    {
      time: '08:00 – 09:30',
      category: 'Hackathon',
      title: 'Code Freeze Warning & Demo Rehearsals',
      description: 'Verify deployment links, prepare backup recordings, and polish 3-minute pitch decks.',
      speaker: 'Track Volunteers',
      venue: 'Main Innovation Hall',
    },
    {
      time: '10:00 – 12:00',
      category: 'CTF / Security',
      title: 'ZeroDay Final Wave & Dynamic Flag Freeze',
      description: 'Final boss binary exploitation challenges unlock; scoreboard freezes at 11:45 AM.',
      speaker: 'SecOps Student Guild',
      venue: 'Cyber Security Lab 204',
    },
    {
      time: '12:00 – 13:30',
      category: 'Web Dev',
      title: 'Frontend Sprint & API Jam Live Evaluations',
      description: 'Judges inspect Lighthouse performance, responsiveness, and API resilience live.',
      speaker: 'Engineering Jury',
      venue: 'Web Studio 302',
    },
    {
      time: '14:00 – 16:00',
      category: 'Hackathon',
      title: 'Grand Finale Stage Pitches (Top 10 Teams)',
      description: 'Finalist squads present live demos followed by rapid-fire technical Q&A from judges.',
      speaker: 'Grand Jury Panel',
      venue: 'Main Auditorium',
    },
    {
      time: '16:30 – 17:30',
      category: 'AI & Cloud',
      title: 'Closing Ceremony, Prize Distribution & Group Photo',
      description: 'Awarding ₹2.5 Lakhs in prizes, internship fast-tracks, certificates, and trophies.',
      speaker: 'Dean of Computing & Sponsors',
      venue: 'Main Auditorium',
    },
  ],
};

// Initial scoreboard dataset (demonstrating array filtering & sorting)
const SCOREBOARD_DATA = [
  { team: 'NullPointers', college: 'NIT Surathkal', track: 'CTF / Security', solved: '14 / 15 Flags', points: 4850 },
  { team: 'QuantumCraft', college: 'IIIT Hyderabad', track: 'Hackathon', solved: '5 / 5 Sprints', points: 4620 },
  { team: 'ByteBandits', college: 'VIT Vellore', track: 'CTF / Security', solved: '13 / 15 Flags', points: 4410 },
  { team: 'CloudSurfers', college: 'BITS Pilani', track: 'AI & Cloud', solved: '4 / 5 Benchmarks', points: 4180 },
  { team: 'PixelForge', college: 'RV College of Engg', track: 'Web Dev', solved: '5 / 5 Audits', points: 3940 },
  { team: 'CipherMinds', college: 'IIT Madras', track: 'CTF / Security', solved: '11 / 15 Flags', points: 3780 },
  { team: 'NeuroStack', college: 'PSG Tech', track: 'AI & Cloud', solved: '4 / 5 Benchmarks', points: 3560 },
  { team: 'SyntaxSquad', college: 'SRM Institute', track: 'Web Dev', solved: '4 / 5 Audits', points: 3290 },
  { team: 'GreenPulse', college: 'SSN College', track: 'Hackathon', solved: '4 / 5 Sprints', points: 3120 },
  { team: 'KernelPanic', college: 'COEP Pune', track: 'CTF / Security', solved: '9 / 15 Flags', points: 2840 },
];

// CSS badge helper mapping category labels to style classes
const CATEGORY_CLASS_MAP = {
  Hackathon: 'cat-hackathon',
  'CTF / Security': 'cat-ctf',
  'Web Dev': 'cat-web',
  'AI & Cloud': 'cat-ai',
};

// Application State
const state = {
  activeCategory: 'All',
  savedEventIds: [],
  activeDay: 'day1',
  searchQuery: '',
  boardTrack: 'All',
  sortOrder: 'desc', // 'desc' (High -> Low) or 'asc' (Low -> High)
  registrations: [],
};

/* --------------------------------------------------------------------------
   2. SAFE LOCALSTORAGE HELPERS
   Wraps Web Storage calls in try/catch to handle private browsing or quotas.
   -------------------------------------------------------------------------- */
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast('Storage is unavailable in this browser session.');
  }
}

/* --------------------------------------------------------------------------
   3. DOM ELEMENT REFERENCES
   Cached once at startup to avoid repeated DOM lookups.
   -------------------------------------------------------------------------- */
const els = {
  html: document.documentElement,
  header: document.getElementById('site-header'),
  navLinks: document.getElementById('nav-links'),
  menuToggle: document.getElementById('menu-toggle'),
  themeToggle: document.getElementById('theme-toggle'),

  savedCountBadge: document.getElementById('saved-count'),
  openSavedBtn: document.getElementById('open-saved-btn'),
  savedDialog: document.getElementById('saved-dialog'),
  closeSavedBtn: document.getElementById('close-saved-btn'),
  doneSavedBtn: document.getElementById('done-saved-btn'),
  clearSavedBtn: document.getElementById('clear-saved-btn'),
  savedEventsList: document.getElementById('saved-events-list'),

  cdDays: document.getElementById('cd-days'),
  cdHours: document.getElementById('cd-hours'),
  cdMinutes: document.getElementById('cd-minutes'),
  cdSeconds: document.getElementById('cd-seconds'),
  cdLabel: document.getElementById('countdown-label'),
  cdLiveMsg: document.getElementById('countdown-live-msg'),

  filterContainer: document.getElementById('event-filters'),
  eventsStatus: document.getElementById('events-status'),
  eventsGrid: document.getElementById('events-grid'),

  tabButtons: Array.from(document.querySelectorAll('.schedule-tabs [role="tab"]')),
  panelDay1: document.getElementById('panel-day1'),
  panelDay2: document.getElementById('panel-day2'),

  boardSearch: document.getElementById('leaderboard-search'),
  boardTrackFilter: document.getElementById('leaderboard-track-filter'),
  sortPointsBtn: document.getElementById('sort-points-btn'),
  sortIndicator: document.getElementById('sort-indicator'),
  thPoints: document.getElementById('th-points'),
  scoreboardBody: document.getElementById('scoreboard-body'),
  scoreboardStatus: document.getElementById('scoreboard-status'),

  regForm: document.getElementById('registration-form'),
  teamName: document.getElementById('team-name'),
  leaderName: document.getElementById('leader-name'),
  collegeEmail: document.getElementById('college-email'),
  phoneNumber: document.getElementById('phone-number'),
  trackSelect: document.getElementById('track-select'),
  teamSize: document.getElementById('team-size'),
  sizeDec: document.getElementById('size-dec'),
  sizeInc: document.getElementById('size-inc'),
  regCountBadge: document.getElementById('reg-count-badge'),
  recentRegsList: document.getElementById('recent-registrations'),

  confirmDialog: document.getElementById('confirm-dialog'),
  confirmRegId: document.getElementById('confirm-reg-id'),
  confirmDetails: document.getElementById('confirm-details'),
  copyIdBtn: document.getElementById('copy-id-btn'),
  closeConfirmBtn: document.getElementById('close-confirm-btn'),

  footerTopBtn: document.getElementById('footer-top-btn'),
  fabTop: document.getElementById('fab-top'),
  toastContainer: document.getElementById('toast-container'),
};

/* --------------------------------------------------------------------------
   4. SMALL UTILITIES (SVG Icons, Toast, Dialog Backdrop Close)
   -------------------------------------------------------------------------- */
function createSvgIcon(pathD, size = 16, fill = 'none') {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', fill);
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', pathD);
  svg.appendChild(path);
  return svg;
}

// Non-blocking toast notification helper
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  els.toastContainer.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('leaving');
    window.setTimeout(() => toast.remove(), 220);
  }, 2400);
}

// Enables light-dismiss (clicking outside the dialog box closes it)
function enableBackdropClose(dialogEl) {
  if (!dialogEl) return;
  dialogEl.addEventListener('click', (event) => {
    if (event.target === dialogEl) {
      dialogEl.close();
    }
  });
}

/* --------------------------------------------------------------------------
   5. THEME MANAGER (Dark / Light Mode + localStorage Persistence)
   -------------------------------------------------------------------------- */
function applyTheme(theme) {
  const validTheme = theme === 'light' ? 'light' : 'dark';
  els.html.setAttribute('data-theme', validTheme);
  const isLight = validTheme === 'light';
  els.themeToggle.setAttribute('aria-pressed', String(isLight));
  els.themeToggle.setAttribute(
    'aria-label',
    isLight ? 'Switch to dark mode' : 'Switch to light mode'
  );

  // Sync browser mobile toolbar color
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isLight ? '#f4f7fc' : '#060b18');
  }
}

function initTheme() {
  const current = els.html.getAttribute('data-theme') || 'dark';
  applyTheme(current);

  els.themeToggle.addEventListener('click', () => {
    const next = els.html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch {
      /* Ignore storage failure */
    }
    showToast(`Switched to ${next} mode`);
  });
}

/* --------------------------------------------------------------------------
   6. NAVIGATION, SCROLL SPY & BACK-TO-TOP
   -------------------------------------------------------------------------- */
function initNavigation() {
  // Toggle mobile navigation drawer
  els.menuToggle.addEventListener('click', () => {
    const expanded = els.menuToggle.getAttribute('aria-expanded') === 'true';
    els.menuToggle.setAttribute('aria-expanded', String(!expanded));
    els.navLinks.classList.toggle('open', !expanded);
  });

  // Close mobile menu when a nav link is selected
  els.navLinks.addEventListener('click', (event) => {
    if (event.target.closest('.nav-link')) {
      els.menuToggle.setAttribute('aria-expanded', 'false');
      els.navLinks.classList.remove('open');
    }
  });

  // Scroll-reactive header shadow & floating Back-to-Top visibility
  const onScroll = () => {
    const y = window.scrollY;
    els.header.classList.toggle('scrolled', y > 16);
    els.fabTop.hidden = y < 480;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll smoothly to top on button clicks
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  els.footerTopBtn.addEventListener('click', scrollToTop);
  els.fabTop.addEventListener('click', scrollToTop);

  // Highlight active section link using IntersectionObserver
  const navAnchors = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navAnchors
    .map((anchor) => document.querySelector(anchor.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetId = `#${entry.target.id}`;
            navAnchors.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === targetId);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }
}

/* --------------------------------------------------------------------------
   7. LIVE COUNTDOWN TIMER (setInterval)
   -------------------------------------------------------------------------- */
function padTwo(num) {
  return String(num).padStart(2, '0');
}

function initCountdown() {
  let intervalId = null;

  const updateTick = () => {
    const diffMs = HACKATHON_START.getTime() - Date.now();

    if (diffMs <= 0) {
      els.cdDays.textContent = '00';
      els.cdHours.textContent = '00';
      els.cdMinutes.textContent = '00';
      els.cdSeconds.textContent = '00';
      els.cdLabel.textContent = 'Hackathon Is Live Now!';
      els.cdLiveMsg.textContent = 'NexHack 2026 has officially started.';
      if (intervalId) window.clearInterval(intervalId);
      return;
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    els.cdDays.textContent = padTwo(days);
    els.cdHours.textContent = padTwo(hours);
    els.cdMinutes.textContent = padTwo(minutes);
    els.cdSeconds.textContent = padTwo(seconds);
  };

  updateTick();
  intervalId = window.setInterval(updateTick, 1000);
}

/* --------------------------------------------------------------------------
   8. EVENT & WORKSHOP EXPLORER (Filter + Bookmark in localStorage)
   -------------------------------------------------------------------------- */
function updateFilterCounts() {
  const countEls = document.querySelectorAll('[data-count-for]');
  countEls.forEach((el) => {
    const cat = el.getAttribute('data-count-for');
    const count =
      cat === 'All'
        ? EVENTS_DATA.length
        : EVENTS_DATA.filter((evt) => evt.category === cat).length;
    el.textContent = String(count);
  });
}

function syncSavedBadge(shouldBump = false) {
  els.savedCountBadge.textContent = String(state.savedEventIds.length);
  if (shouldBump) {
    els.savedCountBadge.classList.remove('bump');
    // Force reflow so rapid toggles replay the bump animation
    void els.savedCountBadge.offsetWidth;
    els.savedCountBadge.classList.add('bump');
    window.setTimeout(() => els.savedCountBadge.classList.remove('bump'), 220);
  }
}

function renderEvents() {
  const filtered =
    state.activeCategory === 'All'
      ? EVENTS_DATA
      : EVENTS_DATA.filter((evt) => evt.category === state.activeCategory);

  els.eventsStatus.textContent =
    filtered.length === 1
      ? 'Showing 1 event'
      : `Showing ${filtered.length} events`;

  const fragment = document.createDocumentFragment();

  filtered.forEach((evt, index) => {
    const isSaved = state.savedEventIds.includes(evt.id);

    const card = document.createElement('article');
    card.className = 'event-card';
    card.style.animationDelay = `${Math.min(index * 45, 280)}ms`;

    // Card header row: category tag + difficulty level
    const top = document.createElement('div');
    top.className = 'card-top';

    const tag = document.createElement('span');
    tag.className = `category-tag ${CATEGORY_CLASS_MAP[evt.category] || 'cat-hackathon'}`;
    tag.textContent = evt.category;

    const diff = document.createElement('span');
    diff.className = 'difficulty-badge';
    diff.textContent = evt.difficulty;

    top.append(tag, diff);

    // Title & Description
    const title = document.createElement('h3');
    title.className = 'event-title';
    title.textContent = evt.title;

    const desc = document.createElement('p');
    desc.className = 'event-desc';
    desc.textContent = evt.description;

    // Metadata box (Team Size & Prize Pool)
    const meta = document.createElement('div');
    meta.className = 'event-meta';

    const sizeCell = document.createElement('div');
    sizeCell.className = 'meta-cell';
    const sizeLbl = document.createElement('span');
    sizeLbl.className = 'meta-label';
    sizeLbl.textContent = 'Team Size';
    const sizeVal = document.createElement('span');
    sizeVal.className = 'meta-value';
    sizeVal.textContent = evt.teamSize;
    sizeCell.append(sizeLbl, sizeVal);

    const prizeCell = document.createElement('div');
    prizeCell.className = 'meta-cell';
    const prizeLbl = document.createElement('span');
    prizeLbl.className = 'meta-label';
    prizeLbl.textContent = 'Prize / Perk';
    const prizeVal = document.createElement('span');
    prizeVal.className = 'meta-value prize';
    prizeVal.textContent = evt.prizePool;
    prizeCell.append(prizeLbl, prizeVal);

    meta.append(sizeCell, prizeCell);

    // Bookmark / Save Toggle Button
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = isSaved ? 'bookmark-btn saved' : 'bookmark-btn';
    btn.setAttribute('data-event-id', evt.id);
    btn.setAttribute('aria-pressed', String(isSaved));
    btn.append(
      createSvgIcon(
        'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z',
        16,
        isSaved ? 'currentColor' : 'none'
      )
    );
    const btnLabel = document.createElement('span');
    btnLabel.textContent = isSaved ? 'Saved' : 'Save Event';
    btn.appendChild(btnLabel);

    card.append(top, title, desc, meta, btn);
    fragment.appendChild(card);
  });

  els.eventsGrid.replaceChildren(fragment);
}

function toggleSaveEvent(eventId) {
  const evt = EVENTS_DATA.find((item) => item.id === eventId);
  if (!evt) return;

  const idx = state.savedEventIds.indexOf(eventId);
  if (idx === -1) {
    state.savedEventIds.push(eventId);
    showToast(`Saved "${evt.title}"`);
  } else {
    state.savedEventIds.splice(idx, 1);
    showToast(`Removed "${evt.title}"`);
  }

  writeStorage(STORAGE_KEYS.savedEvents, state.savedEventIds);
  syncSavedBadge(true);
  renderEvents();
  if (els.savedDialog.open) renderSavedModal();
}

function renderSavedModal() {
  const savedItems = EVENTS_DATA.filter((evt) => state.savedEventIds.includes(evt.id));
  els.clearSavedBtn.disabled = savedItems.length === 0;

  if (savedItems.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-muted';
    empty.textContent =
      'You have not bookmarked any events yet. Click "Save Event" on any card to build your shortlist.';
    els.savedEventsList.replaceChildren(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  savedItems.forEach((evt) => {
    const row = document.createElement('div');
    row.className = 'saved-item';

    const info = document.createElement('div');
    const title = document.createElement('p');
    title.className = 'saved-item-title';
    title.textContent = evt.title;
    const meta = document.createElement('span');
    meta.className = 'saved-item-meta';
    meta.textContent = `${evt.category} · ${evt.teamSize} · ${evt.prizePool}`;
    info.append(title, meta);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn btn-ghost btn-sm';
    removeBtn.textContent = 'Remove';
    removeBtn.setAttribute('data-remove-id', evt.id);
    removeBtn.setAttribute('aria-label', `Remove ${evt.title}`);

    row.append(info, removeBtn);
    fragment.appendChild(row);
  });

  els.savedEventsList.replaceChildren(fragment);
}

function initEventsExplorer() {
  // Load persisted bookmarks safely (keeping only valid event IDs)
  const stored = readStorage(STORAGE_KEYS.savedEvents, []);
  if (Array.isArray(stored)) {
    state.savedEventIds = stored.filter((id) =>
      EVENTS_DATA.some((evt) => evt.id === id)
    );
  }

  updateFilterCounts();
  syncSavedBadge(false);
  renderEvents();

  // Event delegation for filter pill buttons
  els.filterContainer.addEventListener('click', (event) => {
    const pill = event.target.closest('.filter-pill');
    if (!pill) return;

    state.activeCategory = pill.getAttribute('data-category') || 'All';

    els.filterContainer.querySelectorAll('.filter-pill').forEach((btn) => {
      const active = btn === pill;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    renderEvents();
  });

  // Event delegation for card Bookmark buttons
  els.eventsGrid.addEventListener('click', (event) => {
    const btn = event.target.closest('.bookmark-btn');
    if (!btn) return;
    toggleSaveEvent(btn.getAttribute('data-event-id'));
  });

  // Saved Events Modal controls
  els.openSavedBtn.addEventListener('click', () => {
    renderSavedModal();
    els.savedDialog.showModal();
  });
  els.closeSavedBtn.addEventListener('click', () => els.savedDialog.close());
  els.doneSavedBtn.addEventListener('click', () => els.savedDialog.close());
  enableBackdropClose(els.savedDialog);

  els.savedEventsList.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-remove-id]');
    if (!btn) return;
    toggleSaveEvent(btn.getAttribute('data-remove-id'));
  });

  els.clearSavedBtn.addEventListener('click', () => {
    state.savedEventIds = [];
    writeStorage(STORAGE_KEYS.savedEvents, []);
    syncSavedBadge(true);
    renderEvents();
    renderSavedModal();
    showToast('Cleared all saved events');
  });
}

/* --------------------------------------------------------------------------
   9. INTERACTIVE SCHEDULE TIMELINE (Accessible Tabs + Keyboard Support)
   -------------------------------------------------------------------------- */
function renderTimelinePanel(panelEl, sessions) {
  const fragment = document.createDocumentFragment();

  sessions.forEach((item) => {
    const row = document.createElement('article');
    row.className = 'timeline-item';

    const time = document.createElement('div');
    time.className = 'timeline-time';
    time.textContent = item.time;

    const body = document.createElement('div');
    body.className = 'timeline-body';

    const badge = document.createElement('span');
    badge.className = `category-tag ${CATEGORY_CLASS_MAP[item.category] || 'cat-hackathon'}`;
    badge.textContent = item.category;

    const title = document.createElement('h3');
    title.textContent = item.title;

    const desc = document.createElement('p');
    desc.textContent = item.description;

    const meta = document.createElement('div');
    meta.className = 'timeline-meta';

    const speakerSpan = document.createElement('span');
    speakerSpan.append(
      createSvgIcon('M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 14),
      document.createTextNode(item.speaker)
    );

    const venueSpan = document.createElement('span');
    venueSpan.append(
      createSvgIcon('M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 14),
      document.createTextNode(item.venue)
    );

    meta.append(speakerSpan, venueSpan);
    body.append(badge, title, desc, meta);
    row.append(time, body);
    fragment.appendChild(row);
  });

  panelEl.replaceChildren(fragment);
}

function activateScheduleTab(targetDay, shouldFocus = false) {
  state.activeDay = targetDay;

  els.tabButtons.forEach((btn) => {
    const isActive = btn.getAttribute('data-day') === targetDay;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
    btn.setAttribute('tabindex', isActive ? '0' : '-1');
    if (isActive && shouldFocus) btn.focus();
  });

  const isDay1 = targetDay === 'day1';
  els.panelDay1.hidden = !isDay1;
  els.panelDay1.classList.toggle('active', isDay1);
  els.panelDay2.hidden = isDay1;
  els.panelDay2.classList.toggle('active', !isDay1);
}

function initSchedule() {
  renderTimelinePanel(els.panelDay1, SCHEDULE_DATA.day1);
  renderTimelinePanel(els.panelDay2, SCHEDULE_DATA.day2);

  els.tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      activateScheduleTab(btn.getAttribute('data-day'));
    });

    // Keyboard Left/Right arrow navigation between tabs
    btn.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const nextIdx = (idx + 1) % els.tabButtons.length;
        activateScheduleTab(els.tabButtons[nextIdx].getAttribute('data-day'), true);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   10. LIVE SCOREBOARD TABLE (Search + Track Filter + Sort by Points)
   -------------------------------------------------------------------------- */
function renderScoreboard() {
  const query = state.searchQuery.trim().toLowerCase();
  const maxPoints = Math.max(...SCOREBOARD_DATA.map((row) => row.points));

  // Filter rows by track dropdown & real-time search query
  const filtered = SCOREBOARD_DATA.filter((row) => {
    const matchesTrack = state.boardTrack === 'All' || row.track === state.boardTrack;
    const matchesSearch =
      !query ||
      row.team.toLowerCase().includes(query) ||
      row.college.toLowerCase().includes(query) ||
      row.track.toLowerCase().includes(query);
    return matchesTrack && matchesSearch;
  });

  // Sort shallow copy by points (ascending or descending)
  const sorted = [...filtered].sort((a, b) =>
    state.sortOrder === 'desc' ? b.points - a.points : a.points - b.points
  );

  // Sync ARIA sort attribute & button visual label
  els.thPoints.setAttribute(
    'aria-sort',
    state.sortOrder === 'desc' ? 'descending' : 'ascending'
  );
  els.sortPointsBtn.setAttribute('data-order', state.sortOrder);
  els.sortIndicator.textContent =
    state.sortOrder === 'desc' ? '↓ High–Low' : '↑ Low–High';

  els.scoreboardStatus.textContent =
    sorted.length === 1 ? 'Showing 1 team' : `Showing ${sorted.length} teams`;

  if (sorted.length === 0) {
    const emptyTr = document.createElement('tr');
    const emptyTd = document.createElement('td');
    emptyTd.colSpan = 5;
    emptyTd.className = 'table-empty';
    emptyTd.textContent = `No teams matched "${state.searchQuery}". Try another keyword or reset the track filter.`;
    emptyTr.appendChild(emptyTd);
    els.scoreboardBody.replaceChildren(emptyTr);
    return;
  }

  // Compute true global rank (always ranked highest points = #1)
  const globalOrder = [...SCOREBOARD_DATA].sort((a, b) => b.points - a.points);
  const rankMap = new Map(globalOrder.map((row, idx) => [row.team, idx + 1]));

  const fragment = document.createDocumentFragment();
  sorted.forEach((row) => {
    const rank = rankMap.get(row.team) || 0;

    const tr = document.createElement('tr');

    // Rank column
    const tdRank = document.createElement('td');
    tdRank.className = 'col-rank';
    const rankBadge = document.createElement('span');
    rankBadge.className = `rank-badge ${rank <= 3 ? `rank-${rank}` : ''}`;
    rankBadge.textContent = String(rank);
    tdRank.appendChild(rankBadge);

    // Team & College column
    const tdTeam = document.createElement('td');
    const name = document.createElement('span');
    name.className = 'team-cell-name';
    name.textContent = row.team;
    const college = document.createElement('span');
    college.className = 'team-cell-college';
    college.textContent = row.college;
    tdTeam.append(name, college);

    // Track column
    const tdTrack = document.createElement('td');
    const trackTag = document.createElement('span');
    trackTag.className = `category-tag ${CATEGORY_CLASS_MAP[row.track] || 'cat-hackathon'}`;
    trackTag.textContent = row.track;
    tdTrack.appendChild(trackTag);

    // Milestones / Solved column
    const tdSolved = document.createElement('td');
    tdSolved.className = 'col-solved';
    tdSolved.textContent = row.solved;

    // Points column with subtle proportional bar
    const tdPoints = document.createElement('td');
    tdPoints.className = 'col-points points-cell';
    const ptsText = document.createElement('span');
    ptsText.textContent = row.points.toLocaleString('en-IN');
    const barTrack = document.createElement('div');
    barTrack.className = 'points-bar-track';
    const barFill = document.createElement('div');
    barFill.className = 'points-bar-fill';
    barFill.style.width = `${Math.round((row.points / maxPoints) * 100)}%`;
    barTrack.appendChild(barFill);
    tdPoints.append(ptsText, barTrack);

    tr.append(tdRank, tdTeam, tdTrack, tdSolved, tdPoints);
    fragment.appendChild(tr);
  });

  els.scoreboardBody.replaceChildren(fragment);
}

function initScoreboard() {
  renderScoreboard();

  els.boardSearch.addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    renderScoreboard();
  });

  els.boardTrackFilter.addEventListener('change', (event) => {
    state.boardTrack = event.target.value;
    renderScoreboard();
  });

  els.sortPointsBtn.addEventListener('click', () => {
    state.sortOrder = state.sortOrder === 'desc' ? 'asc' : 'desc';
    renderScoreboard();
  });
}

/* --------------------------------------------------------------------------
   11. TEAM REGISTRATION FORM (Strict Regex Validation + localStorage)
   -------------------------------------------------------------------------- */

// Validation rules using Regular Expressions for clear viva explanation
const VALIDATORS = {
  teamName(value) {
    const v = value.trim();
    if (!v) return 'Team name is required.';
    if (!/^[A-Za-z0-9][A-Za-z0-9 _-]{2,39}$/.test(v)) {
      return 'Use 3–40 characters (letters, numbers, spaces, hyphens, or underscores).';
    }
    return '';
  },
  leaderName(value) {
    const v = value.trim();
    if (!v) return 'Team leader name is required.';
    if (!/^[A-Za-z][A-Za-z .'-]{2,49}$/.test(v)) {
      return 'Enter a valid name using alphabets and spaces (min. 3 characters).';
    }
    return '';
  },
  collegeEmail(value) {
    const v = value.trim();
    if (!v) return 'College email address is required.';
    // Academic email Regex: enforces institutional endings (.edu, .ac.in, .edu.in, .edu.<cc>)
    const academicEmailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.(?:edu|ac\.[A-Za-z]{2}|edu\.[A-Za-z]{2})$/i;
    if (!academicEmailRegex.test(v)) {
      return 'Please enter a valid academic email (e.g., name@college.edu or name@campus.ac.in).';
    }
    return '';
  },
  phoneNumber(value) {
    const v = value.trim();
    if (!v) return 'Phone number is required.';
    // Strict 10-digit numeric Regex (can be tightened to /^[6-9]\d{9}$/ for Indian mobile series)
    if (!/^\d{10}$/.test(v)) {
      return 'Enter an exact 10-digit phone number (digits only).';
    }
    return '';
  },
  track(value) {
    if (!value) return 'Please select a competition track.';
    return '';
  },
  teamSize(value) {
    const num = Number(value);
    if (value === '' || !Number.isInteger(num) || num < 1 || num > 4) {
      return 'Team size must be a whole number between 1 and 4.';
    }
    return '';
  },
};

function setFieldValidationUI(inputEl, errorEl, errorMessage) {
  const group = inputEl.closest('.form-group');
  if (!group) return;

  if (errorMessage) {
    group.classList.add('invalid');
    group.classList.remove('valid');
    inputEl.setAttribute('aria-invalid', 'true');
    errorEl.textContent = errorMessage;
  } else {
    group.classList.remove('invalid');
    group.classList.add('valid');
    inputEl.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }
}

function generateUniqueRegId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const existingIds = new Set(state.registrations.map((r) => r.regId));
  let candidate = '';

  do {
    let suffix = '';
    for (let i = 0; i < 4; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    candidate = `NXH-2026-${suffix}`;
  } while (existingIds.has(candidate));

  return candidate;
}

function renderRecentRegistrations() {
  els.regCountBadge.textContent = String(state.registrations.length);

  if (state.registrations.length === 0) {
    const p = document.createElement('p');
    p.className = 'empty-muted';
    p.textContent = 'No teams registered from this browser yet.';
    els.recentRegsList.replaceChildren(p);
    return;
  }

  const fragment = document.createDocumentFragment();
  // Show newest registrations first
  [...state.registrations].reverse().forEach((reg) => {
    const item = document.createElement('div');
    item.className = 'recent-reg-item';

    const top = document.createElement('div');
    top.className = 'recent-reg-top';
    const name = document.createElement('strong');
    name.textContent = reg.teamName;
    const id = document.createElement('span');
    id.className = 'recent-reg-id';
    id.textContent = reg.regId;
    top.append(name, id);

    const meta = document.createElement('div');
    meta.className = 'recent-reg-meta';
    meta.textContent = `${reg.track} · ${reg.teamSize} member${reg.teamSize === 1 ? '' : 's'} · ${reg.leaderName}`;

    item.append(top, meta);
    fragment.appendChild(item);
  });

  els.recentRegsList.replaceChildren(fragment);
}

function showConfirmationModal(record) {
  els.confirmRegId.textContent = record.regId;

  const summaryPairs = [
    ['Team Name', record.teamName],
    ['Leader', record.leaderName],
    ['Track', record.track],
    ['Team Size', `${record.teamSize} Member${record.teamSize === 1 ? '' : 's'}`],
    ['College Email', record.collegeEmail],
    ['Phone', record.phoneNumber],
  ];

  const fragment = document.createDocumentFragment();
  summaryPairs.forEach(([label, value]) => {
    const box = document.createElement('div');
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = value;
    box.append(dt, dd);
    fragment.appendChild(box);
  });

  els.confirmDetails.replaceChildren(fragment);
  els.confirmDialog.showModal();
}

function initRegistrationForm() {
  const storedRegs = readStorage(STORAGE_KEYS.registrations, []);
  if (Array.isArray(storedRegs)) {
    state.registrations = storedRegs;
  }
  renderRecentRegistrations();

  const fieldMap = [
    { name: 'teamName', el: els.teamName, err: document.getElementById('team-name-error') },
    { name: 'leaderName', el: els.leaderName, err: document.getElementById('leader-name-error') },
    { name: 'collegeEmail', el: els.collegeEmail, err: document.getElementById('college-email-error') },
    { name: 'phoneNumber', el: els.phoneNumber, err: document.getElementById('phone-number-error') },
    { name: 'track', el: els.trackSelect, err: document.getElementById('track-select-error') },
    { name: 'teamSize', el: els.teamSize, err: document.getElementById('team-size-error') },
  ];

  const touched = new Set();

  const validateSingle = (field) => {
    const message = VALIDATORS[field.name](field.el.value);
    setFieldValidationUI(field.el, field.err, message);
    return !message;
  };

  // Strip non-digit characters cleanly from phone number input as user types
  els.phoneNumber.addEventListener('input', () => {
    const digitsOnly = els.phoneNumber.value.replace(/\D/g, '').slice(0, 10);
    if (els.phoneNumber.value !== digitsOnly) {
      els.phoneNumber.value = digitsOnly;
    }
  });

  // Real-time inline validation on blur & input (once touched)
  fieldMap.forEach((field) => {
    const eventType = field.el.tagName === 'SELECT' ? 'change' : 'input';

    field.el.addEventListener('blur', () => {
      touched.add(field.name);
      validateSingle(field);
    });

    field.el.addEventListener(eventType, () => {
      if (touched.has(field.name) || field.el.closest('.form-group').classList.contains('invalid')) {
        validateSingle(field);
      }
    });
  });

  // Interactive Team Size Stepper buttons (- / +)
  const adjustSize = (delta) => {
    const current = parseInt(els.teamSize.value, 10);
    const safeCurrent = Number.isNaN(current) ? 1 : current;
    const next = Math.min(4, Math.max(1, safeCurrent + delta));
    els.teamSize.value = String(next);
    touched.add('teamSize');
    validateSingle(fieldMap[5]);
  };
  els.sizeDec.addEventListener('click', () => adjustSize(-1));
  els.sizeInc.addEventListener('click', () => adjustSize(1));

  // Form Submission Handler
  els.regForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalidEl = null;
    let allValid = true;

    fieldMap.forEach((field) => {
      touched.add(field.name);
      const valid = validateSingle(field);
      if (!valid) {
        allValid = false;
        if (!firstInvalidEl) firstInvalidEl = field.el;
      }
    });

    if (!allValid) {
      showToast('Please fix the highlighted errors before submitting.');
      if (firstInvalidEl) firstInvalidEl.focus();
      return;
    }

    // Build validated registration record
    const record = {
      regId: generateUniqueRegId(),
      teamName: els.teamName.value.trim(),
      leaderName: els.leaderName.value.trim(),
      collegeEmail: els.collegeEmail.value.trim().toLowerCase(),
      phoneNumber: els.phoneNumber.value.trim(),
      track: els.trackSelect.value,
      teamSize: Number(els.teamSize.value),
      submittedAt: new Date().toISOString(),
    };

    state.registrations.push(record);
    writeStorage(STORAGE_KEYS.registrations, state.registrations);
    renderRecentRegistrations();
    showConfirmationModal(record);

    // Reset form & clear validation states cleanly
    els.regForm.reset();
    els.teamSize.value = '2';
    touched.clear();
    fieldMap.forEach((field) => {
      const group = field.el.closest('.form-group');
      group.classList.remove('valid', 'invalid');
      field.el.removeAttribute('aria-invalid');
      field.err.textContent = '';
    });
  });

  // Confirmation modal controls
  els.closeConfirmBtn.addEventListener('click', () => els.confirmDialog.close());
  enableBackdropClose(els.confirmDialog);

  els.copyIdBtn.addEventListener('click', async () => {
    const idText = els.confirmRegId.textContent || '';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(idText);
      } else {
        throw new Error('Clipboard unavailable');
      }
      showToast(`Copied ${idText}`);
    } catch {
      showToast(`Registration ID: ${idText}`);
    }
  });
}

/* --------------------------------------------------------------------------
   12. APPLICATION BOOTSTRAP
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initCountdown();
  initEventsExplorer();
  initSchedule();
  initScoreboard();
  initRegistrationForm();
});
