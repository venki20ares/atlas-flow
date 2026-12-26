// AtlasFlow — Zero-Build-Step Personal Travel Planner
// Pure Vanilla ES6 Module with localStorage persistence, Gemini API, Leaflet + OSRM & Deep-Linking

const STORAGE_KEY = 'atlasflow_state_v1';

const DAY_COLORS = [
  '#10B981', // Day 1: Emerald
  '#3B82F6', // Day 2: Blue
  '#F59E0B', // Day 3: Amber
  '#EC4899', // Day 4: Pink
  '#8B5CF6', // Day 5: Violet
  '#EF4444', // Day 6: Red
  '#14B8A6'  // Day 7: Teal
];

// Built-in IATA Lookup for Smart Deep-Linking
const IATA_MAP = {
  'chennai': 'MAA', 'bengaluru': 'BLR', 'bangalore': 'BLR', 'mumbai': 'BOM',
  'delhi': 'DEL', 'new delhi': 'DEL', 'hyderabad': 'HYD', 'kochi': 'COK',
  'cochin': 'COK', 'goa': 'GOI', 'jaipur': 'JAI', 'kolkata': 'CCU',
  'pune': 'PNQ', 'ahmedabad': 'AMD', 'varanasi': 'VNS', 'amritsar': 'ATQ',
  'srinagar': 'SXR', 'leh': 'IXL', 'port blair': 'IXZ', 'trivandrum': 'TRV',
  'coimbatore': 'CJB', 'madurai': 'IXM', 'pondicherry': 'PNY', 'puducherry': 'PNY',
  'singapore': 'SIN', 'bangkok': 'BKK', 'kuala lumpur': 'KUL', 'dubai': 'DXB',
  'tokyo': 'HND', 'osaka': 'KIX', 'bali': 'DPS', 'denpasar': 'DPS',
  'colombo': 'CMB', 'maldives': 'MLE', 'london': 'LHR', 'paris': 'CDG',
  'rome': 'FCO', 'zurich': 'ZRH', 'vietnam': 'HAN', 'hanoi': 'HAN',
  'ho chi minh': 'SGN', 'phuket': 'HKT', 'kathmandu': 'KTM', 'hong kong': 'HKG'
};

// Default Starter Trip (Chennai -> Puducherry Weekend Road Trip)
const DEFAULT_STATE = {
  theme: 'dark',
  activeView: 'trips',
  activeDayFilter: 'all',
  currency: 'INR',
  fxRate: 1,
  settings: {
    geminiApiKey: '',
    geminiModel: 'gemini-3.5-flash-lite',
    defaultOrigin: 'Chennai, India',
    vehicleModel: 'Tata Nexon Automatic SUV',
    fuelType: 'Petrol',
    mileageKmpl: 15,
    fuelPricePerLitre: 101
  },
  visitedPlaces: [
    { id: 'IN-TN', name: 'Tamil Nadu', type: 'India State', status: 'visited', date: '2025-01', notes: 'Home state — Chennai, Mahabalipuram, Ooty.', lat: 11.1271, lng: 78.6569 },
    { id: 'IN-KL', name: 'Kerala', type: 'India State', status: 'visited', date: '2024-11', notes: 'Munnar tea estates & Alleppey backwaters.', lat: 10.8505, lng: 76.2711 },
    { id: 'IN-PY', name: 'Puducherry', type: 'India State', status: 'bucket', date: '', notes: 'French Quarter & quiet cafes.', lat: 11.9416, lng: 79.8083 },
    { id: 'IN-KA', name: 'Karnataka', type: 'India State', status: 'visited', date: '2024-08', notes: 'Coorg & Bengaluru.', lat: 15.3173, lng: 75.7139 },
    { id: 'JP', name: 'Japan', type: 'Country', status: 'bucket', date: '', notes: 'Cherry blossoms & ramen.', lat: 36.2048, lng: 138.2529 },
    { id: 'SG', name: 'Singapore', type: 'Country', status: 'visited', date: '2023-12', notes: 'Gardens by the Bay & hawker centers.', lat: 1.3521, lng: 103.8198 },
    { id: 'TH', name: 'Thailand', type: 'Country', status: 'unvisited', date: '', notes: '', lat: 15.8700, lng: 100.9925 },
    { id: 'VN', name: 'Vietnam', type: 'Country', status: 'bucket', date: '', notes: 'Hanoi, Ha Long Bay & Hoi An.', lat: 14.0583, lng: 108.2772 }
  ],
  trips: [
    {
      id: 'trip-pondy',
      title: 'Puducherry Coastal Road Trip',
      origin: 'Chennai, India',
      destination: 'Puducherry',
      startDate: '2027-01-16',
      endDate: '2027-01-17',
      travelers: 2,
      travelMode: 'Self-Drive Road Trip',
      distanceKm: 320,
      tollsINR: 420,
      targetBudgetINR: 15000,
      currencyCode: 'INR',
      bookings: [
        { id: 'bk-1', dayIndex: 0, provider: 'Agoda', ref: 'AGD-88412', title: 'Villa Shanti Heritage Stay', priceINR: 6200, notes: 'Check-in 2 PM, parking included.' }
      ],
      days: [
        {
          dayNumber: 1,
          label: 'Day 1',
          theme: 'ECR Drive & French Quarter',
          stops: [
            { id: 's1', title: 'Mahabalipuram Shore Temple', category: 'Culture', lat: 12.6162, lng: 80.1993, startTime: '08:00', durationMinutes: 75, estimatedCostINR: 600, notes: 'UNESCO rock-cut temple along East Coast Road.', bookingTip: 'Arrive early before peak sun.', suggestedTransportToNext: 'Self-Drive (95 km / 1h 45m)' },
            { id: 's2', title: 'Coromandel Cafe Lunch', category: 'Food', lat: 11.9338, lng: 79.8358, startTime: '12:30', durationMinutes: 75, estimatedCostINR: 1800, notes: 'Heritage courtyard dining in White Town.', bookingTip: 'Reserve a shaded table on weekends.', suggestedTransportToNext: 'Walk (600m / 8m)' },
            { id: 's3', title: 'White Town & Rock Beach Promenade', category: 'Nature', lat: 11.9310, lng: 79.8359, startTime: '16:30', durationMinutes: 90, estimatedCostINR: 0, notes: 'No-vehicle sunset stroll along the Bay of Bengal.', bookingTip: 'Best after 5:00 PM when traffic closes.', suggestedTransportToNext: 'Walk (500m / 6m)' }
          ]
        },
        {
          dayNumber: 2,
          label: 'Day 2',
          theme: 'Auroville & Return Drive',
          stops: [
            { id: 's4', title: 'Auroville Matrimandir Viewpoint', category: 'Nature', lat: 12.0068, lng: 79.8106, startTime: '09:00', durationMinutes: 90, estimatedCostINR: 200, notes: 'Peaceful banyan tree gardens and visitor center.', bookingTip: 'Free entry pass at the center.', suggestedTransportToNext: 'Self-Drive (8 km / 15m)' },
            { id: 's5', title: 'Baker Street Artisanal Bakery', category: 'Food', lat: 11.9363, lng: 79.8295, startTime: '11:30', durationMinutes: 60, estimatedCostINR: 900, notes: 'Fresh croissants, quiche, and cold coffee.', bookingTip: 'Grab extra baguettes for the drive back.', suggestedTransportToNext: 'Drive to Chennai (155 km)' }
          ]
        }
      ]
    }
  ],
  activeTripId: 'trip-pondy'
};

// Load / Save State
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_STATE), ...parsed, settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) } };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
let map = null;
let markerLayer = null;
let routeLayer = null;
let sortableInstances = [];

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getActiveTrip() {
  return state.trips.find(t => t.id === state.activeTripId) || state.trips[0];
}

function showToast(msg) {
  const el = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  el.classList.remove('opacity-0', 'pointer-events-none');
  setTimeout(() => el.classList.add('opacity-0', 'pointer-events-none'), 3000);
}

function openModal(html) {
  document.getElementById('modal-content').innerHTML = html;
  const bd = document.getElementById('modal-backdrop');
  bd.classList.remove('hidden');
  bd.classList.add('flex');
  if (window.lucide) lucide.createIcons();
}

function closeModal() {
  const bd = document.getElementById('modal-backdrop');
  bd.classList.add('hidden');
  bd.classList.remove('flex');
}

document.getElementById('modal-backdrop').addEventListener('click', (e) => {
  if (e.target.id === 'modal-backdrop') closeModal();
});

// Currency Formatting
function fmtMoney(inrAmount) {
  const amt = Number(inrAmount) || 0;
  if (state.currency === 'INR' || !state.fxRate || state.fxRate === 1) {
    return `₹${Math.round(amt).toLocaleString('en-IN')}`;
  }
  const converted = amt * state.fxRate;
  return `${state.currency} ${converted.toFixed(0)}`;
}

// Haversine Distance (km)
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getIATA(city) {
  const key = (city || '').toLowerCase().split(',')[0].trim();
  return IATA_MAP[key] || key.slice(0, 3).toUpperCase();
}

// Smart Booking Deep-Links
function buildDeepLinks(origin, destination, checkIn, checkOut, guests = 2) {
  const oIATA = getIATA(origin);
  const dIATA = getIATA(destination);
  const destEnc = encodeURIComponent(destination);
  const origEnc = encodeURIComponent(origin.split(',')[0]);
  const ci = checkIn || '2027-01-16';
  const co = checkOut || '2027-01-18';
  const compactCI = ci.replaceAll('-', '');
  const compactCO = co.replaceAll('-', '');

  return {
    flights: [
      { name: 'Google Flights', url: `https://www.google.com/travel/flights?q=Flights+from+${oIATA}+to+${dIATA}+on+${ci}` },
      { name: 'Skyscanner', url: `https://www.skyscanner.co.in/transport/flights/${oIATA.toLowerCase()}/${dIATA.toLowerCase()}/${compactCI.slice(2)}/` },
      { name: 'MakeMyTrip', url: `https://www.makemytrip.com/flight/search?itinerary=${oIATA}-${dIATA}-${ci}&tripType=O&paxType=A-${guests}_C-0_I-0&intl=false&cabinClass=E` },
      { name: 'Goibibo', url: `https://www.goibibo.com/flights/air-${oIATA}-${dIATA}-${compactCI}--${guests}-0-0-E-D/` }
    ],
    hotels: [
      { name: 'Booking.com', url: `https://www.booking.com/searchresults.html?ss=${destEnc}&checkin=${ci}&checkout=${co}&group_adults=${guests}` },
      { name: 'Agoda', url: `https://www.agoda.com/search?city=${destEnc}&checkIn=${ci}&checkOut=${co}&adults=${guests}` },
      { name: 'Trip.com', url: `https://www.trip.com/hotels/list?keyword=${destEnc}&checkIn=${ci}&checkOut=${co}&adult=${guests}` },
      { name: 'MakeMyTrip', url: `https://www.makemytrip.com/hotels/hotel-listing/?city=${destEnc}&checkin=${ci}&checkout=${co}&roomStayQualifier=${guests}e0e` }
    ],
    ground: [
      { name: 'IRCTC Trains', url: `https://www.irctc.co.in/nget/train-search` },
      { name: 'redBus', url: `https://www.redbus.in/bus-tickets/${origEnc.toLowerCase()}-to-${destEnc.toLowerCase()}` },
      { name: 'AbhiBus', url: `https://www.abhibus.com/buses/${origEnc.toLowerCase()}-to-${destEnc.toLowerCase()}` }
    ],
    activities: [
      { name: 'GuruWalk', url: `https://www.guruwalk.com/search?query=${destEnc}` },
      { name: 'GetYourGuide', url: `https://www.getyourguide.com/s/?q=${destEnc}` },
      { name: 'Klook', url: `https://www.klook.com/en-IN/search/result/?query=${destEnc}` }
    ]
  };
}

// ==========================================
// LEAFLET MAP + OSRM ROUTING
// ==========================================
function initMap() {
  if (map) return;
  const el = document.getElementById('main-map');
  if (!el) return;

  map = L.map('main-map', { zoomControl: false }).setView([12.2, 79.9], 9);
  L.control.zoom({ position: 'bottomright' }).addTo(map);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(map);

  markerLayer = L.layerGroup().addTo(map);
  routeLayer = L.layerGroup().addTo(map);
}

async function updateMapForActiveTrip() {
  initMap();
  if (!map) return;

  markerLayer.clearLayers();
  routeLayer.clearLayers();

  const trip = getActiveTrip();
  if (!trip) return;

  // Build Day Filter Pills
  const filterBar = document.getElementById('map-day-filters');
  if (filterBar) {
    filterBar.innerHTML = `
      <button onclick="window.setDayFilter('all')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${state.activeDayFilter === 'all' ? 'bg-emerald-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-[#1F2937]'}">All Days</button>
      ${trip.days.map((d, idx) => `
        <button onclick="window.setDayFilter(${idx})" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition flex items-center gap-1.5 ${state.activeDayFilter === idx ? 'bg-emerald-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-[#1F2937]'}">
          <span class="w-2 h-2 rounded-full" style="background:${DAY_COLORS[idx % DAY_COLORS.length]}"></span>${d.label}
        </button>
      `).join('')}
    `;
  }

  let totalStops = 0;
  let totalDistKm = 0;
  const allCoords = [];

  for (let dIdx = 0; dIdx < trip.days.length; dIdx++) {
    if (state.activeDayFilter !== 'all' && state.activeDayFilter !== dIdx) continue;
    const day = trip.days[dIdx];
    const color = DAY_COLORS[dIdx % DAY_COLORS.length];
    const dayCoords = [];

    day.stops.forEach((stop, sIdx) => {
      if (typeof stop.lat !== 'number' || typeof stop.lng !== 'number') return;
      totalStops++;
      const ll = [stop.lat, stop.lng];
      allCoords.push(ll);
      dayCoords.push(ll);

      const icon = L.divIcon({
        className: '',
        html: `<div class="custom-marker" style="background:${color}">${sIdx + 1}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = L.marker(ll, { icon }).addTo(markerLayer);
      marker.bindPopup(`
        <div class="text-xs font-sans">
          <strong class="block text-sm mb-0.5">${sIdx + 1}. ${stop.title}</strong>
          <span class="text-gray-500">${day.label} • ${stop.startTime || ''} • ${fmtMoney(stop.estimatedCostINR)}</span>
        </div>
      `);
      marker.on('click', () => {
        const card = document.querySelector(`[data-stop-id="${stop.id}"]`);
        if (card) {
          document.querySelectorAll('.stop-card').forEach(c => c.classList.remove('highlighted'));
          card.classList.add('highlighted');
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });

    // Draw OSRM Route (with straight-line fallback)
    if (dayCoords.length >= 2) {
      let routed = false;
      try {
        const coordStr = dayCoords.map(c => `${c[1]},${c[0]}`).join(';');
        const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`);
        if (res.ok) {
          const data = await res.json();
          if (data.routes && data.routes[0]) {
            const route = data.routes[0];
            totalDistKm += route.distance / 1000;
            L.geoJSON(route.geometry, { style: { color, weight: 4, opacity: 0.85 } }).addTo(routeLayer);
            routed = true;
          }
        }
      } catch { /* fallback below */ }

      if (!routed) {
        L.polyline(dayCoords, { color, weight: 3, dashArray: '6, 8', opacity: 0.8 }).addTo(routeLayer);
        for (let i = 1; i < dayCoords.length; i++) {
          totalDistKm += haversineKm(dayCoords[i - 1][0], dayCoords[i - 1][1], dayCoords[i][0], dayCoords[i][1]);
        }
      }
    }
  }

  document.getElementById('stat-stops').textContent = totalStops;
  document.getElementById('stat-distance').textContent = `${totalDistKm.toFixed(1)} km`;

  if (allCoords.length > 0) {
    map.fitBounds(L.latLngBounds(allCoords), { padding: [45, 45], maxZoom: 13 });
  }
}

window.setDayFilter = (filter) => {
  state.activeDayFilter = filter;
  updateMapForActiveTrip();
};

window.focusStop = (lat, lng, id) => {
  if (!map) return;
  map.setView([lat, lng], 14, { animate: true });
  document.querySelectorAll('.stop-card').forEach(c => c.classList.remove('highlighted'));
  const el = document.querySelector(`[data-stop-id="${id}"]`);
  if (el) el.classList.add('highlighted');
};

// Nearest-Neighbor Route Optimization
window.optimizeDayRoute = (dayIdx) => {
  const trip = getActiveTrip();
  const day = trip.days[dayIdx];
  if (!day || day.stops.length < 3) {
    showToast('Need at least 3 stops to optimize route.');
    return;
  }
  const remaining = [...day.stops];
  const ordered = [remaining.shift()];
  while (remaining.length) {
    const last = ordered[ordered.length - 1];
    let bestIdx = 0;
    let bestDist = Infinity;
    remaining.forEach((s, idx) => {
      const d = haversineKm(last.lat, last.lng, s.lat, s.lng);
      if (d < bestDist) { bestDist = d; bestIdx = idx; }
    });
    ordered.push(remaining.splice(bestIdx, 1)[0]);
  }
  day.stops = ordered;
  saveState();
  renderView();
  updateMapForActiveTrip();
  showToast(`Optimized ${day.label} to minimize backtracking.`);
};

// ==========================================
// GEMINI API CLIENT
// ==========================================
function safeParseJson(rawText) {
  let clean = rawText.trim().replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const firstBrace = clean.indexOf('{');
  const lastBrace = clean.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1) clean = clean.slice(firstBrace, lastBrace + 1);
  return JSON.parse(clean);
}

async function callGemini(prompt) {
  const key = state.settings.geminiApiKey.trim();
  if (!key) throw new Error('Gemini API key missing. Add it in Settings first.');
  const model = state.settings.geminiModel || 'gemini-3.5-flash-lite';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.7 }
    })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `API Error ${res.status}`);
  }
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return safeParseJson(text);
}

// ==========================================
// VIEWS
// ==========================================
function renderTripsView(container) {
  const trip = getActiveTrip();
  const links = buildDeepLinks(trip.origin, trip.destination, trip.startDate, trip.endDate, trip.travelers);

  container.innerHTML = `
    <div class="flex flex-wrap items-start justify-between gap-3 mb-5">
      <div>
        <div class="flex items-center gap-2">
          <select id="trip-switcher" class="bg-transparent text-xl font-bold tracking-tight focus:outline-none cursor-pointer">
            ${state.trips.map(t => `<option value="${t.id}" ${t.id === trip.id ? 'selected' : ''} class="dark:bg-[#111827]">${t.title}</option>`).join('')}
          </select>
        </div>
        <p class="text-xs text-gray-500 dark:text-slate-400 mt-1">
          ${trip.origin} → <strong class="text-emerald-500">${trip.destination}</strong> • ${trip.startDate} to ${trip.endDate} • ${trip.travelers} travelers • ${trip.travelMode}
        </p>
      </div>
      <div class="flex items-center gap-2 no-print">
        <button onclick="window.openAddStopModal(0)" class="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add Stop
        </button>
        <button onclick="window.openLogBookingModal()" class="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-[#1F2937] hover:border-emerald-500 text-xs font-medium flex items-center gap-1.5">
          <i data-lucide="bookmark-plus" class="w-3.5 h-3.5"></i> Log Booking
        </button>
      </div>
    </div>

    <!-- Natural Language Tweak Bar -->
    <form id="tweak-form" class="mb-6 flex gap-2 no-print">
      <input id="tweak-input" type="text" placeholder="Ask AI to tweak itinerary (e.g. 'Swap Day 2 afternoon for an indoor rainy-day option')..."
        class="flex-1 px-3.5 py-2 rounded-xl text-xs bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937] focus:border-emerald-500 focus:outline-none" />
      <button type="submit" class="px-3.5 py-2 rounded-xl bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white text-xs font-semibold transition flex items-center gap-1.5">
        <i data-lucide="wand-2" class="w-3.5 h-3.5"></i> Tweak
      </button>
    </form>

    <!-- Day Cards -->
    <div class="space-y-6" id="days-container">
      ${trip.days.map((day, dIdx) => {
        const color = DAY_COLORS[dIdx % DAY_COLORS.length];
        const dayBookings = (trip.bookings || []).filter(b => b.dayIndex === dIdx);
        return `
        <div class="rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937] p-4 shadow-sm">
          <div class="flex items-center justify-between mb-3 pb-2.5 border-b border-gray-100 dark:border-[#1F2937]">
            <div class="flex items-center gap-2.5">
              <span class="w-3 h-3 rounded-full" style="background:${color}"></span>
              <h2 class="font-bold text-sm">${day.label}: <span class="font-medium text-gray-500 dark:text-slate-400">${day.theme || 'Planned Exploration'}</span></h2>
            </div>
            <div class="flex items-center gap-1.5 no-print">
              <button onclick="window.optimizeDayRoute(${dIdx})" title="Optimize Route Order" class="px-2 py-1 rounded-md text-[11px] font-medium bg-gray-100 dark:bg-[#0B1120] hover:text-emerald-500 flex items-center gap-1">
                <i data-lucide="route" class="w-3 h-3"></i> Optimize
              </button>
              <button onclick="window.openAddStopModal(${dIdx})" class="px-2 py-1 rounded-md text-[11px] font-medium bg-gray-100 dark:bg-[#0B1120] hover:text-emerald-500">+ Stop</button>
            </div>
          </div>

          ${dayBookings.map(b => `
            <div class="mb-3 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs">
              <div class="flex items-center gap-2">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500"></i>
                <div>
                  <strong>${b.title}</strong> <span class="text-emerald-500 font-mono text-[10px]">[${b.provider} • ${b.ref}]</span>
                  <p class="text-[11px] text-gray-500 dark:text-slate-400">${b.notes || ''}</p>
                </div>
              </div>
              <span class="font-semibold">${fmtMoney(b.priceINR)}</span>
            </div>
          `).join('')}

          <div class="timeline-list space-y-2.5" data-day-index="${dIdx}">
            ${day.stops.map((stop, sIdx) => `
              <div data-stop-id="${stop.id}" onclick="window.focusStop(${stop.lat}, ${stop.lng}, '${stop.id}')"
                class="stop-card cursor-pointer rounded-xl p-3 bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937] hover:border-emerald-500/50">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-start gap-2.5">
                    <div class="w-6 h-6 shrink-0 rounded-full text-white text-[11px] font-bold flex items-center justify-center mt-0.5" style="background:${color}">${sIdx + 1}</div>
                    <div>
                      <div class="flex flex-wrap items-center gap-2">
                        <h3 class="font-semibold text-sm">${stop.title}</h3>
                        <span class="text-[10px] px-1.5 py-0.5 rounded bg-gray-200 dark:bg-[#1F2937] text-gray-600 dark:text-slate-300">${stop.category}</span>
                      </div>
                      <p class="text-[11px] text-gray-500 dark:text-slate-400 mt-0.5">
                        ${stop.startTime || '09:00'} • ${stop.durationMinutes || 60} mins • <strong class="text-gray-700 dark:text-slate-200">${fmtMoney(stop.estimatedCostINR)}</strong>
                      </p>
                      ${stop.notes ? `<p class="text-xs text-gray-600 dark:text-slate-300 mt-1.5">${stop.notes}</p>` : ''}
                      ${stop.bookingTip ? `<p class="text-[11px] text-emerald-500 mt-1">💡 ${stop.bookingTip}</p>` : ''}
                      ${stop.suggestedTransportToNext && sIdx < day.stops.length - 1 ? `<p class="text-[10px] text-gray-400 dark:text-slate-500 mt-1.5">↓ Next: ${stop.suggestedTransportToNext}</p>` : ''}
                    </div>
                  </div>
                  <div class="flex items-center gap-1 no-print" onclick="event.stopPropagation()">
                    <a href="${links.activities[0].url}" target="_blank" title="Search tours on GuruWalk" class="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-[#1F2937] text-gray-400 hover:text-emerald-500"><i data-lucide="external-link" class="w-3.5 h-3.5"></i></a>
                    <button onclick="window.deleteStop(${dIdx}, '${stop.id}')" class="p-1.5 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-500"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      }).join('')}
    </div>
  `;

  // Wire trip switcher
  document.getElementById('trip-switcher')?.addEventListener('change', (e) => {
    state.activeTripId = e.target.value;
    state.activeDayFilter = 'all';
    saveState();
    renderView();
    updateMapForActiveTrip();
  });

  // Wire AI Tweak Form
  document.getElementById('tweak-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const request = document.getElementById('tweak-input').value.trim();
    if (!request) return;
    showToast('Asking Gemini to tweak your itinerary...');
    try {
      const prompt = `You are a travel planner AI. Update this JSON trip itinerary based on the user's instruction: "${request}". Keep exact JSON structure (days array with dayNumber, label, theme, stops array with id, title, category, lat, lng, startTime, durationMinutes, estimatedCostINR, notes, bookingTip, suggestedTransportToNext). Return ONLY valid JSON.\n\nCurrent Trip:\n${JSON.stringify({ destination: trip.destination, days: trip.days })}`;
      const result = await callGemini(prompt);
      if (result.days && Array.isArray(result.days)) {
        trip.days = result.days;
        saveState();
        renderView();
        updateMapForActiveTrip();
        showToast('Itinerary updated!');
      }
    } catch (err) {
      showToast(`Error: ${err.message}`);
    }
  });

  // Wire SortableJS Drag-and-Drop across days
  sortableInstances.forEach(s => s.destroy());
  sortableInstances = [];
  document.querySelectorAll('.timeline-list').forEach(listEl => {
    const inst = new Sortable(listEl, {
      group: 'trip-days',
      animation: 150,
      ghostClass: 'sortable-ghost',
      onEnd: () => {
        const newDays = [];
        const allStopsMap = {};
        trip.days.forEach(d => d.stops.forEach(s => { allStopsMap[s.id] = s; }));
        document.querySelectorAll('.timeline-list').forEach((el, idx) => {
          const orderedIds = Array.from(el.children).map(c => c.getAttribute('data-stop-id')).filter(Boolean);
          newDays[idx] = { ...trip.days[idx], stops: orderedIds.map(id => allStopsMap[id]).filter(Boolean) };
        });
        trip.days = newDays;
        saveState();
        updateMapForActiveTrip();
        showToast('Timeline reordered & map updated.');
      }
    });
    sortableInstances.push(inst);
  });
}

function renderPlannerView(container) {
  const prefillDest = sessionStorage.getItem('prefill_dest') || '';
  if (prefillDest) sessionStorage.removeItem('prefill_dest');

  const visitedNames = state.visitedPlaces.filter(p => p.status === 'visited').map(p => p.name).join(', ');

  container.innerHTML = `
    <div class="max-w-2xl">
      <div class="mb-5">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-emerald-500">GuruWalk-Style Guided Brief</span>
        <h2 class="text-2xl font-bold tracking-tight mt-0.5">AI Trip Generator</h2>
        <p class="text-xs text-gray-500 dark:text-slate-400 mt-1">Generate a realistic, timed, budgeted itinerary with live map coordinates using Gemini.</p>
      </div>

      <form id="ai-planner-form" class="space-y-4 bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937] rounded-2xl p-5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-medium mb-1">Trip Scope</label>
            <select name="scope" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]">
              <option>Domestic (India)</option>
              <option>International</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Origin City</label>
            <input name="origin" value="${state.settings.defaultOrigin}" required class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Destination(s)</label>
            <input name="destination" value="${prefillDest}" placeholder="e.g. Munnar, Kerala or Kyoto, Japan" required class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="block text-xs font-medium mb-1">Days</label>
              <input name="days" type="number" min="1" max="10" value="3" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
            </div>
            <div>
              <label class="block text-xs font-medium mb-1">Travelers</label>
              <input name="travelers" type="number" min="1" max="12" value="2" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Start Date</label>
            <input name="startDate" type="date" value="2027-02-12" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Travel Mode</label>
            <select name="travelMode" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]">
              <option>Self-Drive Road Trip (${state.settings.vehicleModel})</option>
              <option>Flight</option>
              <option>Train</option>
              <option>Bus</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Budget Tier</label>
            <select name="budgetTier" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]">
              <option>Mid-Range</option>
              <option>Budget</option>
              <option>Luxury</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Daily Pace</label>
            <select name="pace" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]">
              <option>Balanced</option>
              <option>Relaxed</option>
              <option>Packed</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-medium mb-1.5">Interests</label>
          <input name="interests" value="Food & Local Markets, Nature & Beaches, Culture/History" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
        </div>

        <label class="flex items-center gap-2 text-xs text-gray-600 dark:text-slate-300 cursor-pointer">
          <input type="checkbox" name="excludeVisited" checked class="accent-emerald-500 rounded" />
          Exclude previously visited places (${visitedNames || 'none yet'})
        </label>

        <button id="generate-btn" type="submit" class="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm transition flex items-center justify-center gap-2">
          <i data-lucide="sparkles" class="w-4 h-4"></i> Generate Itinerary with Gemini (${state.settings.geminiModel})
        </button>
      </form>
    </div>
  `;

  document.getElementById('ai-planner-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('generate-btn');
    const fd = new FormData(e.target);
    const origin = fd.get('origin');
    const destination = fd.get('destination');
    const daysCount = Number(fd.get('days')) || 3;
    const travelers = Number(fd.get('travelers')) || 2;
    const startDate = fd.get('startDate');
    const travelMode = fd.get('travelMode');
    const budgetTier = fd.get('budgetTier');
    const pace = fd.get('pace');
    const interests = fd.get('interests');
    const exclude = fd.get('excludeVisited') ? `Avoid repeating these already-visited places: ${visitedNames}.` : '';

    btn.disabled = true;
    btn.innerHTML = 'Generating itinerary...';

    try {
      const prompt = `Create a realistic ${daysCount}-day ${budgetTier} (${pace} pace) trip itinerary from ${origin} to ${destination} for ${travelers} traveler(s) via ${travelMode}. Interests: ${interests}. ${exclude}
Return ONLY strict JSON matching this schema:
{
  "title": "Trip Title",
  "distanceKm": 300,
  "tollsINR": 500,
  "targetBudgetINR": 25000,
  "days": [
    {
      "dayNumber": 1,
      "label": "Day 1",
      "theme": "Theme",
      "stops": [
        {
          "id": "unique-id",
          "title": "Place Name",
          "category": "Food|Nature|Culture|Shopping|Beach",
          "lat": 12.34,
          "lng": 79.56,
          "startTime": "09:00",
          "durationMinutes": 90,
          "estimatedCostINR": 500,
          "notes": "Brief description",
          "bookingTip": "Helpful tip",
          "suggestedTransportToNext": "Drive (15 km / 25m)"
        }
      ]
    }
  ]
}`;
      const result = await callGemini(prompt);
      const endDateObj = new Date(startDate);
      endDateObj.setDate(endDateObj.getDate() + Math.max(0, daysCount - 1));
      const newTrip = {
        id: 'trip-' + Date.now(),
        title: result.title || `${destination} Getaway`,
        origin,
        destination,
        startDate,
        endDate: endDateObj.toISOString().split('T')[0],
        travelers,
        travelMode,
        distanceKm: result.distanceKm || 0,
        tollsINR: result.tollsINR || 0,
        targetBudgetINR: result.targetBudgetINR || 25000,
        currencyCode: 'INR',
        bookings: [],
        days: result.days || []
      };
      state.trips.unshift(newTrip);
      state.activeTripId = newTrip.id;
      state.activeView = 'trips';
      state.activeDayFilter = 'all';
      saveState();
      renderView();
      updateMapForActiveTrip();
      showToast('AI Trip generated successfully!');
    } catch (err) {
      showToast(`Generation failed: ${err.message}`);
    } finally {
      btn.disabled = false;
      btn.innerHTML = `<i data-lucide="sparkles" class="w-4 h-4"></i> Generate Itinerary with Gemini (${state.settings.geminiModel})`;
      if (window.lucide) lucide.createIcons();
    }
  });
}

function renderVisitedView(container) {
  const countriesVisited = state.visitedPlaces.filter(p => p.type === 'Country' && p.status === 'visited').length;
  const statesVisited = state.visitedPlaces.filter(p => p.type === 'India State' && p.status === 'visited').length;
  const worldPct = ((countriesVisited / 195) * 100).toFixed(1);

  container.innerHTML = `
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Places I've Been</h2>
        <p class="text-xs text-gray-500 dark:text-slate-400">Track visited destinations, bucket list spots, and jump straight into trip planning.</p>
      </div>
      <button onclick="window.openAddVisitedModal()" class="px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5">
        <i data-lucide="map-pin-plus" class="w-3.5 h-3.5"></i> Add Place
      </button>
    </div>

    <div class="grid grid-cols-3 gap-3 mb-6">
      <div class="p-3.5 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937]">
        <p class="text-[11px] text-gray-500 dark:text-slate-400">Countries Visited</p>
        <p class="text-2xl font-bold text-emerald-500 mt-1">${countriesVisited}</p>
      </div>
      <div class="p-3.5 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937]">
        <p class="text-[11px] text-gray-500 dark:text-slate-400">World Explored</p>
        <p class="text-2xl font-bold text-emerald-500 mt-1">${worldPct}%</p>
      </div>
      <div class="p-3.5 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937]">
        <p class="text-[11px] text-gray-500 dark:text-slate-400">Indian States</p>
        <p class="text-2xl font-bold text-emerald-500 mt-1">${statesVisited}</p>
      </div>
    </div>

    <div class="space-y-2.5">
      ${state.visitedPlaces.map(p => {
        const badgeClass = p.status === 'visited'
          ? 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30'
          : p.status === 'bucket'
          ? 'bg-amber-500/15 text-amber-500 border-amber-500/30'
          : 'bg-gray-200 dark:bg-[#1F2937] text-gray-500';
        return `
        <div class="p-3.5 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937] flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2">
              <h3 class="font-semibold text-sm">${p.name}</h3>
              <span class="text-[10px] text-gray-400">${p.type}</span>
              <span class="text-[10px] px-2 py-0.5 rounded-full border font-medium capitalize ${badgeClass}">${p.status}</span>
            </div>
            ${p.notes ? `<p class="text-xs text-gray-500 dark:text-slate-400 mt-1">${p.notes} ${p.date ? `(${p.date})` : ''}</p>` : ''}
          </div>
          <div class="flex items-center gap-2">
            <button onclick="window.cycleVisitedStatus('${p.id}')" class="px-2.5 py-1 rounded-lg text-[11px] border border-gray-200 dark:border-[#1F2937] hover:border-emerald-500">Toggle Status</button>
            ${p.status !== 'visited' ? `<button onclick="window.planHere('${p.name}')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-500 text-white">Plan Trip Here</button>` : ''}
          </div>
        </div>
      `;
      }).join('')}
    </div>
  `;
}

function renderBookingsView(container) {
  const trip = getActiveTrip();
  const links = buildDeepLinks(trip.origin, trip.destination, trip.startDate, trip.endDate, trip.travelers);

  const renderLinkGroup = (title, icon, items) => `
    <div class="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937]">
      <h3 class="font-semibold text-sm flex items-center gap-2 mb-3"><i data-lucide="${icon}" class="w-4 h-4 text-emerald-500"></i> ${title}</h3>
      <div class="flex flex-wrap gap-2">
        ${items.map(i => `
          <a href="${i.url}" target="_blank" rel="noopener noreferrer"
            class="px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937] hover:border-emerald-500 hover:text-emerald-500 transition flex items-center gap-1.5">
            ${i.name} <i data-lucide="external-link" class="w-3 h-3"></i>
          </a>
        `).join('')}
      </div>
    </div>
  `;

  container.innerHTML = `
    <div class="mb-5">
      <h2 class="text-2xl font-bold tracking-tight">Booking Hub</h2>
      <p class="text-xs text-gray-500 dark:text-slate-400">One-click pre-filled searches for <strong>${trip.origin} → ${trip.destination}</strong> (${trip.startDate} to ${trip.endDate}, ${trip.travelers} guests).</p>
    </div>

    <div class="space-y-4">
      ${renderLinkGroup('Flights', 'plane', links.flights)}
      ${renderLinkGroup('Stays & Hotels', 'bed-double', links.hotels)}
      ${renderLinkGroup('Buses & Trains (India)', 'train-front', links.ground)}
      ${renderLinkGroup('Activities & Walking Tours', 'compass', links.activities)}
    </div>

    <div class="mt-6 p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937]">
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-semibold text-sm">Logged Confirmations</h3>
        <button onclick="window.openLogBookingModal()" class="text-xs text-emerald-500 font-semibold">+ Log Booking</button>
      </div>
      ${(trip.bookings || []).length === 0 ? `<p class="text-xs text-gray-500">No bookings logged yet.</p>` : `
        <div class="space-y-2">
          ${trip.bookings.map(b => `
            <div class="p-3 rounded-xl bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937] flex justify-between text-xs">
              <div><strong>${b.title}</strong> • ${b.provider} <span class="font-mono text-emerald-500">(${b.ref})</span><p class="text-gray-500">${b.notes || ''}</p></div>
              <span class="font-semibold">${fmtMoney(b.priceINR)}</span>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;
}

function renderBudgetView(container) {
  const trip = getActiveTrip();
  const stopCost = trip.days.reduce((sum, d) => sum + d.stops.reduce((s, x) => s + (Number(x.estimatedCostINR) || 0), 0), 0);
  const bookingsCost = (trip.bookings || []).reduce((sum, b) => sum + (Number(b.priceINR) || 0), 0);
  const isRoadTrip = (trip.travelMode || '').toLowerCase().includes('road') || (trip.travelMode || '').toLowerCase().includes('drive');
  const fuelCost = isRoadTrip ? Math.round(((trip.distanceKm || 0) / (state.settings.mileageKmpl || 15)) * (state.settings.fuelPricePerLitre || 101)) : 0;
  const tollsCost = isRoadTrip ? (trip.tollsINR || 0) : 0;
  const grandTotal = stopCost + bookingsCost + fuelCost + tollsCost;

  container.innerHTML = `
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Budget & Road-Trip Fuel</h2>
        <p class="text-xs text-gray-500 dark:text-slate-400">Live breakdown for ${trip.title}</p>
      </div>
      <select id="currency-select" class="px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937]">
        ${['INR', 'USD', 'EUR', 'SGD', 'THB', 'JPY'].map(c => `<option value="${c}" ${state.currency === c ? 'selected' : ''}>${c}</option>`).join('')}
      </select>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      <div class="p-3.5 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937]">
        <p class="text-[11px] text-gray-500">Activities & Food</p>
        <p class="text-lg font-bold mt-1">${fmtMoney(stopCost)}</p>
      </div>
      <div class="p-3.5 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937]">
        <p class="text-[11px] text-gray-500">Booked Stays/Travel</p>
        <p class="text-lg font-bold mt-1">${fmtMoney(bookingsCost)}</p>
      </div>
      <div class="p-3.5 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937]">
        <p class="text-[11px] text-gray-500">Fuel & Tolls</p>
        <p class="text-lg font-bold mt-1">${fmtMoney(fuelCost + tollsCost)}</p>
      </div>
      <div class="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
        <p class="text-[11px] text-emerald-500 font-medium">Grand Total</p>
        <p class="text-lg font-bold text-emerald-500 mt-1">${fmtMoney(grandTotal)}</p>
      </div>
    </div>

    <div class="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937] text-xs space-y-2">
      <h3 class="font-semibold text-sm mb-2">Vehicle Fuel Estimator</h3>
      <p>Vehicle: <strong>${state.settings.vehicleModel}</strong> (${state.settings.fuelType}, ${state.settings.mileageKmpl} km/L)</p>
      <p>Trip Distance: <strong>${trip.distanceKm || 0} km</strong> • Estimated Fuel: <strong>${fmtMoney(fuelCost)}</strong> • Estimated Tolls: <strong>${fmtMoney(tollsCost)}</strong></p>
    </div>
  `;

  document.getElementById('currency-select')?.addEventListener('change', async (e) => {
    const code = e.target.value;
    state.currency = code;
    if (code === 'INR') {
      state.fxRate = 1;
    } else {
      try {
        const res = await fetch('https://open.er-api.com/v6/latest/INR');
        const data = await res.json();
        state.fxRate = data.rates?.[code] || 1;
      } catch {
        showToast('Could not fetch live FX rate; showing INR.');
        state.fxRate = 1;
      }
    }
    saveState();
    renderView();
  });
}

function renderSettingsView(container) {
  container.innerHTML = `
    <div class="max-w-xl space-y-5">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Settings & Backups</h2>
        <p class="text-xs text-gray-500 dark:text-slate-400">Your API key and trips stay securely in your browser's localStorage.</p>
      </div>

      <form id="settings-form" class="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937] space-y-4">
        <div>
          <label class="block text-xs font-medium mb-1">Google AI Studio (Gemini) API Key</label>
          <input name="geminiApiKey" type="password" value="${state.settings.geminiApiKey}" placeholder="AIza..."
            class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1">Gemini Model</label>
          <select name="geminiModel" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]">
            ${['gemini-3.5-flash-lite', 'gemini-helium', 'gemini-4-neon'].map(m => `<option value="${m}" ${state.settings.geminiModel === m ? 'selected' : ''}>${m}</option>`).join('')}
          </select>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium mb-1">Default Vehicle</label>
            <input name="vehicleModel" value="${state.settings.vehicleModel}" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Mileage (km/L)</label>
            <input name="mileageKmpl" type="number" step="0.5" value="${state.settings.mileageKmpl}" class="w-full px-3 py-2 rounded-lg text-xs bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
          </div>
        </div>
        <button type="submit" class="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-600">Save Settings</button>
      </form>

      <div class="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1F2937] space-y-3">
        <h3 class="font-semibold text-sm">JSON Backup & Restore</h3>
        <div class="flex flex-wrap gap-2">
          <button onclick="window.exportDataJson()" class="px-3.5 py-2 rounded-lg text-xs font-medium bg-gray-100 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937] hover:border-emerald-500">Export Backup (.json)</button>
          <label class="px-3.5 py-2 rounded-lg text-xs font-medium bg-gray-100 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937] hover:border-emerald-500 cursor-pointer">
            Import Backup
            <input type="file" accept=".json" class="hidden" onchange="window.importDataJson(event)" />
          </label>
        </div>
      </div>
    </div>
  `;

  document.getElementById('settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.settings.geminiApiKey = fd.get('geminiApiKey').trim();
    state.settings.geminiModel = fd.get('geminiModel');
    state.settings.vehicleModel = fd.get('vehicleModel');
    state.settings.mileageKmpl = Number(fd.get('mileageKmpl')) || 15;
    saveState();
    showToast('Settings saved locally.');
  });
}

// ==========================================
// GLOBAL ACTIONS & MODALS
// ==========================================
window.openAddStopModal = (dayIdx) => {
  openModal(`
    <h3 class="font-bold text-base mb-3">Add Stop to Day ${dayIdx + 1}</h3>
    <form id="add-stop-form" class="space-y-3 text-xs">
      <input name="title" placeholder="Place name" required class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
      <div class="grid grid-cols-2 gap-2">
        <input name="startTime" type="time" value="14:00" class="px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
        <input name="cost" type="number" placeholder="Cost (INR)" value="500" class="px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
        <input name="lat" type="number" step="any" placeholder="Latitude (e.g. 11.93)" value="11.934" required class="px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
        <input name="lng" type="number" step="any" placeholder="Longitude (e.g. 79.83)" value="79.830" required class="px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
      </div>
      <textarea name="notes" placeholder="Notes..." class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]"></textarea>
      <div class="flex justify-end gap-2">
        <button type="button" onclick="document.getElementById('modal-backdrop').click()" class="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-[#1F2937]">Cancel</button>
        <button type="submit" class="px-4 py-1.5 rounded-lg bg-emerald-500 text-white font-semibold">Add Stop</button>
      </div>
    </form>
  `);
  document.getElementById('add-stop-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const trip = getActiveTrip();
    trip.days[dayIdx].stops.push({
      id: 's-' + Date.now(),
      title: fd.get('title'),
      category: 'Sightseeing',
      startTime: fd.get('startTime'),
      durationMinutes: 60,
      estimatedCostINR: Number(fd.get('cost')) || 0,
      lat: Number(fd.get('lat')),
      lng: Number(fd.get('lng')),
      notes: fd.get('notes')
    });
    saveState();
    closeModal();
    renderView();
    updateMapForActiveTrip();
  });
};

window.deleteStop = (dayIdx, stopId) => {
  const trip = getActiveTrip();
  trip.days[dayIdx].stops = trip.days[dayIdx].stops.filter(s => s.id !== stopId);
  saveState();
  renderView();
  updateMapForActiveTrip();
};

window.openLogBookingModal = () => {
  const trip = getActiveTrip();
  openModal(`
    <h3 class="font-bold text-base mb-3">Log Confirmed Booking</h3>
    <form id="log-booking-form" class="space-y-3 text-xs">
      <input name="title" placeholder="Hotel / Flight / Bus name" required class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
      <div class="grid grid-cols-2 gap-2">
        <input name="provider" placeholder="Provider (e.g. Agoda)" required class="px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
        <input name="ref" placeholder="PNR / Ref #" required class="px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
        <input name="price" type="number" placeholder="Price (INR)" required class="px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
        <select name="dayIndex" class="px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]">
          ${trip.days.map((d, idx) => `<option value="${idx}">${d.label}</option>`).join('')}
        </select>
      </div>
      <textarea name="notes" placeholder="Check-in time, baggage, notes..." class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]"></textarea>
      <div class="flex justify-end gap-2">
        <button type="submit" class="px-4 py-1.5 rounded-lg bg-emerald-500 text-white font-semibold">Save Booking</button>
      </div>
    </form>
  `);
  document.getElementById('log-booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    trip.bookings = trip.bookings || [];
    trip.bookings.push({
      id: 'bk-' + Date.now(),
      dayIndex: Number(fd.get('dayIndex')) || 0,
      title: fd.get('title'),
      provider: fd.get('provider'),
      ref: fd.get('ref'),
      priceINR: Number(fd.get('price')) || 0,
      notes: fd.get('notes')
    });
    saveState();
    closeModal();
    renderView();
    showToast('Booking pinned to timeline!');
  });
};

window.cycleVisitedStatus = (id) => {
  const place = state.visitedPlaces.find(p => p.id === id);
  if (!place) return;
  const order = ['unvisited', 'bucket', 'visited'];
  place.status = order[(order.indexOf(place.status) + 1) % order.length];
  saveState();
  renderView();
};

window.planHere = (name) => {
  sessionStorage.setItem('prefill_dest', name);
  state.activeView = 'planner';
  renderView();
};

window.openAddVisitedModal = () => {
  openModal(`
    <h3 class="font-bold text-base mb-3">Add Place</h3>
    <form id="add-visited-form" class="space-y-3 text-xs">
      <input name="name" placeholder="Country, State, or City" required class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]" />
      <select name="type" class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]">
        <option>Country</option><option>India State</option>
      </select>
      <select name="status" class="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-[#0B1120] border border-gray-200 dark:border-[#1F2937]">
        <option value="visited">Visited</option><option value="bucket">Bucket List</option><option value="unvisited">Unvisited</option>
      </select>
      <button type="submit" class="px-4 py-1.5 rounded-lg bg-emerald-500 text-white font-semibold">Save Place</button>
    </form>
  `);
  document.getElementById('add-visited-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.visitedPlaces.push({
      id: 'pl-' + Date.now(),
      name: fd.get('name'),
      type: fd.get('type'),
      status: fd.get('status'),
      notes: '',
      date: ''
    });
    saveState();
    closeModal();
    renderView();
  });
};

window.exportDataJson = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `atlasflow-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
};

window.importDataJson = (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = JSON.parse(reader.result);
      saveState();
      renderView();
      updateMapForActiveTrip();
      showToast('Backup restored!');
    } catch {
      showToast('Invalid JSON backup file.');
    }
  };
  reader.readAsText(file);
};

// Router & Init
function renderView() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === state.activeView);
  });

  const container = document.getElementById('center-workspace');
  switch (state.activeView) {
    case 'trips': renderTripsView(container); break;
    case 'planner': renderPlannerView(container); break;
    case 'visited': renderVisitedView(container); break;
    case 'bookings': renderBookingsView(container); break;
    case 'budget': renderBudgetView(container); break;
    case 'settings': renderSettingsView(container); break;
  }
  if (window.lucide) lucide.createIcons();
}

function applyTheme() {
  document.documentElement.classList.toggle('dark', state.theme === 'dark');
  const lbl = document.getElementById('theme-label');
  if (lbl) lbl.textContent = state.theme === 'dark' ? 'Dark' : 'Light';
}

// Event Listeners
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.activeView = btn.dataset.view;
    saveState();
    renderView();
  });
});

document.getElementById('theme-toggle')?.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState();
  applyTheme();
});

document.getElementById('print-btn')?.addEventListener('click', () => window.print());

document.getElementById('fit-map-btn')?.addEventListener('click', () => updateMapForActiveTrip());

document.getElementById('mobile-map-toggle')?.addEventListener('click', () => {
  const mp = document.getElementById('map-panel');
  mp.classList.toggle('hidden');
  mp.classList.toggle('flex');
  mp.classList.toggle('fixed');
  mp.classList.toggle('inset-0');
  mp.classList.toggle('z-[450]');
  if (map) setTimeout(() => map.invalidateSize(), 150);
});

// Boot App
applyTheme();
renderView();
updateMapForActiveTrip();
