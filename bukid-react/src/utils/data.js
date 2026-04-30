// utils/data.js — All static content and defaults for Bukid App
// VIDEO IDs last verified: April 2026

// ===== IRRIGATION GUIDES =====
export const IRRIGATION_GUIDES = [
  {
    id: 'bucket',
    icon: '🪣',
    title: 'Bucket Drip Method',
    body: 'A simple and cheap way to water your crops one by one. Best for corn seedlings.',
    steps: [
      'Poke small holes at the bottom of a bucket or bottle',
      'Fill it with water and place it beside the plant',
      'Water drips slowly — less waste, deeper soak',
      'Works for both corn and coconut seedlings',
    ],
  },
  {
    id: 'mulch',
    icon: '🌿',
    title: 'Mulching to Save Water',
    body: 'Cover the soil around your crops with dried leaves, rice straw, or grass.',
    steps: [
      'Cut dried grass or collect rice straw',
      'Spread it 5–8 cm thick around the base of plants',
      'Keeps soil cool and moist for 2x longer',
      'Also prevents weeds from growing',
    ],
  },
  {
    id: 'timing',
    icon: '🕕',
    title: 'Water at the Right Time',
    body: 'Watering during the wrong time wastes water through evaporation.',
    steps: [
      'Best time: Early morning (5am–7am) or late evening (5pm–7pm)',
      'Avoid watering during hot midday sun',
      'After rain, skip watering for 1–2 days',
      'Check soil moisture by pressing finger 2cm into soil',
    ],
  },
  {
    id: 'contour',
    icon: '🏞️',
    title: 'Contour Farming for Slopes',
    body: 'If your farm is on a hillside, plant corn along the slope contour to keep rainwater on your land.',
    steps: [
      'Plant in rows that go across the slope (not downhill)',
      'Water flows along rows instead of washing away',
      'Helps during heavy rain — less erosion',
      'Works great in Cebu hill areas like Sogod',
    ],
  },
  {
    id: 'rainwater',
    icon: '🌧️',
    title: 'Collect Rainwater',
    body: 'Use containers or simple dams to save rainwater for dry days.',
    steps: [
      'Place large drums or tanks under roof drains',
      'Cover them to stop mosquitoes from breeding',
      'Use collected water in dry days (summer months)',
      'Even 1 large drum can water 20 plants',
    ],
  },
]

// ===== VIDEOS =====
// All IDs verified April 2026.
// To update: replace the "id" with a YouTube video ID from the URL
// e.g. https://youtube.com/watch?v=XXXXXXXXX → id: "XXXXXXXXX"
//
// IMPORTANT: Some videos block embedding. If a video shows
// "Video unavailable", replace its ID with another working one.
// Use the EMBED TEST URL to check: https://www.youtube.com/embed/VIDEO_ID

export const VIDEOS = [
  // ── CORN FARMING ──────────────────────────────────────────
  {
    id: 'HQQ8AHOxNdw',
    title: 'Corn Farming in the Philippines: Complete Guide',
    description: 'Full walkthrough from land preparation to harvest — seeds, fertilizing, and best practices.',
    category: 'Corn Farming',
    channel: 'Agribusiness PH',
    duration: '15:00',
    year: '2018',
  },
  {
    id: 'iiVLyndKync',
    title: 'Growing and Harvesting Corn in the Philippines',
    description: 'Practical guide on growing mais — planting, caring, and harvesting corn for Filipino farmers.',
    category: 'Corn Farming',
    channel: 'Farming Philippines',
    duration: '12:00',
    year: '2023',
  },
  {
    id: '4Euc8cT-UhA',
    title: 'Successful Rice and Corn Farmer Story',
    description: "Learn from Danny Mateo's success in rice and corn farming. Inspirational and practical.",
    category: 'Corn Farming',
    channel: 'Agribusiness How It Works',
    duration: '10:00',
    year: '2016',
  },

  // ── COCONUT FARMING ───────────────────────────────────────
  {
    id: 'IoIEUqAiSdU',
    title: 'Inside a Philippine Coconut Farm — Harvest & Processing',
    description: 'Exclusive look at Alvarez Coconut Farm in the Philippines — harvesting and processing copra.',
    category: 'Coconut Farming',
    channel: 'Coconut Farm PH',
    duration: '14:00',
    year: '2023',
  },
  {
    id: 'd0PkB45Hda4',
    title: 'Coconut Farming: Increasing Your Harvest',
    description: 'How to properly fertilize coconut trees to boost harvest. Step-by-step fertilization guide.',
    category: 'Coconut Farming',
    channel: 'Agribusiness How It Works',
    duration: '8:00',
    year: '2018',
  },
  {
    id: '5ZOqTibzREQ',
    title: 'Coconut Harvesting — Butuan City Philippines',
    description: 'Real coconut farm harvesting process from Mindanao. See how local farmers work day-to-day.',
    category: 'Coconut Farming',
    channel: 'Defel Almine',
    duration: '10:00',
    year: '2022',
  },

  // ── WATER MANAGEMENT ──────────────────────────────────────
  {
    id: 'Elimzt9l-fg',
    title: 'How to Install Drip Irrigation for Small Farms',
    description: 'Step-by-step drip irrigation setup for small and medium farms. Materials needed and full installation.',
    category: 'Water Management',
    channel: 'Farm Irrigation Guide',
    duration: '18:00',
    year: '2025',
  },
  {
    id: 'Ulf8E1XnhgI',
    title: '5 Smart Irrigation Systems for Farmers',
    description: 'Five practical irrigation solutions to save water and maximize crop productivity.',
    category: 'Water Management',
    channel: 'Modern Farming',
    duration: '11:00',
    year: '2024',
  },
  {
    id: 'ba0In5ezHXc',
    title: 'Water Management in Agriculture',
    description: 'How efficient water management helps farmers sustain crops despite climate challenges.',
    category: 'Water Management',
    channel: 'AgriWater Solutions',
    duration: '9:00',
    year: '2024',
  },
]

// Video category definitions
export const VIDEO_CATEGORIES_EN  = ['All', 'Corn Farming', 'Coconut Farming', 'Water Management']
export const VIDEO_CATEGORIES_CEB = ['Tanan', 'Pagpananom og Mais', 'Pagpananom og Lubi', 'Pagdumala sa Tubig']

// Category metadata (icon + color for headers)
export const CATEGORY_META = {
  'All':              { icon: '🎬', color: '#2d8c4e' },
  'Corn Farming':     { icon: '🌽', color: '#c47d0e' },
  'Coconut Farming':  { icon: '🥥', color: '#5a7a2e' },
  'Water Management': { icon: '💧', color: '#1a6fa3' },
}

// ===== TASK TYPES =====
export const TASK_TYPES = [
  { value: 'plant',      labelKey: 'task_plant'     },
  { value: 'harvest',    labelKey: 'task_harvest'   },
  { value: 'water',      labelKey: 'task_water'     },
  { value: 'fertilize',  labelKey: 'task_fertilize' },
  { value: 'other',      labelKey: 'task_other'     },
]

export const TASK_COLORS = {
  plant:     '#2d8c4e',
  harvest:   '#f5a623',
  water:     '#2e90d4',
  fertilize: '#8b6347',
  other:     '#9ca3af',
}

// ===== SAMPLE HELP POSTS =====
export const SAMPLE_HELP_POSTS = [
  {
    id: 'sample_1',
    name: 'Mang Ernesto',
    avatar: 'ME',
    type: 'Harvesting',
    message: 'Naghanap og mga tawo para sa pag-abot og mais sa Domingo. Mabayran og 350 pesos kada adlaw. Adto sa Mohon Barangay.',
    time: '2 days ago',
    contact: '0917-123-4567',
    isSample: true,
  },
  {
    id: 'sample_2',
    name: 'Aling Rosa',
    avatar: 'AR',
    type: 'Planting',
    message: 'Need 3 workers for corn planting this week. Will provide lunch. Barangay Mohon area only.',
    time: '4 days ago',
    contact: '0926-987-6543',
    isSample: true,
  },
  {
    id: 'sample_3',
    name: 'Kuya Ben',
    avatar: 'KB',
    type: 'Coconut Work',
    message: 'May naa bay pruner sa niyog? Need 2 workers for coconut trimming in Sogod proper. Flat rate 500 pesos.',
    time: '1 week ago',
    contact: '0939-555-0011',
    isSample: true,
  },
]

// ===== MARKET PRICE DEFAULTS =====
export const DEFAULT_MARKET = {
  corn:  { price: 18.50, unit: 'kg', prev: 17.00 },
  copra: { price: 42.00, unit: 'kg', prev: 44.00 },
  updatedAt: null,
}

// ===== WEATHER CONDITION MAPPING =====
export function mapWeatherCondition(weatherId, temp) {
  if (weatherId >= 200 && weatherId < 300) return 'storm'
  if (weatherId >= 300 && weatherId < 600) return 'rain'
  if (weatherId >= 600 && weatherId < 700) return 'rain'
  if (weatherId >= 700 && weatherId < 800) return 'cloudy'
  if (weatherId === 800) return temp >= 35 ? 'hot' : 'good'
  if (weatherId > 800) return 'cloudy'
  return 'good'
}

export const WEATHER_UI = {
  good:   { icon: '☀️',  bgFrom: '#1a8c3f', bgTo: '#2daa5a', advKey: 'weather_good_adv',  statusKey: 'weather_good' },
  rain:   { icon: '🌧️', bgFrom: '#5a7a8c', bgTo: '#78a0b8', advKey: 'weather_rain_adv',  statusKey: 'weather_rain' },
  cloudy: { icon: '⛅',  bgFrom: '#7a7060', bgTo: '#9a8e7a', advKey: 'weather_cloud_adv', statusKey: 'weather_cloudy' },
  hot:    { icon: '🌡️', bgFrom: '#b85a1a', bgTo: '#e07a3a', advKey: 'weather_hot_adv',   statusKey: 'weather_hot' },
  storm:  { icon: '⛈️', bgFrom: '#3a3a5a', bgTo: '#5a5a7a', advKey: 'weather_storm_adv', statusKey: 'weather_storm' },
}

// ===== FARM TIPS (rotate by day of week) =====
export const TIPS = [0,1,2,3,4,5,6].map(i => ({
  iconKey:  `tip${i}_icon`,
  titleKey: `tip${i}_title`,
  textKey:  `tip${i}_text`,
}))