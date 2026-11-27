/* ==========================================================================
   STATE & DATA STORE (DEMO DATA + CURRENCY + TRANSLATIONS)
   ========================================================================== */
   const state = {
    currency: 'USD',
    lang: 'EN',
    adults: 1,
    children: 0,
    infants: 0,
    cabin: 'Economy',
    user: null,
    activeCategory: 'popular',
    currentSearchResults: []
  };
  
  const currencyConfig = {
    USD: { symbol: '$', rate: 1, label: 'USD $' },
    EUR: { symbol: '€', rate: 0.92, label: 'EUR €' },
    UZS: { symbol: '', suffix: ' UZS', rate: 12850, label: 'UZS' },
    GBP: { symbol: '£', rate: 0.79, label: 'GBP £' }
  };
  
  function formatPrice(usdAmount) {
    const cfg = currencyConfig[state.currency];
    const val = Math.round(usdAmount * cfg.rate);
    if (state.currency === 'UZS') {
      return val.toLocaleString('en-US') + ' UZS';
    }
    return cfg.symbol + val.toLocaleString('en-US');
  }
  
  const i18n = {
    EN: {
      nav_flights: 'Flights',
      nav_hotels: 'Hotels',
      nav_deals: 'Travel deals',
      nav_help: 'Help',
      nav_login: 'Log in',
      hero_pill: 'Compare 720+ airlines & agencies in seconds',
      hero_title: 'Find cheap flights',
      hero_subtitle: 'The smart way to search, compare, and book airline tickets with zero hidden fees.',
      search_from: 'From',
      search_to: 'To',
      search_depart: 'Depart',
      search_return: 'Return',
      search_pax: 'Passengers & Class',
      search_btn: 'Search flights',
      ticket_carousel_title: 'Hot flight ticket deals',
      ticket_carousel_sub: 'Sample airline fares found by travelers recently (illustrative demo prices)',
      dest_carousel_title: 'Explore top destinations',
      dest_carousel_sub: 'Curated cities with matched photography and sample starting round-trip fares'
    },
    UZ: {
      nav_flights: 'Aviachiptalar',
      nav_hotels: 'Mehmonxonalar',
      nav_deals: 'Aksiyalar',
      nav_help: 'Yordam',
      nav_login: 'Kirish',
      hero_pill: '720+ aviakompaniya va agentlik narxlarini solishtiring',
      hero_title: 'Arzon aviachiptalarni toping',
      hero_subtitle: 'Yashirin to‘lovlarsiz eng qulay reyslarni izlash va solishtirishning aqlli usuli.',
      search_from: 'Qayerdan',
      search_to: 'Qayerga',
      search_depart: 'Borish sanasi',
      search_return: 'Qaytish sanasi',
      search_pax: 'Yo‘lovchilar va klass',
      search_btn: 'Chiptalarni izlash',
      ticket_carousel_title: 'Qaynoq aviachipta takliflari',
      ticket_carousel_sub: 'So‘nggi topilgan namunaviy reyslar (demo narxlar)',
      dest_carousel_title: 'Mashhur yo‘nalishlarni kashf eting',
      dest_carousel_sub: 'Mos suratlar va namunaviy boshlang‘ich narxlar bilan shaharlar'
    },
    RU: {
      nav_flights: 'Авиабилеты',
      nav_hotels: 'Отели',
      nav_deals: 'Спецпредложения',
      nav_help: 'Помощь',
      nav_login: 'Войти',
      hero_pill: 'Сравнение 720+ авиакомпаний и агентств за секунды',
      hero_title: 'Поиск дешёвых авиабилетов',
      hero_subtitle: 'Умный способ найти и сравнить билеты на самолёт без скрытых комиссий.',
      search_from: 'Откуда',
      search_to: 'Куда',
      search_depart: 'Туда',
      search_return: 'Обратно',
      search_pax: 'Пассажиры и класс',
      search_btn: 'Найти билеты',
      ticket_carousel_title: 'Горячие предложения на билеты',
      ticket_carousel_sub: 'Примеры тарифов, найденных путешественниками (демо-цены)',
      dest_carousel_title: 'Популярные направления',
      dest_carousel_sub: 'Подборка городов с актуальными фотографиями и стартовыми ценами'
    }
  };
  
  const airports = [
    { city: 'Tashkent', country: 'Uzbekistan', code: 'TAS' },
    { city: 'Istanbul', country: 'Turkey', code: 'IST' },
    { city: 'Dubai', country: 'UAE', code: 'DXB' },
    { city: 'Paris', country: 'France', code: 'CDG' },
    { city: 'London', country: 'United Kingdom', code: 'LHR' },
    { city: 'Tokyo', country: 'Japan', code: 'HND' },
    { city: 'New York', country: 'United States', code: 'JFK' },
    { city: 'Seoul', country: 'South Korea', code: 'ICN' },
    { city: 'Rome', country: 'Italy', code: 'FCO' },
    { city: 'Samarkand', country: 'Uzbekistan', code: 'SKD' }
  ];
  
  // Realistic Demo Flight Ticket Data
  const demoTickets = [
    {
      id: 1,
      airline: 'Turkish Airlines',
      code: 'TK',
      color: '#E30A17',
      from: 'Tashkent',
      fromCode: 'TAS',
      to: 'Istanbul',
      toCode: 'IST',
      depTime: '08:45',
      arrTime: '11:55',
      duration: '5h 10m',
      stops: 0,
      date: '14 Dec 2026',
      priceUSD: 248
    },
    {
      id: 2,
      airline: 'Emirates',
      code: 'EK',
      color: '#D71921',
      from: 'Tashkent',
      fromCode: 'TAS',
      to: 'Dubai',
      toCode: 'DXB',
      depTime: '14:20',
      arrTime: '16:50',
      duration: '3h 30m',
      stops: 0,
      date: '18 Dec 2026',
      priceUSD: 215
    },
    {
      id: 3,
      airline: 'Air France',
      code: 'AF',
      color: '#002157',
      from: 'London',
      fromCode: 'LHR',
      to: 'Paris',
      toCode: 'CDG',
      depTime: '09:30',
      arrTime: '11:45',
      duration: '1h 15m',
      stops: 0,
      date: '20 Dec 2026',
      priceUSD: 112
    },
    {
      id: 4,
      airline: 'Qatar Airways',
      code: 'QR',
      color: '#5C0632',
      from: 'Istanbul',
      fromCode: 'IST',
      to: 'Tokyo',
      toCode: 'HND',
      depTime: '13:15',
      arrTime: '06:40',
      duration: '11h 25m',
      stops: 1,
      date: '22 Dec 2026',
      priceUSD: 590
    },
    {
      id: 5,
      airline: 'Uzbekistan Airways',
      code: 'HY',
      color: '#0073E6',
      from: 'Tashkent',
      fromCode: 'TAS',
      to: 'Seoul',
      toCode: 'ICN',
      depTime: '22:10',
      arrTime: '08:25',
      duration: '6h 15m',
      stops: 0,
      date: '26 Dec 2026',
      priceUSD: 410
    },
    {
      id: 6,
      airline: 'Lufthansa',
      code: 'LH',
      color: '#05164D',
      from: 'New York',
      fromCode: 'JFK',
      to: 'Rome',
      toCode: 'FCO',
      depTime: '17:50',
      arrTime: '08:15',
      duration: '8h 25m',
      stops: 0,
      date: '29 Dec 2026',
      priceUSD: 465
    }
  ];
  
  // Strictly Matched City & Image Pairs
  const destinationsData = [
    {
      city: 'Paris',
      country: 'France',
      code: 'CDG',
      desc: 'Iconic Eiffel Tower views, world-class art museums, and charming riverside cafés.',
      priceUSD: 189,
      img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80'
    },
    {
      city: 'Dubai',
      country: 'United Arab Emirates',
      code: 'DXB',
      desc: 'Futuristic Burj Khalifa skyline, golden desert safaris, and year-round sunshine.',
      priceUSD: 215,
      img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80'
    },
    {
      city: 'Istanbul',
      country: 'Turkey',
      code: 'IST',
      desc: 'Where Europe meets Asia across the Bosphorus, rich with grand mosques and bazaars.',
      priceUSD: 248,
      img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80'
    },
    {
      city: 'Tokyo',
      country: 'Japan',
      code: 'HND',
      desc: 'Electric Shibuya crossings, serene temples, and unforgettable culinary craftsmanship.',
      priceUSD: 590,
      img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80'
    },
    {
      city: 'London',
      country: 'United Kingdom',
      code: 'LHR',
      desc: 'Historic Thames landmarks, royal parks, West End theatre, and vibrant neighborhoods.',
      priceUSD: 275,
      img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80'
    },
    {
      city: 'Rome',
      country: 'Italy',
      code: 'FCO',
      desc: 'Ancient Colosseum history, sunlit piazzas, and authentic Roman trattorias.',
      priceUSD: 230,
      img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
    }
  ];
  
  const categoryCollections = {
    popular: [
      destinationsData[2], // Istanbul
      destinationsData[1], // Dubai
      destinationsData[0], // Paris
      destinationsData[4], // London
      destinationsData[5], // Rome
      destinationsData[3]  // Tokyo
    ],
    cheapest: [
      {
        city: 'Samarkand',
        country: 'Uzbekistan',
        code: 'SKD',
        desc: 'Registan Square’s turquoise domes and Silk Road architectural wonders.',
        priceUSD: 42,
        img: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&w=800&q=80'
      },
      destinationsData[0], // Paris
      destinationsData[1], // Dubai
      destinationsData[5], // Rome
      destinationsData[2], // Istanbul
      destinationsData[4]  // London
    ],
    trending: [
      {
        city: 'Seoul',
        country: 'South Korea',
        code: 'ICN',
        desc: 'Dynamic K-culture hub blending Gyeongbokgung palaces with Namsan tower views.',
        priceUSD: 410,
        img: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80'
      },
      destinationsData[3], // Tokyo
      destinationsData[1], // Dubai
      destinationsData[2], // Istanbul
      destinationsData[0], // Paris
      destinationsData[5]  // Rome
    ],
    weekend: [
      destinationsData[2], // Istanbul
      destinationsData[1], // Dubai
      destinationsData[0], // Paris
      destinationsData[4], // London
      destinationsData[5], // Rome
      {
        city: 'Samarkand',
        country: 'Uzbekistan',
        code: 'SKD',
        desc: 'Quick cultural getaway to historic Silk Road monuments and local cuisine.',
        priceUSD: 42,
        img: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&w=800&q=80'
      }
    ],
    international: [
      {
        city: 'New York',
        country: 'United States',
        code: 'JFK',
        desc: 'Manhattan skyline, Central Park strolls, and Broadway lights across the Atlantic.',
        priceUSD: 465,
        img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80'
      },
      destinationsData[3], // Tokyo
      destinationsData[4], // London
      destinationsData[0], // Paris
      destinationsData[1], // Dubai
      destinationsData[2]  // Istanbul
    ]
  };
  
  /* ==========================================================================
     INITIALIZATION & DATES
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initDates();
    initNavbar();
    initSearchForm();
    initCarousels();
    renderCategoryGrid('popular');
    initCategoryTabs();
    initFAQ();
    initModalsAndNewsletter();
    initScrollReveal();
  });
  
  function initDates() {
    const departInput = document.getElementById('departDateInput');
    const returnInput = document.getElementById('returnDateInput');
    const d1 = new Date(2026, 11, 15); // Dec 15, 2026
    const d2 = new Date(2026, 11, 22); // Dec 22, 2026
    departInput.value = d1.toISOString().split('T')[0];
    returnInput.value = d2.toISOString().split('T')[0];
  }
  
  function showToast(message) {
    const toast = document.getElementById('toastBox');
    document.getElementById('toastMsg').textContent = message;
    toast.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }
  
  /* ==========================================================================
     NAVBAR, LANGUAGE & CURRENCY SWITCHERS
     ========================================================================== */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    });
  
    // Dropdown toggles
    const langBtn = document.getElementById('langBtn');
    const langMenu = document.getElementById('langMenu');
    const currBtn = document.getElementById('currBtn');
    const currMenu = document.getElementById('currMenu');
  
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langMenu.classList.toggle('open');
      currMenu.classList.remove('open');
    });
  
    currBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currMenu.classList.toggle('open');
      langMenu.classList.remove('open');
    });
  
    document.addEventListener('click', () => {
      langMenu.classList.remove('open');
      currMenu.classList.remove('open');
    });
  
    // Language Selection
    langMenu.querySelectorAll('.dropdown-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const selected = btn.dataset.lang;
        state.lang = selected;
        document.getElementById('currentLangLabel').textContent = selected;
        langMenu.querySelectorAll('.dropdown-item').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyTranslations();
        showToast(`Language switched to ${selected}`);
      });
    });
  
    // Currency Selection
    currMenu.querySelectorAll('.dropdown-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const selected = btn.dataset.curr;
        state.currency = selected;
        document.getElementById('currentCurrLabel').textContent = currencyConfig[selected].label;
        document.getElementById('filterCurrCode').textContent = selected;
        currMenu.querySelectorAll('.dropdown-item').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        refreshAllPrices();
        showToast(`Currency updated to ${selected}`);
      });
    });
  
    // Mobile Drawer
    const hamburger = document.getElementById('hamburgerBtn');
    const drawer = document.getElementById('mobileDrawer');
    const closeDrawer = document.getElementById('closeDrawerBtn');
  
    hamburger.addEventListener('click', () => drawer.classList.add('open'));
    closeDrawer.addEventListener('click', () => drawer.classList.remove('open'));
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) drawer.classList.remove('open');
    });
    drawer.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => drawer.classList.remove('open'));
    });
  }
  
  function applyTranslations() {
    const dict = i18n[state.lang] || i18n.EN;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
  }
  
  function refreshAllPrices() {
    renderTicketCarousel();
    renderDestinationCarousel();
    renderCategoryGrid(state.activeCategory);
    if (state.currentSearchResults.length > 0) {
      renderFilteredSearchResults();
    }
  }
  
  /* ==========================================================================
     FLIGHT SEARCH FORM, AUTOCOMPLETE, PAX POPOVER & RESULTS
     ========================================================================== */
  function initSearchForm() {
    const fromInput = document.getElementById('fromInput');
    const toInput = document.getElementById('toInput');
    const fromCode = document.getElementById('fromCode');
    const toCode = document.getElementById('toCode');
    const fromDropdown = document.getElementById('fromDropdown');
    const toDropdown = document.getElementById('toDropdown');
  
    function setupAutocomplete(inputEl, codeEl, dropdownEl) {
      const renderOptions = (query = '') => {
        const q = query.trim().toLowerCase();
        const filtered = airports.filter(a =>
          a.city.toLowerCase().includes(q) ||
          a.country.toLowerCase().includes(q) ||
          a.code.toLowerCase().includes(q)
        );
        dropdownEl.innerHTML = filtered.map(a => `
          <div class="city-option" data-city="${a.city}" data-code="${a.code}">
            <div>
              <div style="font-weight:700; font-size:0.9rem;">${a.city}</div>
              <div style="font-size:0.75rem; color:var(--text-muted);">${a.country}</div>
            </div>
            <span style="font-weight:800; font-size:0.8rem; color:var(--brand-blue);">${a.code}</span>
          </div>
        `).join('');
  
        dropdownEl.querySelectorAll('.city-option').forEach(opt => {
          opt.addEventListener('click', () => {
            inputEl.value = opt.dataset.city;
            codeEl.textContent = opt.dataset.code;
            dropdownEl.classList.remove('open');
          });
        });
      };
  
      inputEl.addEventListener('focus', () => {
        renderOptions('');
        dropdownEl.classList.add('open');
      });
      inputEl.addEventListener('input', () => {
        renderOptions(inputEl.value);
        dropdownEl.classList.add('open');
      });
    }
  
    setupAutocomplete(fromInput, fromCode, fromDropdown);
    setupAutocomplete(toInput, toCode, toDropdown);
  
    // Swap button
    document.getElementById('swapCitiesBtn').addEventListener('click', () => {
      const tempCity = fromInput.value;
      const tempCode = fromCode.textContent;
      fromInput.value = toInput.value;
      fromCode.textContent = toCode.textContent;
      toInput.value = tempCity;
      toCode.textContent = tempCode;
    });
  
    // Passenger & Cabin Popover
    const paxField = document.getElementById('paxField');
    const paxPopover = document.getElementById('paxPopover');
  
    paxField.addEventListener('click', (e) => {
      e.stopPropagation();
      paxPopover.classList.toggle('open');
      fromDropdown.classList.remove('open');
      toDropdown.classList.remove('open');
    });
  
    paxPopover.addEventListener('click', (e) => e.stopPropagation());
  
    document.addEventListener('click', () => {
      paxPopover.classList.remove('open');
      fromDropdown.classList.remove('open');
      toDropdown.classList.remove('open');
    });
  
    paxPopover.querySelectorAll('.counter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        const delta = parseInt(btn.dataset.delta, 10);
        if (type === 'adults') {
          state.adults = Math.max(1, Math.min(9, state.adults + delta));
          document.getElementById('adultsCount').textContent = state.adults;
        } else if (type === 'children') {
          state.children = Math.max(0, Math.min(6, state.children + delta));
          document.getElementById('childrenCount').textContent = state.children;
        } else if (type === 'infants') {
          state.infants = Math.max(0, Math.min(state.adults, state.infants + delta));
          document.getElementById('infantsCount').textContent = state.infants;
        }
        updatePaxSummary();
      });
    });
  
    paxPopover.querySelectorAll('.cabin-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        paxPopover.querySelectorAll('.cabin-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.cabin = btn.dataset.cabin;
        updatePaxSummary();
      });
    });
  
    function updatePaxSummary() {
      const total = state.adults + state.children + state.infants;
      const label = total === 1 ? '1 passenger' : `${total} passengers`;
      document.getElementById('paxSummaryText').textContent = `${label}, ${state.cabin}`;
    }
  
    // Quick route chips
    document.querySelectorAll('.quick-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        fromInput.value = chip.dataset.from;
        fromCode.textContent = chip.dataset.fcode;
        toInput.value = chip.dataset.to;
        toCode.textContent = chip.dataset.tcode;
        executeFlightSearch();
      });
    });
  
    // Form submission
    document.getElementById('flightSearchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      executeFlightSearch();
    });
  
    // Filters & Sorting
    document.querySelectorAll('.stop-filter').forEach(cb => {
      cb.addEventListener('change', renderFilteredSearchResults);
    });
  
    const maxPriceRange = document.getElementById('maxPriceRange');
    maxPriceRange.addEventListener('input', () => {
      document.getElementById('maxPriceValue').textContent = formatPrice(Number(maxPriceRange.value));
      renderFilteredSearchResults();
    });
  
    document.getElementById('sortResultsSelect').addEventListener('change', renderFilteredSearchResults);
  
    document.getElementById('closeResultsBtn').addEventListener('click', () => {
      document.getElementById('searchResultsSection').classList.remove('visible');
    });
  }
  
  function executeFlightSearch() {
    const fromCity = document.getElementById('fromInput').value || 'Tashkent';
    const toCity = document.getElementById('toInput').value || 'Istanbul';
    const fCode = document.getElementById('fromCode').textContent || 'TAS';
    const tCode = document.getElementById('toCode').textContent || 'IST';
    const dateVal = document.getElementById('departDateInput').value;
  
    const section = document.getElementById('searchResultsSection');
    const listContainer = document.getElementById('resultsListContainer');
    section.classList.add('visible');
    document.getElementById('resultsHeading').textContent = `Flights from ${fromCity} (${fCode}) to ${toCity} (${tCode})`;
    document.getElementById('resultsSubheading').textContent = `${state.cabin} • ${state.adults + state.children + state.infants} passenger(s) • Illustrative demo fares`;
  
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  
    // Render Loading Skeletons first
    listContainer.innerHTML = Array(3).fill(0).map(() => `
      <div class="skeleton-card">
        <div style="flex:1; display:flex; flex-direction:column; gap:10px;">
          <div class="skel-line" style="width:35%;"></div>
          <div class="skel-line" style="width:70%; height:22px;"></div>
          <div class="skel-line" style="width:45%;"></div>
        </div>
        <div style="width:130px; display:flex; flex-direction:column; gap:10px; align-items:flex-end;">
          <div class="skel-line" style="width:90px; height:24px;"></div>
          <div class="skel-line" style="width:120px; height:38px;"></div>
        </div>
      </div>
    `).join('');
  
    const mult = state.cabin === 'Business' ? 2.35 : 1;
    const paxMult = state.adults + state.children * 0.75;
  
    setTimeout(() => {
      state.currentSearchResults = [
        {
          airline: 'Turkish Airlines',
          code: 'TK',
          color: '#E30A17',
          from: fromCity,
          fromCode: fCode,
          to: toCity,
          toCode: tCode,
          depTime: '08:40',
          arrTime: '12:15',
          durationMin: 215,
          duration: '3h 35m',
          stops: 0,
          date: dateVal,
          priceUSD: Math.round(235 * mult * paxMult)
        },
        {
          airline: 'Emirates',
          code: 'EK',
          color: '#D71921',
          from: fromCity,
          fromCode: fCode,
          to: toCity,
          toCode: tCode,
          depTime: '14:10',
          arrTime: '19:45',
          durationMin: 335,
          duration: '5h 35m',
          stops: 1,
          date: dateVal,
          priceUSD: Math.round(198 * mult * paxMult)
        },
        {
          airline: 'Qatar Airways',
          code: 'QR',
          color: '#5C0632',
          from: fromCity,
          fromCode: fCode,
          to: toCity,
          toCode: tCode,
          depTime: '19:25',
          arrTime: '22:50',
          durationMin: 205,
          duration: '3h 25m',
          stops: 0,
          date: dateVal,
          priceUSD: Math.round(274 * mult * paxMult)
        },
        {
          airline: 'Lufthansa',
          code: 'LH',
          color: '#05164D',
          from: fromCity,
          fromCode: fCode,
          to: toCity,
          toCode: tCode,
          depTime: '06:15',
          arrTime: '12:30',
          durationMin: 375,
          duration: '6h 15m',
          stops: 1,
          date: dateVal,
          priceUSD: Math.round(182 * mult * paxMult)
        }
      ];
  
      document.getElementById('maxPriceRange').value = 2000;
      document.getElementById('maxPriceValue').textContent = formatPrice(2000);
      renderFilteredSearchResults();
    }, 650);
  }
  
  function renderFilteredSearchResults() {
    const container = document.getElementById('resultsListContainer');
    const checkedStops = Array.from(document.querySelectorAll('.stop-filter:checked')).map(cb => Number(cb.value));
    const maxUSD = Number(document.getElementById('maxPriceRange').value);
    const sortBy = document.getElementById('sortResultsSelect').value;
  
    let filtered = state.currentSearchResults.filter(item =>
      checkedStops.includes(item.stops) && item.priceUSD <= maxUSD
    );
  
    if (sortBy === 'cheapest') filtered.sort((a, b) => a.priceUSD - b.priceUSD);
    if (sortBy === 'fastest') filtered.sort((a, b) => a.durationMin - b.durationMin);
    if (sortBy === 'earliest') filtered.sort((a, b) => a.depTime.localeCompare(b.depTime));
  
    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="background:#fff; padding:32px; border-radius:16px; text-align:center; border:1px solid var(--border);">
          <div style="font-size:1.8rem; margin-bottom:8px;">🛫</div>
          <h3 style="font-weight:700; margin-bottom:4px;">No matching flights for selected filters</h3>
          <p style="font-size:0.88rem; color:var(--text-muted);">Try increasing the maximum price slider or enabling 1-stop connections.</p>
        </div>
      `;
      return;
    }
  
    container.innerHTML = filtered.map((f, idx) => `
      <div class="result-ticket-card">
        <div>
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
            <div class="airline-logo" style="background:${f.color};">${f.code}</div>
            <span style="font-weight:700;">${f.airline}</span>
            <span style="font-size:0.78rem; padding:3px 9px; border-radius:999px; background:${f.stops === 0 ? '#DCFCE7' : '#FEF3C7'}; color:${f.stops === 0 ? '#166534' : '#92400E'}; font-weight:700;">
              ${f.stops === 0 ? 'Direct' : '1 Stop'}
            </span>
          </div>
          <div style="display:flex; align-items:center; gap:18px;">
            <div>
              <div style="font-size:1.3rem; font-weight:800;">${f.depTime}</div>
              <div style="font-size:0.82rem; color:var(--text-muted);">${f.from} (${f.fromCode})</div>
            </div>
            <div style="flex:1; max-width:180px; text-align:center;">
              <div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:4px;">${f.duration}</div>
              <div class="route-line"></div>
            </div>
            <div>
              <div style="font-size:1.3rem; font-weight:800;">${f.arrTime}</div>
              <div style="font-size:0.82rem; color:var(--text-muted);">${f.to} (${f.toCode})</div>
            </div>
          </div>
        </div>
  
        <div style="text-align:right; border-left:1px solid var(--border); padding-left:20px;">
          <div style="font-size:0.75rem; color:var(--text-muted);">Demo total</div>
          <div style="font-size:1.45rem; font-weight:800; margin-bottom:10px;">${formatPrice(f.priceUSD)}</div>
          <button class="btn-yellow book-result-btn" data-idx="${idx}">Select ticket</button>
        </div>
      </div>
    `).join('');
  
    container.querySelectorAll('.book-result-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const flight = filtered[Number(btn.dataset.idx)];
        openBookingModal(flight);
      });
    });
  }
  
  /* ==========================================================================
     INFINITE AUTO-SLIDING & DRAGGABLE CAROUSELS
     ========================================================================== */
  function initCarousels() {
    renderTicketCarousel();
    renderDestinationCarousel();
  
    setupInfiniteCarousel({
      viewportId: 'ticketViewport',
      trackId: 'ticketTrack',
      prevBtnId: 'ticketPrevBtn',
      nextBtnId: 'ticketNextBtn',
      speed: 0.45
    });
  
    setupInfiniteCarousel({
      viewportId: 'destViewport',
      trackId: 'destTrack',
      prevBtnId: 'destPrevBtn',
      nextBtnId: 'destNextBtn',
      speed: 0.35
    });
  }
  
  function buildTicketCardHTML(t) {
    return `
      <article class="ticket-card">
        <div class="ticket-top">
          <div class="airline-badge">
            <div class="airline-logo" style="background:${t.color};">${t.code}</div>
            <div>
              <div class="airline-name">${t.airline}</div>
              <div style="font-size:0.74rem; color:var(--text-muted);">${t.stops === 0 ? 'Direct flight' : '1 connection'}</div>
            </div>
          </div>
          <span class="ticket-date-tag">${t.date}</span>
        </div>
  
        <div class="ticket-route-row">
          <div class="route-point">
            <span class="route-time">${t.depTime}</span>
            <span class="route-city">${t.from} (${t.fromCode})</span>
          </div>
          <div class="route-line-box">
            <div class="route-duration">${t.duration}</div>
            <div class="route-line"></div>
          </div>
          <div class="route-point" style="text-align:right;">
            <span class="route-time">${t.arrTime}</span>
            <span class="route-city">${t.to} (${t.toCode})</span>
          </div>
        </div>
  
        <div class="ticket-divider"></div>
  
        <div class="ticket-bottom">
          <div>
            <div class="ticket-price-label">Sample fare from</div>
            <div class="ticket-price">${formatPrice(t.priceUSD)}</div>
          </div>
          <button type="button" class="btn-yellow ticket-book-trigger" data-ticket-id="${t.id}">
            Book ticket
          </button>
        </div>
      </article>
    `;
  }
  
  function renderTicketCarousel() {
    const track = document.getElementById('ticketTrack');
    // Duplicate array twice for seamless infinite loop
    const looped = [...demoTickets, ...demoTickets];
    track.innerHTML = looped.map(buildTicketCardHTML).join('');
  
    track.querySelectorAll('.ticket-book-trigger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = Number(btn.dataset.ticketId);
        const ticket = demoTickets.find(item => item.id === id);
        if (ticket) openBookingModal(ticket);
      });
    });
  }
  
  function buildDestCardHTML(d) {
    return `
      <article class="dest-card">
        <div class="dest-img-wrap">
          <img src="${d.img}" alt="${d.city}, ${d.country}" class="dest-img" loading="lazy" />
          <span class="dest-country-pill">${d.country}</span>
        </div>
        <div class="dest-body">
          <h3 class="dest-city">${d.city}</h3>
          <p class="dest-desc">${d.desc}</p>
          <div class="dest-footer">
            <div>
              <div style="font-size:0.72rem; color:var(--text-muted); font-weight:600;">Flights from</div>
              <div style="font-size:1.15rem; font-weight:800;">${formatPrice(d.priceUSD)}</div>
            </div>
            <button type="button" class="btn-outline explore-dest-btn" data-city="${d.city}" data-code="${d.code}">
              Explore →
            </button>
          </div>
        </div>
      </article>
    `;
  }
  
  function renderDestinationCarousel() {
    const track = document.getElementById('destTrack');
    const looped = [...destinationsData, ...destinationsData];
    track.innerHTML = looped.map(buildDestCardHTML).join('');
  
    track.querySelectorAll('.explore-dest-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('toInput').value = btn.dataset.city;
        document.getElementById('toCode').textContent = btn.dataset.code;
        executeFlightSearch();
      });
    });
  }
  
  function setupInfiniteCarousel({ viewportId, trackId, prevBtnId, nextBtnId, speed }) {
    const viewport = document.getElementById(viewportId);
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
  
    let offset = 0;
    let isPaused = false;
    let isDragging = false;
    let startX = 0;
    let dragStartOffset = 0;
  
    function step() {
      if (!isPaused && !isDragging) {
        offset -= speed;
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0 && Math.abs(offset) >= halfWidth) {
          offset = 0;
        }
        track.style.transform = `translate3d(${offset}px, 0, 0)`;
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  
    viewport.addEventListener('mouseenter', () => { isPaused = true; });
    viewport.addEventListener('mouseleave', () => { if (!isDragging) isPaused = false; });
  
    // Smooth Pointer Dragging
    viewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      isDragging = true;
      startX = e.clientX;
      dragStartOffset = offset;
      viewport.setPointerCapture(e.pointerId);
    });
  
    viewport.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      offset = dragStartOffset + dx;
      const halfWidth = track.scrollWidth / 2;
      if (offset > 0) offset = -halfWidth + (offset % halfWidth);
      if (Math.abs(offset) >= halfWidth) offset = offset % halfWidth;
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
    });
  
    viewport.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      viewport.releasePointerCapture(e.pointerId);
    });
  
    // Previous & Next Buttons
    nextBtn.addEventListener('click', () => {
      const halfWidth = track.scrollWidth / 2;
      offset -= 330;
      if (Math.abs(offset) >= halfWidth) offset += halfWidth;
      track.style.transition = 'transform 0.35s ease';
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      setTimeout(() => { track.style.transition = ''; }, 360);
    });
  
    prevBtn.addEventListener('click', () => {
      const halfWidth = track.scrollWidth / 2;
      offset += 330;
      if (offset > 0) offset -= halfWidth;
      track.style.transition = 'transform 0.35s ease';
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      setTimeout(() => { track.style.transition = ''; }, 360);
    });
  }
  
  /* ==========================================================================
     POPULAR DESTINATIONS CATEGORIES
     ========================================================================== */
  function initCategoryTabs() {
    const tabs = document.querySelectorAll('.cat-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.activeCategory = tab.dataset.cat;
        renderCategoryGrid(state.activeCategory);
      });
    });
  }
  
  function renderCategoryGrid(catKey) {
    const grid = document.getElementById('categoryGrid');
    const items = categoryCollections[catKey] || categoryCollections.popular;
  
    grid.innerHTML = items.map(item => `
      <article class="cat-card">
        <img src="${item.img}" alt="${item.city}, ${item.country}" class="cat-card-img" loading="lazy" />
        <div class="cat-card-body">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <h3 style="font-size:1.12rem; font-weight:800;">${item.city}</h3>
            <span style="font-size:0.78rem; font-weight:600; color:var(--text-muted);">${item.country}</span>
          </div>
          <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:16px; flex:1;">
            ${item.desc}
          </p>
          <div style="display:flex; justify-content:space-between; align-items:center; padding-top:12px; border-top:1px solid var(--border);">
            <div>
              <span style="font-size:0.75rem; color:var(--text-muted); display:block;">From</span>
              <span style="font-size:1.18rem; font-weight:800;">${formatPrice(item.priceUSD)}</span>
            </div>
            <button type="button" class="btn-yellow cat-search-btn" data-city="${item.city}" data-code="${item.code}">
              Find flights
            </button>
          </div>
        </div>
      </article>
    `).join('');
  
    grid.querySelectorAll('.cat-search-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('toInput').value = btn.dataset.city;
        document.getElementById('toCode').textContent = btn.dataset.code;
        executeFlightSearch();
      });
    });
  }
  
  /* ==========================================================================
     FAQ ACCORDION, MODALS & NEWSLETTER
     ========================================================================== */
  function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (item.classList.contains('active')) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        items.forEach(i => {
          i.classList.remove('active');
          i.querySelector('.faq-answer').style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  }
  
  function openBookingModal(ticket) {
    document.getElementById('modalRouteTitle').textContent = `${ticket.from} (${ticket.fromCode}) → ${ticket.to} (${ticket.toCode})`;
    document.getElementById('modalAirlineMeta').textContent = `${ticket.airline} • ${ticket.stops === 0 ? 'Non-stop' : '1 Stop'} • ${state.cabin}`;
    document.getElementById('modalDepTime').textContent = ticket.depTime;
    document.getElementById('modalArrTime').textContent = ticket.arrTime;
    document.getElementById('modalDuration').textContent = ticket.duration;
    document.getElementById('modalDate').textContent = ticket.date;
    document.getElementById('modalPrice').textContent = formatPrice(ticket.priceUSD);
    document.getElementById('bookingModal').classList.add('open');
  }
  
  function initModalsAndNewsletter() {
    const loginModal = document.getElementById('loginModal');
    const bookingModal = document.getElementById('bookingModal');
  
    document.getElementById('loginOpenBtn').addEventListener('click', () => loginModal.classList.add('open'));
    document.getElementById('mobileLoginBtn').addEventListener('click', () => {
      document.getElementById('mobileDrawer').classList.remove('open');
      loginModal.classList.add('open');
    });
  
    document.getElementById('closeLoginModal').addEventListener('click', () => loginModal.classList.remove('open'));
    document.getElementById('closeBookingModal').addEventListener('click', () => bookingModal.classList.remove('open'));
  
    [loginModal, bookingModal].forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
    });
  
    document.getElementById('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('loginNameInput').value.trim();
      if (!name) return;
      state.user = name;
      document.getElementById('loginBtnText').textContent = name.split(' ')[0];
      loginModal.classList.remove('open');
      showToast(`Welcome back, ${name}!`);
    });
  
    document.getElementById('confirmDemoBookBtn').addEventListener('click', () => {
      bookingModal.classList.remove('open');
      showToast('Demo ticket reservation saved!');
    });
  
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const feedback = document.getElementById('newsletterFeedback');
      if (emailInput.value.trim()) {
        feedback.textContent = `🎉 Subscribed! Weekly flight deals will be sent to ${emailInput.value.trim()}.`;
        emailInput.value = '';
        showToast('Successfully subscribed to price alerts!');
      }
    });
  }
  
  /* ==========================================================================
     SCROLL REVEAL OBSERVER
     ========================================================================== */
  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }