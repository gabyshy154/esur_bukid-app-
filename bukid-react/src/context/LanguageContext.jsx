// context/LanguageContext.jsx
// Provides lang toggle (English / Cebuano) across the whole app.
// Usage: const { t, lang, setLang } = useLang();

import React, { createContext, useContext, useState } from 'react'

// ============================================================
// TRANSLATIONS
// Add new keys in both "en" and "ceb" to support both languages.
// ============================================================
const translations = {
  en: {
    // --- Nav ---
    nav_home:      'Home',
    nav_learn:     'Learn',
    nav_tasks:     'Tasks',
    nav_help:      'Help Board',
    nav_market:    'Market Prices',

    // --- Common ---
    app_name:      'Bukid',
    location:      'Sogod, Cebu',
    add:           'Add',
    cancel:        'Cancel',
    delete:        'Delete',
    save:          'Save',
    contact:       'Contact',
    loading:       'Loading...',
    offline_msg:   'You are offline. Showing last saved data.',
    today:         'Today',
    lang_toggle:   'Cebuano',

    // --- Home ---
    home_greeting:   'Good day, Farmers!',
    home_assoc:      'Mohon Farmers Association',
    home_quick:      'Quick Actions',
    home_tip_label:  "Today's Tip",
    home_water_btn:  'Water Tips',
    home_video_btn:  'Watch Videos',
    home_tasks_btn:  'My Tasks',
    home_labor_btn:  'Need Workers',

    // --- Weather ---
    weather_title:    'Weather Today',
    weather_good:     'Good Weather!',
    weather_good_adv: '✅ Good day to plant or tend your crops',
    weather_rain:     'Rain Coming',
    weather_rain_adv: '⏳ Wait before planting — rain expected today',
    weather_cloudy:   'Partly Cloudy',
    weather_cloud_adv:'⚠️ Cloudy — water your corn in the evening',
    weather_hot:      'Very Hot Day',
    weather_hot_adv:  '🌡️ Water early morning — avoid midday heat',
    weather_storm:    'Storm Warning',
    weather_storm_adv:'🚨 Stay safe — do not go to the field today',
    weather_humidity: 'Humidity',
    weather_wind:     'Wind',
    weather_rain_chance: 'Rain Chance',
    weather_feels:    'Feels like',
    weather_forecast: '5-Day Outlook',
    weather_offline:  'Weather unavailable offline',
    weather_api_note: 'Live data from OpenWeatherMap',

    // --- Learn ---
    learn_title:      'Learn & Improve',
    learn_sub:        'Tips for corn, coconut & water',
    learn_irr_tab:    '💧 Water Tips',
    learn_vid_tab:    '🎬 Videos',
    learn_all:        'All',
    learn_corn:       'Corn Farming',
    learn_coconut:    'Coconut Farming',
    learn_water:      'Water Management',
    learn_vid_tap:    'Tap a video to play. Requires internet.',
    learn_steps:      'Steps',

    // --- Tasks ---
    tasks_title:      'Farm Task Planner',
    tasks_sub:        'Organize your daily farm work',
    tasks_add_label:  'Add New Task',
    tasks_name_ph:    'e.g. Plant corn in Field 2',
    tasks_type:       'Task Type',
    tasks_date:       'Date (optional)',
    tasks_add_btn:    '+ Add Task',
    tasks_active:     'My Tasks',
    tasks_done:       'Completed',
    tasks_empty:      'No tasks yet',
    tasks_empty_sub:  'Add your first task above',
    tasks_added:      '✅ Task added!',
    tasks_deleted:    '🗑 Task deleted',
    tasks_err_name:   '⚠️ Please enter a task name',
    task_plant:    '🌱 Planting',
    task_harvest:  '🌽 Harvesting',
    task_water:    '💧 Watering',
    task_fertilize:'🌿 Fertilizing',
    task_other:    '📝 Other',

    // --- Help Board ---
    help_title:      'Help Board',
    help_sub:        'Find workers or offer help',
    help_post_label: 'Post a Help Request',
    help_name_ph:    'Your name e.g. Mang Jose',
    help_type_label: 'Type of Help',
    help_msg_label:  'Your Message',
    help_msg_ph:     'Describe the work, when, where, and pay...',
    help_contact_ph: 'Phone number (optional)',
    help_post_btn:   '📢 Post Request',
    help_recent:     'Recent Help Requests',
    help_contact_show: 'Contact Number',
    help_posted:     '📢 Help request posted!',
    help_err_name:   '⚠️ Please enter your name',
    help_err_msg:    '⚠️ Please write a message',
    help_harvest:    '🌽 Harvesting',
    help_planting:   '🌱 Planting',
    help_weeding:    '🌿 Weeding',
    help_coconut:    '🥥 Coconut Work',
    help_other:      '📝 Other',

    // --- Market Prices ---
    market_title:    'Market Prices',
    market_sub:      'Current prices for Sogod, Cebu area',
    market_corn:     'Corn (Mais)',
    market_copra:    'Copra (Dried Coconut)',
    market_updated:  'Last updated',
    market_edit_btn: 'Update Prices',
    market_save_btn: 'Save Prices',
    market_unit_corn:  'per kg',
    market_unit_copra: 'per kg',
    market_trend_up:   '↑ Up from last week',
    market_trend_down: '↓ Down from last week',
    market_trend_same: '→ Same as last week',
    market_note:     'Prices are updated manually by barangay staff.',

    // --- Crop Diagnosis ---
    diag_title:      'Crop Problem Checker',
    diag_sub:        'Take a photo of a sick plant for AI diagnosis',
    diag_upload:     'Upload Photo',
    diag_take:       'Take Photo',
    diag_or:         'or',
    diag_desc_ph:    'Describe the problem (optional)...',
    diag_analyze:    '🔍 Analyze Crop',
    diag_analyzing:  'Analyzing your photo...',
    diag_result:     'Diagnosis Result',
    diag_no_image:   '⚠️ Please upload a photo first',
    diag_err:        'Analysis failed. Check your connection.',

    // --- Tips (rotates daily) ---
    tip0_title: 'Corn Tip',
    tip0_text:  'Water your corn in the morning or evening — not during midday heat. This saves water and helps the plant grow stronger.',
    tip1_title: 'Coconut Tip',
    tip1_text:  'Remove dead leaves from coconut trees every 3 months. This prevents pests and helps the tree produce more fruit.',
    tip2_title: 'Water-Saving Tip',
    tip2_text:  'Use mulch (dried leaves or grass) around your crops. It keeps soil moist longer, so you use less water.',
    tip3_title: 'Pest Alert',
    tip3_text:  'Check corn leaves for armyworm holes early in the morning. Early detection saves your entire harvest.',
    tip4_title: 'Planting Tip',
    tip4_text:  'Plant corn in rows 75cm apart. This gives each plant enough space, sunlight, and nutrients from the soil.',
    tip5_title: 'Rainy Season Tip',
    tip5_text:  'During heavy rain, check drainage around your field. Corn roots can rot if water stays on the ground too long.',
    tip6_title: 'Fertilizer Tip',
    tip6_text:  'Apply fertilizer 3 weeks after planting corn. Use organic compost when possible — it\'s cheaper and better for the soil.',
    tip0_icon: '🌽', tip1_icon: '🥥', tip2_icon: '💧',
    tip3_icon: '🐛', tip4_icon: '🌱', tip5_icon: '⛅', tip6_icon: '🌿',
  },

  ceb: {
    // --- Nav ---
    nav_home:      'Balay',
    nav_learn:     'Tun-an',
    nav_tasks:     'Bulohaton',
    nav_help:      'Pangayo Tabang',
    nav_market:    'Presyo sa Merkado',

    // --- Common ---
    app_name:      'Bukid',
    location:      'Sogod, Sugbo',
    add:           'Idugang',
    cancel:        'Kanselahon',
    delete:        'Kuhaa',
    save:          'I-save',
    contact:       'Tawagi',
    loading:       'Nagkarga...',
    offline_msg:   'Wala kay koneksyon. Gipakita ang natigana nga datos.',
    today:         'Karon',
    lang_toggle:   'English',

    // --- Home ---
    home_greeting:   'Maayong adlaw, mga Mag-uuma!',
    home_assoc:      'Mohon Farmers Association',
    home_quick:      'Dali nga Aksyon',
    home_tip_label:  'Tip Karon',
    home_water_btn:  'Tubig nga Tips',
    home_video_btn:  'Tan-awa ang Video',
    home_tasks_btn:  'Akong Bulohaton',
    home_labor_btn:  'Manghimutig og Tawo',

    // --- Weather ---
    weather_title:    'Panahon Karon',
    weather_good:     'Maayo ang Panahon!',
    weather_good_adv: '✅ Maayo karon alang sa pagtanom o pag-atiman sa tanaman',
    weather_rain:     'Moabot ang Ulan',
    weather_rain_adv: '⏳ Hulata una — dili angay magtanom karon, moulan',
    weather_cloudy:   'May Panganod',
    weather_cloud_adv:'⚠️ Maulanon — patubigi ang mais sa gabii',
    weather_hot:      'Alisngaw Kaayo',
    weather_hot_adv:  '🌡️ Tubigan sayo sa buntag — likayi ang adlaw sa udto',
    weather_storm:    'Babala: Bagyo',
    weather_storm_adv:'🚨 Pagbantay — ayaw moadto sa uma karon',
    weather_humidity: 'Kalapnogon',
    weather_wind:     'Hangin',
    weather_rain_chance: 'Posibilidad ng Ulan',
    weather_feels:    'Gibati nga init',
    weather_forecast: '5 Adlaw nga Tagna',
    weather_offline:  'Dili makita ang panahon kung walay internet',
    weather_api_note: 'Buhi nga datos gikan sa OpenWeatherMap',

    // --- Learn ---
    learn_title:      'Tun-an ug Pauswaga',
    learn_sub:        'Mga tip para sa mais, lubi, ug tubig',
    learn_irr_tab:    '💧 Tip sa Tubig',
    learn_vid_tab:    '🎬 Mga Video',
    learn_all:        'Tanan',
    learn_corn:       'Pagpananom og Mais',
    learn_coconut:    'Pagpananom og Lubi',
    learn_water:      'Pagdumala sa Tubig',
    learn_vid_tap:    'I-tap ang video aron mapanood. Kinahanglan og internet.',
    learn_steps:      'Mga Lakang',

    // --- Tasks ---
    tasks_title:      'Plano sa uma',
    tasks_sub:        'Organisahon ang imong bulohaton sa uma',
    tasks_add_label:  'Idugang ang Bag-ong Bulohaton',
    tasks_name_ph:    'pananglitan: Tanom mais sa Field 2',
    tasks_type:       'Klase sa Bulohaton',
    tasks_date:       'Petsa (dili kinahanglan)',
    tasks_add_btn:    '+ Idugang',
    tasks_active:     'Akong Bulohaton',
    tasks_done:       'Nahuman Na',
    tasks_empty:      'Walay bulohaton pa',
    tasks_empty_sub:  'Idugang ang imong unang bulohaton',
    tasks_added:      '✅ Nadugang ang bulohaton!',
    tasks_deleted:    '🗑 Natangtang ang bulohaton',
    tasks_err_name:   '⚠️ Palihog isulat ang ngalan sa bulohaton',
    task_plant:    '🌱 Pagtanom',
    task_harvest:  '🌽 Pag-ani',
    task_water:    '💧 Pagpatubig',
    task_fertilize:'🌿 Pag-abono',
    task_other:    '📝 Uban pa',

    // --- Help Board ---
    help_title:      'Pangayo og Tabang',
    help_sub:        'Mangita og trabahante o mag-alok og tabang',
    help_post_label: 'Mangayo og Tabang',
    help_name_ph:    'Imong ngalan, pananglitan: Mang Jose',
    help_type_label: 'Klase sa Tabang',
    help_msg_label:  'Imong Mensahe',
    help_msg_ph:     'Ihulagway ang trabaho, kanus-a, asa, ug bayad...',
    help_contact_ph: 'Numero sa telepono (dili kinahanglan)',
    help_post_btn:   '📢 I-post ang Hangyo',
    help_recent:     'Bag-ong mga Hangyo',
    help_contact_show: 'Numero sa Telepono',
    help_posted:     '📢 Napost na ang imong hangyo!',
    help_err_name:   '⚠️ Palihog isulat ang imong ngalan',
    help_err_msg:    '⚠️ Palihog isulat ang imong mensahe',
    help_harvest:    '🌽 Pag-ani',
    help_planting:   '🌱 Pagtanom',
    help_weeding:    '🌿 Pagbunot og sagbot',
    help_coconut:    '🥥 Trabaho sa Lubi',
    help_other:      '📝 Uban pa',

    // --- Market Prices ---
    market_title:    'Presyo sa Merkado',
    market_sub:      'Karon nga presyo sa lugar sa Sogod, Sugbo',
    market_corn:     'Mais',
    market_copra:    'Kopra (Pinauga nga Lubi)',
    market_updated:  'Gi-update sa katapusan',
    market_edit_btn: 'I-update ang Presyo',
    market_save_btn: 'I-save ang Presyo',
    market_unit_corn:  'kada kilo',
    market_unit_copra: 'kada kilo',
    market_trend_up:   '↑ Mitaas gikan sa miaging semana',
    market_trend_down: '↓ Miubos gikan sa miaging semana',
    market_trend_same: '→ Susama sa miaging semana',
    market_note:     'Gi-update ang presyo sa kamot sa mga opisyal sa barangay.',

    // --- Crop Diagnosis ---
    diag_title:      'Tigcheck sa Tanom',
    diag_sub:        'Mag-upload og litrato aron masusi sa AI ang problema sa tanom',
    diag_upload:     'Mag-upload og Litrato',
    diag_take:       'Kuha og Litrato',
    diag_or:         'o',
    diag_desc_ph:    'Ihulagway ang problema (dili kinahanglan)...',
    diag_analyze:    '🔍 Susihon ang Tanom',
    diag_analyzing:  'Gisusihon ang litrato...',
    diag_result:     'Resulta sa Pagsusi',
    diag_no_image:   '⚠️ Palihog mag-upload og litrato una',
    diag_err:        'Napakyas ang pagsusihon. Susihon ang koneksyon.',

    // --- Tips ---
    tip0_title: 'Tip sa Mais',
    tip0_text:  'Tubigan ang imong mais sa buntag o gabii — dili sa kainit sa udto. Nakatulong kini sa pag-hemat og tubig ug nagpapuwersa sa tanom.',
    tip1_title: 'Tip sa Lubi',
    tip1_text:  'Tangtanga ang mga patay nga dahon sa lubi matag 3 buwan. Nagpugong kini og mga peste ug nagpadugang sa bunga.',
    tip2_title: 'Tip sa Pagtipig og Tubig',
    tip2_text:  'Gamita ang mulch (mga tuyong dahon o sagbot) sa palibot sa imong mga tanom. Mas dugay magpabilin ang kaumog sa yuta.',
    tip3_title: 'Pahimamat sa Peste',
    tip3_text:  'Susihon ang mga dahon sa mais alang sa buho sa armyworm sayo sa buntag. Ang sayo nga pagklaro nakaluwas sa imong tibuok ani.',
    tip4_title: 'Tip sa Pagtanom',
    tip4_text:  'Itanom ang mais sa linya nga 75cm ang gilay-on. Naghatag kini sa matag tanom og igo nga luna, adlaw, ug sustansya.',
    tip5_title: 'Tip sa Panahon sa Ulan',
    tip5_text:  'Sa kusog nga ulan, susihon ang drainage sa palibot sa imong uma. Ang mga gamot sa mais mahimong mabuok kung magpabilin ang tubig sa yuta.',
    tip6_title: 'Tip sa Abono',
    tip6_text:  'Mag-abono human sa 3 semana nga pagtanom og mais. Gamita ang organic compost kung mahimo — mas barato ug mas maayo alang sa yuta.',
    tip0_icon: '🌽', tip1_icon: '🥥', tip2_icon: '💧',
    tip3_icon: '🐛', tip4_icon: '🌱', tip5_icon: '⛅', tip6_icon: '🌿',
  }
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('bukid_lang') || 'en')

  const toggleLang = () => {
    const next = lang === 'en' ? 'ceb' : 'en'
    setLang(next)
    localStorage.setItem('bukid_lang', next)
  }

  // t('key') returns translated string
  const t = (key) => translations[lang][key] ?? translations['en'][key] ?? key

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLang = () => useContext(LanguageContext)
export { translations }
