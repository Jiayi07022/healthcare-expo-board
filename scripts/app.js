const TOPIC_META = {
  輔具: { icon: '🦽', className: 'topic-assistive', color: '#fb6f92' },
  長照: { icon: '🏡', className: 'topic-ltc', color: '#ff9f68' },
  遠距醫療: { icon: '📡', className: 'topic-telemed', color: '#64a6ff' },
  智慧醫療: { icon: '🤖', className: 'topic-smart', color: '#b17dff' }
};

const CITY_COORDS = {
  台北: { lat: 25.03, lng: 121.56, label: '台北・台灣', short: '台北', dx: 6, dy: -6, lpos: 'right', tz: 'UTC+8（台灣標準時間）' },
  高雄: { lat: 22.62, lng: 120.30, label: '高雄・台灣', short: '高雄', dx: -8, dy: 8, lpos: 'bottom', tz: 'UTC+8（台灣標準時間）' },
  東京: { lat: 35.68, lng: 139.76, label: '東京・日本', short: '東京', dx: 0, dy: 0, lpos: 'right', tz: 'UTC+9（比台灣快 1 小時）' },
  上海: { lat: 31.23, lng: 121.47, label: '上海・中國', short: '上海', dx: -6, dy: -4, lpos: 'left', tz: 'UTC+8（與台灣同時間）' },
  曼谷: { lat: 13.75, lng: 100.50, label: '曼谷・泰國', short: '曼谷', dx: 0, dy: 0, lpos: 'bottom', tz: 'UTC+7（比台灣慢 1 小時）' },
  杜拜: { lat: 25.20, lng: 55.27, label: '杜拜・阿聯', short: '杜拜', dx: 0, dy: 0, lpos: 'bottom', tz: 'UTC+4（比台灣慢 4 小時）' },
  杜塞道夫: { lat: 51.22, lng: 6.77, label: '杜塞道夫・德國', short: '德國', dx: 10, dy: 4, lpos: 'right', tz: 'UTC+1 / UTC+2（歐洲中部時間）' },
  倫敦: { lat: 51.50, lng: -0.12, label: '倫敦・英國', short: '倫敦', dx: -4, dy: 6, lpos: 'bottom', tz: 'UTC+0 / UTC+1（格林威治時間）' },
  伯明罕: { lat: 52.48, lng: -1.89, label: '伯明罕・英國', short: '伯明罕', dx: -10, dy: -10, lpos: 'top', tz: 'UTC+0 / UTC+1（格林威治時間）' },
  加州長灘: { lat: 33.77, lng: -118.19, label: '長灘・美國', short: '長灘', dx: -10, dy: 8, lpos: 'left', tz: 'UTC-8（太平洋時間）' },
  加州安那翰: { lat: 33.83, lng: -117.91, label: '安那翰・美國', short: '安那翰', dx: 4, dy: -10, lpos: 'top', tz: 'UTC-8（太平洋時間）' },
  芝加哥: { lat: 41.87, lng: -87.62, label: '芝加哥・美國', short: '芝加哥', dx: 0, dy: -4, lpos: 'top', tz: 'UTC-6 / UTC-5（美中時間）' },
  奧蘭多: { lat: 28.53, lng: -81.37, label: '奧蘭多・美國', short: '奧蘭多', dx: 4, dy: 4, lpos: 'right', tz: 'UTC-5 / UTC-4（美東時間）' }
};

const QUIZ_PROFILES = {
  caregiver: {
    weights: { 輔具: 5, 長照: 5, 遠距醫療: 2, 智慧醫療: 1 },
    reason: '重點展出居家無障礙輔具、行動移位與銀髮照顧實用服務'
  },
  clinician: {
    weights: { 長照: 4, 智慧醫療: 4, 遠距醫療: 3, 輔具: 3 },
    reason: '適合醫療與長照機構考察智慧照護流程與臨床設備'
  },
  tech: {
    weights: { 智慧醫療: 5, 遠距醫療: 5, 輔具: 2, 長照: 1 },
    reason: '聚焦 AI 醫療決策、遠距健康監測與數位醫療生態系統'
  },
  student: {
    weights: { 輔具: 3, 長照: 3, 遠距醫療: 3, 智慧醫療: 3 },
    reason: '跨足四大領域、展區多元且極具產業趨勢研究價值'
  }
};

const STORAGE_SAVED_KEY = 'pink-expo-saved-ids';
const STORAGE_COMPARE_KEY = 'pink-expo-compare-ids';
const STORAGE_THEME_KEY = 'pink-expo-theme';
const STORAGE_MODE_KEY = 'pink-expo-mode';
const STORAGE_A11Y_KEY = 'pink-expo-a11y';

const defaultA11y = {
  font: '100',
  highContrast: false,
  reduceMotion: false,
  readingGuide: false
};

const state = {
  expos: [],
  autoAnnouncements: [],
  syncSummary: null,
  lastAutoUpdated: null,
  selectedTopics: new Set(),
  selectedCity: 'all',
  scope: 'all',
  status: 'all',
  year: 'all',
  month: 'all',
  search: '',
  sort: 'upcoming-first',
  viewMode: 'grid',
  insightTab: 'map',
  calYear: 2027,
  calMonth: 5,
  quizRole: 'caregiver',
  quizScope: 'all',
  savedIds: new Set(JSON.parse(localStorage.getItem(STORAGE_SAVED_KEY) || '[]')),
  compareIds: new Set(JSON.parse(localStorage.getItem(STORAGE_COMPARE_KEY) || '[]')),
  a11y: { ...defaultA11y, ...JSON.parse(localStorage.getItem(STORAGE_A11Y_KEY) || '{}') },
  spotlightExpo: null,
  speakingId: null
};

const els = {
  lastUpdatedText: document.getElementById('last-updated-text'),
  darkModeBtn: document.getElementById('dark-mode-btn'),
  openA11yBtn: document.getElementById('open-a11y-btn'),
  closeA11yBtn: document.getElementById('close-a11y-btn'),
  a11yPanel: document.getElementById('a11y-panel'),
  a11yContrastBtn: document.getElementById('a11y-contrast-btn'),
  a11yMotionBtn: document.getElementById('a11y-motion-btn'),
  a11yGuideBtn: document.getElementById('a11y-guide-btn'),
  a11yStopTtsBtn: document.getElementById('a11y-stop-tts-btn'),
  a11yResetBtn: document.getElementById('a11y-reset-btn'),
  readingGuide: document.getElementById('reading-guide'),
  statTotal: document.getElementById('stat-total'),
  statUpcoming: document.getElementById('stat-upcoming'),
  statDomestic: document.getElementById('stat-domestic'),
  statInternational: document.getElementById('stat-international'),
  spotlightTitle: document.getElementById('spotlight-title'),
  spotlightMeta: document.getElementById('spotlight-meta'),
  spotlightDetailBtn: document.getElementById('spotlight-detail-btn'),
  cdDays: document.getElementById('cd-days'),
  cdHours: document.getElementById('cd-hours'),
  cdMins: document.getElementById('cd-mins'),
  cdSecs: document.getElementById('cd-secs'),
  tabMapBtn: document.getElementById('tab-map-btn'),
  tabChartBtn: document.getElementById('tab-chart-btn'),
  tabCalBtn: document.getElementById('tab-cal-btn'),
  tabHideBtn: document.getElementById('tab-hide-btn'),
  insightMapView: document.getElementById('insight-map-view'),
  insightChartView: document.getElementById('insight-chart-view'),
  insightCalView: document.getElementById('insight-cal-view'),
  worldMapWrap: document.getElementById('world-map-wrap'),
  taiwanInsetWrap: document.getElementById('taiwan-inset-wrap'),
  mapStage: document.getElementById('map-stage'),
  mapTooltip: document.getElementById('map-tooltip'),
  mapClearBtn: document.getElementById('map-clear-btn'),
  hotspotList: document.getElementById('hotspot-list'),
  monthBarChart: document.getElementById('month-bar-chart'),
  topicDonutChart: document.getElementById('topic-donut-chart'),
  calPrevBtn: document.getElementById('cal-prev-btn'),
  calNextBtn: document.getElementById('cal-next-btn'),
  calMonthTitle: document.getElementById('cal-month-title'),
  calQuickJump: document.getElementById('cal-quick-jump'),
  calendarGrid: document.getElementById('calendar-grid'),
  resultCounter: document.getElementById('result-counter'),
  topicChips: document.getElementById('topic-chips'),
  searchInput: document.getElementById('search-input'),
  scopeSelect: document.getElementById('scope-select'),
  statusSelect: document.getElementById('status-select'),
  yearSelect: document.getElementById('year-select'),
  monthSelect: document.getElementById('month-select'),
  sortSelect: document.getElementById('sort-select'),
  resetBtn: document.getElementById('reset-filters-btn'),
  viewGridBtn: document.getElementById('view-grid-btn'),
  viewTimelineBtn: document.getElementById('view-timeline-btn'),
  expoContainer: document.getElementById('expo-container'),
  autoFeedSection: document.getElementById('auto-feed-section'),
  autoFeedList: document.getElementById('auto-feed-list'),
  feedCountBadge: document.getElementById('feed-count-badge'),
  openPlannerBtn: document.getElementById('open-planner-btn'),
  plannerCount: document.getElementById('planner-count'),
  plannerBackdrop: document.getElementById('planner-backdrop'),
  closePlannerBtn: document.getElementById('close-planner-btn'),
  conflictAlert: document.getElementById('conflict-alert'),
  plannerList: document.getElementById('planner-list'),
  exportAllIcsBtn: document.getElementById('export-all-ics-btn'),
  exportCsvBtn: document.getElementById('export-csv-btn'),
  printPlannerBtn: document.getElementById('print-planner-btn'),
  clearPlannerBtn: document.getElementById('clear-planner-btn'),
  openCompareBtn: document.getElementById('open-compare-btn'),
  compareCount: document.getElementById('compare-count'),
  compareModal: document.getElementById('compare-modal'),
  compareBody: document.getElementById('compare-body'),
  closeCompareBtn: document.getElementById('close-compare-btn'),
  openQuizBtn: document.getElementById('open-quiz-btn'),
  quizModal: document.getElementById('quiz-modal'),
  closeQuizBtn: document.getElementById('close-quiz-btn'),
  quizRoleChips: document.getElementById('quiz-role-chips'),
  quizScopeChips: document.getElementById('quiz-scope-chips'),
  quizResults: document.getElementById('quiz-results'),
  detailModal: document.getElementById('detail-modal'),
  detailTitle: document.getElementById('detail-title'),
  detailBody: document.getElementById('detail-body'),
  closeDetailBtn: document.getElementById('close-detail-btn'),
  autoModal: document.getElementById('auto-modal'),
  openAutoModalBtn: document.getElementById('open-auto-modal-btn'),
  footerAutoBtn: document.getElementById('footer-auto-btn'),
  closeAutoModalBtn: document.getElementById('close-auto-modal-btn'),
  syncSummaryList: document.getElementById('sync-summary-list'),
  toast: document.getElementById('toast')
};

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDurationDays(start, end) {
  const s = new Date(`${start}T00:00:00`).getTime();
  const e = new Date(`${end}T00:00:00`).getTime();
  return Math.max(1, Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1);
}

function computeExpoStatus(expo) {
  const todayIso = getTodayIso();
  if (todayIso >= expo.startDate && todayIso <= expo.endDate) {
    return { key: 'ongoing', label: '🎪 展期進行中', badgeClass: 'status-ongoing', daysLeft: 0 };
  }
  if (todayIso < expo.startDate) {
    const todayMs = new Date(`${todayIso}T00:00:00`).getTime();
    const startMs = new Date(`${expo.startDate}T00:00:00`).getTime();
    const diffDays = Math.ceil((startMs - todayMs) / (1000 * 60 * 60 * 24));
    return {
      key: 'upcoming',
      label: diffDays === 1 ? '✨ 明天登場' : `✨ 還有 ${diffDays} 天`,
      badgeClass: 'status-upcoming',
      daysLeft: diffDays
    };
  }
  return { key: 'ended', label: '📅 已結束（歷屆參考）', badgeClass: 'status-ended', daysLeft: -1 };
}

function formatDateRange(start, end) {
  const s = start.replace(/-/g, '/');
  const e = end.replace(/-/g, '/');
  return s === e ? s : `${s} ～ ${e}`;
}

function formatDateTime(iso) {
  if (!iso) return '尚未同步';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(date);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => els.toast.classList.remove('show'), 2500);
}

/* 主題、深色模式與無障礙設定 */
function applyTheme(theme) {
  const valid = ['strawberry', 'peach', 'taro'].includes(theme) ? theme : 'strawberry';
  document.documentElement.setAttribute('data-theme', valid);
  localStorage.setItem(STORAGE_THEME_KEY, valid);
  document.querySelectorAll('.theme-dot').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.theme === valid);
  });
}

function applyMode(mode) {
  const valid = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-mode', valid);
  localStorage.setItem(STORAGE_MODE_KEY, valid);
  const isDark = valid === 'dark';
  els.darkModeBtn.setAttribute('aria-pressed', String(isDark));
  els.darkModeBtn.textContent = isDark ? '☀️ 淺色模式' : '🌙 深色模式';
  renderWorldMap();
}

function applyA11y() {
  const { font, highContrast, reduceMotion, readingGuide } = state.a11y;
  document.documentElement.setAttribute('data-font', font);
  document.documentElement.classList.toggle('a11y-high-contrast', Boolean(highContrast));
  document.documentElement.classList.toggle('a11y-reduce-motion', Boolean(reduceMotion));
  els.readingGuide.hidden = !readingGuide;

  document.querySelectorAll('.a11y-btn[data-font]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.font === font);
  });
  els.a11yContrastBtn.setAttribute('aria-pressed', String(Boolean(highContrast)));
  els.a11yMotionBtn.setAttribute('aria-pressed', String(Boolean(reduceMotion)));
  els.a11yGuideBtn.setAttribute('aria-pressed', String(Boolean(readingGuide)));

  localStorage.setItem(STORAGE_A11Y_KEY, JSON.stringify(state.a11y));
}

function stopSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  state.speakingId = null;
}

function speakExpo(expo) {
  if (!('speechSynthesis' in window)) {
    return showToast('此瀏覽器不支援語音朗讀功能');
  }
  if (state.speakingId === expo.id) {
    stopSpeech();
    return showToast('🔇 已停止語音朗讀');
  }
  stopSpeech();
  const status = computeExpoStatus(expo);
  const text = `${expo.title}，${expo.scope === 'domestic' ? '國內展覽' : `國外展覽，位於${expo.country}`}。展期為 ${expo.startDate} 到 ${expo.endDate}，目前狀態：${status.label.replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, '')}。展覽地點在${expo.city}，${expo.venue}。主題包含${expo.categories.join('、')}。${expo.summary}`;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-TW';
  utter.rate = 1.0;
  utter.onend = () => {
    state.speakingId = null;
  };
  state.speakingId = expo.id;
  window.speechSynthesis.speak(utter);
  showToast(`🔊 正在朗讀「${expo.title}」展覽資訊…`);
}

function updateSpotlight() {
  const withStatus = state.expos
    .map((e) => ({ ...e, _status: computeExpoStatus(e) }))
    .filter((e) => e._status.key === 'ongoing' || e._status.key === 'upcoming')
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  const target = withStatus[0] || state.expos[0];
  state.spotlightExpo = target || null;
  if (!target) return;

  els.spotlightTitle.textContent = `${target.title}（${target.city}）`;
  els.spotlightMeta.textContent = `🗓️ ${formatDateRange(target.startDate, target.endDate)} ｜ 📍 ${target.venue}`;

  const tick = () => {
    if (!state.spotlightExpo) return;
    const targetTime = new Date(`${state.spotlightExpo.startDate}T09:00:00`).getTime();
    const diff = Math.max(0, targetTime - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    els.cdDays.textContent = String(days).padStart(2, '0');
    els.cdHours.textContent = String(hours).padStart(2, '0');
    els.cdMins.textContent = String(mins).padStart(2, '0');
    els.cdSecs.textContent = String(secs).padStart(2, '0');
  };

  tick();
  clearInterval(updateSpotlight._timer);
  updateSpotlight._timer = setInterval(tick, 1000);
}

function projectCoord(lat, lng, dx = 0, dy = 0) {
  const x = ((lng + 180) / 360) * 920 + dx;
  const y = ((90 - lat) / 180) * 440 + dy;
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

function renderTaiwanInset(byCity) {
  if (!els.taiwanInsetWrap) return;
  const isDark = document.documentElement.getAttribute('data-mode') === 'dark';
  const seaTop = isDark ? '#20131b' : '#fff5f8';
  const seaBot = isDark ? '#2c1925' : '#ffe8f0';
  const islandFill = isDark ? '#5a3148' : '#ffb8cc';
  const islandStroke = isDark ? '#ff9ebb' : '#fb6f92';
  const textFill = isDark ? '#fceaf1' : '#4a2535';

  const taipeiCount = (byCity.get('台北') || []).length;
  const kaohsiungCount = (byCity.get('高雄') || []).length;
  const tpActive = state.selectedCity === '台北';
  const khActive = state.selectedCity === '高雄';

  els.taiwanInsetWrap.innerHTML = `
    <svg viewBox="0 0 260 155" role="img" aria-label="台灣台北與高雄展覽位置特寫地圖">
      <defs>
        <linearGradient id="twSea" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${seaTop}" />
          <stop offset="100%" stop-color="${seaBot}" />
        </linearGradient>
        <filter id="twShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#fb6f92" flood-opacity="0.25" />
        </filter>
      </defs>
      <rect width="260" height="155" rx="12" fill="url(#twSea)" />
      <!-- 海洋點綴 -->
      <path d="M22 36 Q32 32 42 36 T62 36" fill="none" stroke="${islandStroke}" stroke-opacity="0.28" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M190 120 Q200 116 210 120 T230 120" fill="none" stroke="${islandStroke}" stroke-opacity="0.28" stroke-width="1.5" stroke-linecap="round"/>

      <!-- 台灣本島可愛向量輪廓 -->
      <path
        d="M148 20 C158 22, 166 29, 163 40 C160 54, 155 72, 148 92 C143 108, 137 124, 128 139 C123 144, 118 139, 115 130 C106 115, 98 98, 97 79 C96 62, 108 42, 124 29 C133 22, 141 19, 148 20 Z"
        fill="${islandFill}"
        stroke="${islandStroke}"
        stroke-width="2.2"
        filter="url(#twShadow)"
      />
      <!-- 澎湖小點 -->
      <circle cx="80" cy="86" r="3" fill="${islandFill}" stroke="${islandStroke}" stroke-width="1.2" />

      <!-- 高鐵連線 -->
      <path d="M142 36 Q116 74 114 115" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 3" opacity="0.85" />

      <!-- 台北座標 -->
      <g class="map-pin ${tpActive ? 'active' : ''}" data-city="台北" tabindex="0" role="button" aria-label="台北 共 ${taipeiCount} 場展覽">
        <circle cx="142" cy="36" r="13" fill="#fb6f92" opacity="0.25" class="map-pulse-ring"></circle>
        <circle cx="142" cy="36" r="9" fill="${tpActive ? '#d6336c' : '#fb6f92'}" stroke="#ffffff" stroke-width="2.2"></circle>
        <text x="142" y="39.5" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">${taipeiCount}</text>
        <rect x="155" y="25" width="90" height="22" rx="11" fill="${isDark ? '#2a1925' : '#ffffff'}" stroke="${islandStroke}" stroke-width="1.2"/>
        <text x="200" y="39.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="${textFill}">台北南港 (${taipeiCount})</text>
      </g>

      <!-- 高雄座標 -->
      <g class="map-pin ${khActive ? 'active' : ''}" data-city="高雄" tabindex="0" role="button" aria-label="高雄 共 ${kaohsiungCount} 場展覽">
        <circle cx="114" cy="115" r="12" fill="#fb6f92" opacity="0.25" class="map-pulse-ring"></circle>
        <circle cx="114" cy="115" r="8.5" fill="${khActive ? '#d6336c' : '#fb6f92'}" stroke="#ffffff" stroke-width="2.2"></circle>
        <text x="114" y="118.5" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">${kaohsiungCount}</text>
        <rect x="12" y="104" width="90" height="22" rx="11" fill="${isDark ? '#2a1925' : '#ffffff'}" stroke="${islandStroke}" stroke-width="1.2"/>
        <text x="57" y="118.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="${textFill}">高雄展覽館 (${kaohsiungCount})</text>
      </g>
    </svg>
  `;

  els.taiwanInsetWrap.querySelectorAll('.map-pin').forEach((pin) => {
    const city = pin.dataset.city;
    const toggle = () => {
      state.selectedCity = state.selectedCity === city ? 'all' : city;
      renderMapAndHotspots();
      renderAll();
      if (state.selectedCity !== 'all') showToast(`📍 已篩選「${city}」的展覽公告`);
    };
    pin.addEventListener('click', toggle);
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
}

function renderWorldMap() {
  if (!els.worldMapWrap) return;
  const isDark = document.documentElement.getAttribute('data-mode') === 'dark';
  const landFill = isDark ? '#4a293c' : '#ffd2e0';
  const landHighlight = isDark ? '#693753' : '#ffb8ce';
  const landStroke = isDark ? '#9a587c' : '#ff9ebb';
  const oceanTop = isDark ? '#1a0f16' : '#fff7fa';
  const oceanBottom = isDark ? '#271521' : '#ffeaf2';
  const gridColor = isDark ? '#3a2030' : '#ffdbe8';
  const labelColor = isDark ? '#f8dce7' : '#633849';
  const pillBg = isDark ? 'rgba(34, 18, 28, 0.86)' : 'rgba(255, 255, 255, 0.9)';

  const byCity = new Map();
  for (const expo of state.expos) {
    if (!CITY_COORDS[expo.city]) continue;
    if (!byCity.has(expo.city)) byCity.set(expo.city, []);
    byCity.get(expo.city).push(expo);
  }

  // 對齊 equirectangular 投影 (920x440) 的柔和曲線洲際與島嶼輪廓
  const continentPaths = `
    <g filter="url(#landShadow)">
      <!-- 格陵蘭 -->
      <path d="M332 22 C352 14, 386 18, 396 36 C400 50, 382 68, 360 72 C344 72, 326 48, 332 22 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.4"/>
      <!-- 北美洲 (含阿拉斯加、美西加州、五大湖區、佛羅里達、墨西哥) -->
      <path d="M58 64 C82 52, 128 46, 178 48 C215 49, 252 40, 294 52 C314 60, 318 78, 296 92 C276 104, 276 118, 266 132 C258 142, 256 154, 248 156 C242 152, 244 140, 232 142 C222 144, 214 156, 208 164 C196 172, 198 184, 212 192 C202 195, 188 186, 178 170 C166 154, 152 146, 146 130 C140 112, 134 94, 114 86 C94 82, 66 86, 56 76 C52 70, 54 66, 58 64 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.5"/>
      <!-- 加勒比海群島 -->
      <path d="M254 168 Q270 166 282 174 Q268 176 254 168 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1"/>
      <!-- 南美洲 -->
      <path d="M258 192 C280 188, 314 202, 344 226 C358 240, 354 264, 332 288 C314 310, 304 342, 294 374 C284 376, 276 352, 274 324 C272 296, 256 268, 248 238 C244 218, 246 196, 258 192 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.5"/>
      <!-- 歐洲大陸 + 北歐 + 伊比利 + 義大利 -->
      <path d="M432 108 C436 92, 444 84, 464 80 C478 74, 474 52, 492 42 C512 34, 536 44, 542 64 C544 82, 548 106, 534 122 C518 132, 504 128, 498 140 C492 134, 488 120, 478 118 C464 118, 456 126, 442 128 C432 126, 428 118, 432 108 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.5"/>
      <!-- 英國與愛爾蘭 -->
      <path d="M448 80 C456 76, 464 82, 463 94 C461 100, 452 102, 448 96 Z" fill="${landHighlight}" stroke="${landStroke}" stroke-width="1.3"/>
      <path d="M438 86 C442 84, 445 88, 444 94 C441 96, 437 92, 438 86 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.1"/>
      <!-- 非洲 + 馬達加斯加 -->
      <path d="M432 142 C456 132, 496 134, 532 144 C554 152, 566 176, 588 188 C584 206, 566 226, 558 256 C550 282, 534 310, 514 316 C498 312, 488 282, 482 254 C476 230, 456 218, 432 204 C416 190, 416 154, 432 142 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.5"/>
      <path d="M570 264 C578 260, 582 274, 576 290 C568 292, 564 276, 570 264 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.2"/>
      <!-- 亞洲 + 中東阿拉伯半島 + 印度 + 中南半島 + 東亞 -->
      <path d="M542 62 C594 46, 678 44, 764 56 C824 66, 868 74, 858 94 C838 108, 804 106, 796 124 C792 138, 782 152, 768 164 C752 174, 742 184, 734 198 C724 206, 712 198, 704 186 C694 176, 676 192, 666 208 C656 202, 646 180, 634 166 C620 162, 610 176, 594 182 C580 182, 566 164, 554 148 C544 134, 536 96, 542 62 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.5"/>
      <!-- 台灣島亮點 -->
      <path d="M768 156 C772 156, 774 162, 771 168 C767 168, 765 161, 768 156 Z" fill="#fb6f92" stroke="#ffffff" stroke-width="1.2"/>
      <!-- 日本列島 -->
      <path d="M806 112 C816 106, 824 114, 822 126 C820 138, 808 148, 798 150 C796 142, 804 132, 806 112 Z" fill="${landHighlight}" stroke="${landStroke}" stroke-width="1.3"/>
      <!-- 東南亞群島 -->
      <path d="M716 218 Q742 222 764 230 Q742 238 716 228 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.1"/>
      <path d="M768 186 C776 184, 782 196, 776 208 C768 206, 766 194, 768 186 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.1"/>
      <!-- 澳洲與紐西蘭 -->
      <path d="M746 254 C774 242, 818 244, 842 268 C852 284, 840 314, 814 320 C792 322, 774 308, 746 306 C734 294, 734 266, 746 254 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.5"/>
      <path d="M866 318 C876 314, 882 328, 872 342 C862 342, 860 328, 866 318 Z" fill="${landFill}" stroke="${landStroke}" stroke-width="1.2"/>
    </g>
  `;

  const pinsHtml = [...byCity.entries()]
    .map(([city, list]) => {
      const cfg = CITY_COORDS[city];
      const { x, y } = projectCoord(cfg.lat, cfg.lng, cfg.dx || 0, cfg.dy || 0);
      const isDomestic = list[0].scope === 'domestic';
      const isActive = state.selectedCity === city;
      const fill = isActive ? '#d6336c' : isDomestic ? '#fb6f92' : '#8b5cf6';

      let lx = x;
      let ly = y - 14;
      let anchor = 'middle';
      if (cfg.lpos === 'bottom') {
        ly = y + 20;
      } else if (cfg.lpos === 'left') {
        lx = x - 13;
        ly = y + 3.5;
        anchor = 'end';
      } else if (cfg.lpos === 'right') {
        lx = x + 13;
        ly = y + 3.5;
        anchor = 'start';
      }

      return `
        <g class="map-pin ${isActive ? 'active' : ''}" data-city="${escapeHtml(city)}" tabindex="0" role="button" aria-label="${escapeHtml(city)} 共 ${list.length} 場展覽">
          <circle cx="${x}" cy="${y}" r="14" fill="${fill}" opacity="0.26" class="map-pulse-ring"></circle>
          <circle cx="${x}" cy="${y}" r="${isActive ? 10 : 8}" fill="${fill}" stroke="#ffffff" stroke-width="2.4"></circle>
          <text x="${x}" y="${y + 3.2}" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">${list.length}</text>
          <text x="${lx}" y="${ly}" text-anchor="${anchor}" font-size="10.5" fill="${labelColor}" stroke="${pillBg}" stroke-width="3.2" paint-order="stroke" class="map-pin-label">${escapeHtml(cfg.short || city)}</text>
        </g>
      `;
    })
    .join('');

  els.worldMapWrap.innerHTML = `
    <svg viewBox="0 0 920 440" role="img" aria-label="全球與台灣展覽分佈地圖">
      <defs>
        <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${oceanTop}" />
          <stop offset="100%" stop-color="${oceanBottom}" />
        </linearGradient>
        <filter id="landShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="3.5" flood-color="#fb6f92" flood-opacity="0.18" />
        </filter>
      </defs>
      <rect width="920" height="440" rx="16" fill="url(#oceanGrad)" />
      <!-- 經緯線 -->
      <g stroke="${gridColor}" stroke-width="1" stroke-dasharray="4 5">
        <line x1="0" y1="110" x2="920" y2="110" />
        <line x1="0" y1="220" x2="920" y2="220" />
        <line x1="0" y1="330" x2="920" y2="330" />
        <line x1="230" y1="0" x2="230" y2="440" />
        <line x1="460" y1="0" x2="460" y2="440" />
        <line x1="690" y1="0" x2="690" y2="440" />
      </g>
      <!-- 可愛海洋波浪與星星裝飾 -->
      <g fill="none" stroke="${landStroke}" stroke-opacity="0.35" stroke-width="1.6" stroke-linecap="round">
        <path d="M92 260 Q104 254 116 260 T140 260" />
        <path d="M370 342 Q382 336 394 342 T418 342" />
        <path d="M620 286 Q632 280 644 286 T668 286" />
      </g>
      ${continentPaths}
      <!-- 可愛指南針 -->
      <g transform="translate(56, 376)" opacity="0.88">
        <circle cx="0" cy="0" r="24" fill="${pillBg}" stroke="${landStroke}" stroke-width="1.6" />
        <path d="M0 -17 L4.5 -4 L17 0 L4.5 4 L0 17 L-4.5 4 L-17 0 L-4.5 -4 Z" fill="${landHighlight}" stroke="#fb6f92" stroke-width="1.2" />
        <circle cx="0" cy="0" r="3.2" fill="#fb6f92" />
        <text x="0" y="-20" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fb6f92">N</text>
      </g>
      ${pinsHtml}
    </svg>
  `;

  els.mapClearBtn.hidden = state.selectedCity === 'all';

  els.worldMapWrap.querySelectorAll('.map-pin').forEach((pin) => {
    const city = pin.dataset.city;
    const list = byCity.get(city) || [];

    const showTip = () => {
      const rect = pin.getBoundingClientRect();
      const stageRect = els.mapStage.getBoundingClientRect();
      const titles = list
        .slice(0, 3)
        .map((e) => `• ${escapeHtml(e.title)} (${escapeHtml(e.startDate.slice(5))})`)
        .join('<br/>');
      const extra = list.length > 3 ? `<br/>…等共 ${list.length} 場` : '';
      els.mapTooltip.innerHTML = `<strong>📍 ${escapeHtml(CITY_COORDS[city]?.label || city)}</strong>${titles}${extra}`;
      els.mapTooltip.hidden = false;
      els.mapTooltip.style.left = `${Math.min(Math.max(10, rect.left - stageRect.left + 14), stageRect.width - 250)}px`;
      els.mapTooltip.style.top = `${Math.max(10, rect.top - stageRect.top - 12)}px`;
    };

    const toggleCity = () => {
      state.selectedCity = state.selectedCity === city ? 'all' : city;
      renderMapAndHotspots();
      renderAll();
      if (state.selectedCity !== 'all') showToast(`📍 已篩選「${city}」的展覽公告`);
    };

    pin.addEventListener('mouseenter', showTip);
    pin.addEventListener('focus', showTip);
    pin.addEventListener('mouseleave', () => {
      els.mapTooltip.hidden = true;
    });
    pin.addEventListener('blur', () => {
      els.mapTooltip.hidden = true;
    });
    pin.addEventListener('click', toggleCity);
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCity();
      }
    });
  });

  renderTaiwanInset(byCity);

  const sortedCities = [...byCity.entries()].sort((a, b) => {
    if (a[1][0].scope !== b[1][0].scope) return a[1][0].scope === 'domestic' ? -1 : 1;
    return b[1].length - a[1].length;
  });

  els.hotspotList.innerHTML = sortedCities
    .map(([city, list]) => {
      const flag = list[0].scope === 'domestic' ? '🇹🇼' : '🌍';
      const active = state.selectedCity === city ? 'active' : '';
      return `
        <button type="button" class="hotspot-btn ${active}" data-city="${escapeHtml(city)}">
          <span>${flag} ${escapeHtml(CITY_COORDS[city]?.label || city)}</span>
          <span class="hotspot-count">${list.length} 場</span>
        </button>
      `;
    })
    .join('');

  els.hotspotList.querySelectorAll('.hotspot-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const city = btn.dataset.city;
      state.selectedCity = state.selectedCity === city ? 'all' : city;
      renderMapAndHotspots();
      renderAll();
    });
  });
}

function renderMapAndHotspots() {
  renderWorldMap();
}

function renderCharts() {
  const monthCounts = Array.from({ length: 12 }, (_, idx) => {
    const m = idx + 1;
    const count = state.expos.filter((e) => {
      const sm = Number(e.startDate.slice(5, 7));
      const em = Number(e.endDate.slice(5, 7));
      return m >= sm && m <= em;
    }).length;
    return { month: m, count };
  });
  const maxMonth = Math.max(1, ...monthCounts.map((x) => x.count));

  els.monthBarChart.innerHTML = monthCounts
    .map(({ month, count }) => {
      const heightPct = count === 0 ? 6 : Math.round((count / maxMonth) * 100);
      const isActive = state.month === String(month);
      return `
        <button type="button" class="bar-col ${count === 0 ? 'is-zero' : ''} ${isActive ? 'active' : ''}" data-month="${month}" title="${month} 月：${count} 場">
          <span class="bar-num">${count}</span>
          <span class="bar-pillar" style="height: ${heightPct}%;"></span>
          <span class="bar-label">${month}月</span>
        </button>
      `;
    })
    .join('');

  els.monthBarChart.querySelectorAll('.bar-col').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.month;
      state.month = state.month === m ? 'all' : m;
      els.monthSelect.value = state.month;
      renderCharts();
      renderAll();
    });
  });

  const topics = Object.keys(TOPIC_META);
  const counts = topics.map((t) => ({
    topic: t,
    ...TOPIC_META[t],
    count: state.expos.filter((e) => (e.categories || []).includes(t)).length
  }));
  const totalTags = Math.max(1, counts.reduce((sum, item) => sum + item.count, 0));
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const arcs = counts
    .map((item) => {
      const len = (item.count / totalTags) * circumference;
      const svg = `<circle cx="76" cy="76" r="${radius}" fill="transparent" stroke="${item.color}" stroke-width="24" stroke-dasharray="${len.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" />`;
      offset += len;
      return svg;
    })
    .join('');

  els.topicDonutChart.innerHTML = `
    <svg width="152" height="152" viewBox="0 0 152 152" role="img" aria-label="四大領域展覽佔比甜甜圈圖">
      <g transform="rotate(-90 76 76)">${arcs}</g>
      <text x="76" y="73" text-anchor="middle" font-size="18" font-weight="900" fill="currentColor">${state.expos.length}</text>
      <text x="76" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">場展覽</text>
    </svg>
    <div class="donut-legend">
      ${counts
        .map(
          (item) => `
          <button type="button" class="legend-item ${state.selectedTopics.has(item.topic) ? 'active' : ''}" data-topic="${item.topic}">
            <span class="legend-left">
              <span class="legend-dot" style="background:${item.color}"></span>
              <span>${item.icon} ${item.topic}</span>
            </span>
            <span>${item.count} 場</span>
          </button>
        `
        )
        .join('')}
    </div>
  `;

  els.topicDonutChart.querySelectorAll('.legend-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const topic = btn.dataset.topic;
      if (state.selectedTopics.has(topic)) state.selectedTopics.delete(topic);
      else state.selectedTopics.add(topic);
      syncTopicChipsUi();
      renderCharts();
      renderAll();
    });
  });
}

/* 互動月曆 */
function renderCalendar() {
  const year = state.calYear;
  const month = state.calMonth;
  els.calMonthTitle.textContent = `${year} 年 ${month} 月`;

  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];

  const cells = weekdays.map((d) => `<div class="cal-weekday">${d}</div>`);
  for (let i = 0; i < firstDay; i += 1) {
    cells.push('<div class="cal-cell is-empty"></div>');
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayExpos = state.expos.filter((e) => iso >= e.startDate && iso <= e.endDate);
    const pills = dayExpos
      .slice(0, 2)
      .map(
        (e) =>
          `<button type="button" class="cal-expo-pill ${e.scope === 'international' ? 'is-intl' : ''} js-cal-expo" data-id="${escapeHtml(e.id)}" title="${escapeHtml(e.title)}">${escapeHtml(e.title)}</button>`
      )
      .join('');
    const more = dayExpos.length > 2 ? `<span style="font-size:0.68rem;color:var(--pink-600);font-weight:700;">+${dayExpos.length - 2} 場</span>` : '';

    cells.push(`
      <div class="cal-cell ${dayExpos.length > 0 ? 'has-expo' : ''}">
        <span class="cal-day-num">${day}</span>
        ${pills}
        ${more}
      </div>
    `);
  }

  els.calendarGrid.innerHTML = cells.join('');
  els.calendarGrid.querySelectorAll('.js-cal-expo').forEach((btn) => {
    btn.addEventListener('click', () => openExpoDetail(btn.dataset.id));
  });
}

function populateYearOptions() {
  const years = [...new Set(state.expos.map((e) => e.startDate.slice(0, 4)))].sort();
  els.yearSelect.innerHTML = '<option value="all">🗓️ 全部年份</option>';
  for (const year of years) {
    const opt = document.createElement('option');
    opt.value = year;
    opt.textContent = `${year} 年`;
    els.yearSelect.appendChild(opt);
  }
}

function updateStats() {
  const withStatus = state.expos.map((e) => ({ ...e, _status: computeExpoStatus(e) }));
  els.statTotal.textContent = withStatus.length;
  els.statUpcoming.textContent = withStatus.filter(
    (e) => e._status.key === 'upcoming' || e._status.key === 'ongoing'
  ).length;
  els.statDomestic.textContent = withStatus.filter((e) => e.scope === 'domestic').length;
  els.statInternational.textContent = withStatus.filter((e) => e.scope === 'international').length;
}

function getFilteredExpos() {
  const keyword = state.search.trim().toLowerCase();

  const filtered = state.expos
    .map((expo) => ({ ...expo, _status: computeExpoStatus(expo) }))
    .filter((expo) => {
      if (state.selectedCity !== 'all' && expo.city !== state.selectedCity) return false;
      if (state.selectedTopics.size > 0) {
        const hasTopic = expo.categories.some((cat) => state.selectedTopics.has(cat));
        if (!hasTopic) return false;
      }
      if (state.scope !== 'all' && expo.scope !== state.scope) return false;
      if (state.status === 'active') {
        if (expo._status.key !== 'upcoming' && expo._status.key !== 'ongoing') return false;
      } else if (state.status !== 'all' && expo._status.key !== state.status) {
        return false;
      }
      if (state.year !== 'all' && !expo.startDate.startsWith(state.year)) return false;
      if (state.month !== 'all') {
        const sm = Number(expo.startDate.slice(5, 7));
        const em = Number(expo.endDate.slice(5, 7));
        const tm = Number(state.month);
        if (tm < sm || tm > em) return false;
      }
      if (keyword) {
        const haystack = [
          expo.title,
          expo.enTitle,
          expo.country,
          expo.city,
          expo.venue,
          expo.organizer,
          expo.summary,
          ...(expo.categories || [])
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(keyword)) return false;
      }
      return true;
    });

  filtered.sort((a, b) => {
    if (state.sort === 'date-asc') return a.startDate.localeCompare(b.startDate);
    if (state.sort === 'date-desc') return b.startDate.localeCompare(a.startDate);
    if (state.sort === 'domestic-first') {
      if (a.scope !== b.scope) return a.scope === 'domestic' ? -1 : 1;
      return a.startDate.localeCompare(b.startDate);
    }
    const rank = { ongoing: 0, upcoming: 1, ended: 2 };
    if (rank[a._status.key] !== rank[b._status.key]) {
      return rank[a._status.key] - rank[b._status.key];
    }
    if (a._status.key === 'ended') return b.startDate.localeCompare(a.startDate);
    return a.startDate.localeCompare(b.startDate);
  });

  return filtered;
}

function renderTopicTags(categories = []) {
  return categories
    .map((cat) => {
      const meta = TOPIC_META[cat] || { icon: '🌸', className: 'topic-assistive' };
      return `<span class="topic-tag ${meta.className}">${meta.icon} ${escapeHtml(cat)}</span>`;
    })
    .join('');
}

function renderExpos() {
  const list = getFilteredExpos();
  const cityLabel = state.selectedCity !== 'all' ? `（已鎖定：${state.selectedCity}）` : '';
  els.resultCounter.textContent = `共篩選出 ${list.length} / ${state.expos.length} 場展覽${cityLabel}`;
  els.expoContainer.classList.toggle('timeline-mode', state.viewMode === 'timeline');

  if (list.length === 0) {
    els.expoContainer.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 2rem; margin: 0 0 8px;">🌸</p>
        <p style="font-weight: 800; font-size: 1.05rem; margin: 0 0 6px;">找不到符合篩選條件的展覽公告</p>
        <p style="margin: 0 0 14px;">試著調整關鍵字、地圖地區或重設篩選條件看看吧！</p>
        <button type="button" class="btn-soft-pink" id="empty-reset-btn">↺ 顯示全部展覽</button>
      </div>
    `;
    document.getElementById('empty-reset-btn')?.addEventListener('click', resetFilters);
    return;
  }

  els.expoContainer.innerHTML = list
    .map((expo) => {
      const scopeBadge =
        expo.scope === 'domestic'
          ? '<span class="scope-badge scope-domestic">🇹🇼 國內展覽</span>'
          : `<span class="scope-badge scope-international">🌍 國外・${escapeHtml(expo.country)}</span>`;

      const isSaved = state.savedIds.has(expo.id);
      const isCompared = state.compareIds.has(expo.id);
      const safeId = escapeHtml(expo.id);
      const dateRange = formatDateRange(expo.startDate, expo.endDate);
      const daysCount = getDurationDays(expo.startDate, expo.endDate);

      const heartBtn = `<button type="button" class="heart-save-btn ${isSaved ? 'saved' : ''} js-save-btn" data-id="${safeId}" aria-pressed="${isSaved}">${isSaved ? '♥ 已收藏' : '♡ 收藏'}</button>`;
      const compareBtn = `<button type="button" class="heart-save-btn ${isCompared ? 'saved' : ''} js-compare-btn" data-id="${safeId}" aria-pressed="${isCompared}" title="加入並排比較">${isCompared ? '⚖️ 已選' : '⚖️ 比較'}</button>`;

      if (state.viewMode === 'timeline') {
        return `
          <article class="expo-card ${expo._status.key === 'ended' ? 'is-ended' : ''} ${isSaved ? 'is-saved' : ''}">
            <div class="timeline-date-col">
              <div class="timeline-date-main">${escapeHtml(dateRange)}</div>
              <div class="timeline-date-sub">${escapeHtml(expo.city)}・共 ${daysCount} 天・${escapeHtml(expo._status.label)}</div>
            </div>
            <div>
              <div class="badge-group" style="margin-bottom: 8px;">
                ${scopeBadge}
                ${heartBtn}
                ${compareBtn}
                ${renderTopicTags(expo.categories)}
              </div>
              <h3 class="expo-title js-detail-trigger" data-id="${safeId}" tabindex="0">${escapeHtml(expo.title)}</h3>
              <p class="expo-en-title">${escapeHtml(expo.enTitle)} ｜ 📍 ${escapeHtml(expo.venue)}</p>
              <p class="expo-desc" style="margin-top: 8px;">${escapeHtml(expo.summary)}</p>
            </div>
            <div class="expo-actions" style="border-top: none; padding-top: 0; flex-direction: column;">
              <button type="button" class="btn-primary-pink js-detail-trigger" data-id="${safeId}">✨ 展覽詳情</button>
              <button type="button" class="btn-soft-pink js-tts-btn" data-id="${safeId}">🔊 朗讀</button>
            </div>
          </article>
        `;
      }

      return `
        <article class="expo-card ${expo._status.key === 'ended' ? 'is-ended' : ''} ${isSaved ? 'is-saved' : ''}">
          <div class="expo-card-top">
            <div class="badge-group">
              ${scopeBadge}
              <span class="status-badge ${expo._status.badgeClass}">${escapeHtml(expo._status.label)}</span>
            </div>
            <div class="card-mini-tools">
              ${compareBtn}
              ${heartBtn}
            </div>
          </div>

          <div>
            <h3 class="expo-title js-detail-trigger" data-id="${safeId}" tabindex="0">${escapeHtml(expo.title)}</h3>
            <p class="expo-en-title">${escapeHtml(expo.enTitle)}</p>
          </div>

          <div class="topic-tags">${renderTopicTags(expo.categories)}</div>

          <div class="expo-info-list">
            <div class="info-row"><span class="info-icon">🗓️</span><span><strong>展期：</strong>${escapeHtml(dateRange)}（共 ${daysCount} 天）</span></div>
            <div class="info-row"><span class="info-icon">📍</span><span><strong>地點：</strong>${escapeHtml(expo.city)}｜${escapeHtml(expo.venue)}</span></div>
            <div class="info-row"><span class="info-icon">🎀</span><span><strong>主辦：</strong>${escapeHtml(expo.organizer)}</span></div>
          </div>

          <p class="expo-desc">${escapeHtml(expo.summary)}</p>

          <div class="expo-actions">
            <a class="btn-primary-pink" href="${escapeHtml(expo.url)}" target="_blank" rel="noopener noreferrer">前往官網 ↗</a>
            <button type="button" class="btn-soft-pink js-detail-trigger" data-id="${safeId}">✨ 詳情</button>
            <button type="button" class="btn-soft-pink js-tts-btn" data-id="${safeId}" title="語音朗讀展覽資訊">🔊</button>
            <button type="button" class="btn-soft-pink js-ics-btn" data-id="${safeId}" title="下載 .ics 行事曆">📅</button>
            <button type="button" class="btn-soft-pink js-copy-btn" data-id="${safeId}" title="複製資訊">📋</button>
          </div>
        </article>
      `;
    })
    .join('');

  bindCardActions();
}

function renderAutoAnnouncements() {
  const announcements = state.autoAnnouncements || [];
  if (announcements.length === 0) {
    els.autoFeedSection.hidden = true;
    return;
  }
  const keyword = state.search.trim().toLowerCase();
  const filtered = announcements.filter((item) => {
    if (state.scope !== 'all' && item.scope !== state.scope) return false;
    if (state.selectedTopics.size > 0) {
      const hit = (item.categories || []).some((cat) => state.selectedTopics.has(cat));
      if (!hit) return false;
    }
    if (keyword) {
      const hay = `${item.title} ${item.source} ${(item.categories || []).join(' ')}`.toLowerCase();
      if (!hay.includes(keyword)) return false;
    }
    return true;
  });

  els.autoFeedSection.hidden = false;
  els.feedCountBadge.textContent = `${filtered.length} 則展覽公告`;

  els.autoFeedList.innerHTML =
    filtered.length === 0
      ? '<p style="color: var(--text-muted); margin: 0;">目前篩選條件下尚無符合的自動快訊。</p>'
      : filtered
          .map(
            (item) => `
          <article class="feed-item">
            <div class="feed-item-meta">
              <span>${item.scope === 'domestic' ? '🇹🇼 國內' : '🌍 國外'}・${escapeHtml(item.source)}</span>
              <span>${escapeHtml(item.publishedAt.slice(0, 10))}</span>
            </div>
            <h3 class="feed-item-title">
              <a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)} ↗</a>
            </h3>
            <div class="topic-tags">${renderTopicTags(item.categories)}</div>
          </article>
        `
          )
          .join('');
}

function buildIcsString(expos) {
  const events = expos.map((expo) => {
    const start = expo.startDate.replace(/-/g, '');
    const endDateObj = new Date(`${expo.endDate}T00:00:00`);
    endDateObj.setDate(endDateObj.getDate() + 1);
    const end = [
      endDateObj.getFullYear(),
      String(endDateObj.getMonth() + 1).padStart(2, '0'),
      String(endDateObj.getDate()).padStart(2, '0')
    ].join('');

    return [
      'BEGIN:VEVENT',
      `UID:${expo.id}@healthcare-expo-board`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${expo.title} (${expo.enTitle})`,
      `LOCATION:${expo.city} - ${expo.venue}`,
      `DESCRIPTION:${expo.summary} 官網：${expo.url}`,
      `URL:${expo.url}`,
      'END:VEVENT'
    ].join('\r\n');
  });

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Healthcare Expo Board//ZH-TW',
    ...events,
    'END:VCALENDAR'
  ].join('\r\n');
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function toggleSaveExpo(id) {
  if (state.savedIds.has(id)) {
    state.savedIds.delete(id);
    showToast('已從觀展口袋清單移除');
  } else {
    state.savedIds.add(id);
    showToast('💖 已加入我的觀展口袋清單！');
  }
  localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify([...state.savedIds]));
  renderPlanner();
  renderExpos();
}

function toggleCompareExpo(id) {
  if (state.compareIds.has(id)) {
    state.compareIds.delete(id);
    showToast('已從比較表移除');
  } else {
    if (state.compareIds.size >= 3) {
      return showToast('⚖️ 最多可同時比較 3 場展覽喔！');
    }
    state.compareIds.add(id);
    showToast('⚖️ 已加入展覽比較表！');
  }
  localStorage.setItem(STORAGE_COMPARE_KEY, JSON.stringify([...state.compareIds]));
  updateCompareDock();
  renderExpos();
}

function updateCompareDock() {
  const count = state.compareIds.size;
  els.compareCount.textContent = count;
  els.openCompareBtn.hidden = count === 0;
}

function openCompareModal() {
  const list = state.expos.filter((e) => state.compareIds.has(e.id));
  if (list.length === 0) return showToast('請先在卡片上點選「⚖️ 比較」');

  const topics = ['輔具', '長照', '遠距醫療', '智慧醫療'];
  const headerCols = list
    .map(
      (e) =>
        `<th>${escapeHtml(e.title)}<br/><small style="font-weight:600;color:var(--text-muted);">${escapeHtml(e.city)}</small></th>`
    )
    .join('');

  const rows = [
    ['地區範圍', ...list.map((e) => (e.scope === 'domestic' ? '🇹🇼 國內展覽' : `🌍 國外 (${e.country})`))],
    ['展覽日期', ...list.map((e) => `${formatDateRange(e.startDate, e.endDate)}（${getDurationDays(e.startDate, e.endDate)} 天）`)],
    ['目前狀態', ...list.map((e) => computeExpoStatus(e).label)],
    ['展覽場館', ...list.map((e) => e.venue)],
    ['主辦單位', ...list.map((e) => e.organizer)],
    ...topics.map((t) => [
      `${TOPIC_META[t].icon} ${t}`,
      ...list.map((e) => ((e.categories || []).includes(t) ? '✅ 有涵蓋' : '—'))
    ]),
    [
      '官網連結',
      ...list.map(
        (e) =>
          `<a href="${escapeHtml(e.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--pink-600);font-weight:700;">前往官網 ↗</a>`
      )
    ]
  ];

  els.compareBody.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr><th>比較項目</th>${headerCols}</tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r, idx) =>
                `<tr><td><strong>${escapeHtml(r[0])}</strong></td>${r
                  .slice(1)
                  .map((cell) => `<td>${idx === rows.length - 1 ? cell : escapeHtml(cell)}</td>`)
                  .join('')}</tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
    <div class="expo-actions" style="margin-top: 14px;">
      <button type="button" class="btn-soft-pink" id="clear-compare-btn">🗑️ 清空比較項目</button>
    </div>
  `;

  document.getElementById('clear-compare-btn')?.addEventListener('click', () => {
    state.compareIds.clear();
    localStorage.setItem(STORAGE_COMPARE_KEY, '[]');
    updateCompareDock();
    renderExpos();
    els.compareModal.hidden = true;
  });

  els.compareModal.hidden = false;
}

function renderQuizResults() {
  const profile = QUIZ_PROFILES[state.quizRole] || QUIZ_PROFILES.caregiver;
  const scored = state.expos
    .map((e) => ({ ...e, _status: computeExpoStatus(e) }))
    .filter((e) => state.quizScope === 'all' || e.scope === state.quizScope)
    .filter((e) => e._status.key !== 'ended')
    .map((e) => {
      const score = (e.categories || []).reduce((acc, c) => acc + (profile.weights[c] || 1), 0);
      return { expo: e, score };
    })
    .sort((a, b) => b.score - a.score || a.expo.startDate.localeCompare(b.expo.startDate))
    .slice(0, 4);

  if (scored.length === 0) {
    els.quizResults.innerHTML = '<p style="color:var(--text-muted);">暫無符合的未來展覽。</p>';
    return;
  }

  els.quizResults.innerHTML = scored
    .map(({ expo }, idx) => {
      const saved = state.savedIds.has(expo.id);
      return `
        <div class="quiz-rec-card">
          <div>
            <h4>Top ${idx + 1}・${escapeHtml(expo.title)}（${escapeHtml(expo.city)}）</h4>
            <p>🗓️ ${escapeHtml(formatDateRange(expo.startDate, expo.endDate))} ｜ 💡 ${escapeHtml(profile.reason)}</p>
            <div class="topic-tags" style="margin-top:6px;">${renderTopicTags(expo.categories)}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn-soft-pink js-quiz-detail" data-id="${escapeHtml(expo.id)}">✨ 詳情</button>
            <button type="button" class="btn-primary-pink js-quiz-save" data-id="${escapeHtml(expo.id)}">${saved ? '♥ 已收藏' : '♡ 收藏'}</button>
          </div>
        </div>
      `;
    })
    .join('');

  els.quizResults.querySelectorAll('.js-quiz-detail').forEach((btn) => {
    btn.addEventListener('click', () => {
      els.quizModal.hidden = true;
      openExpoDetail(btn.dataset.id);
    });
  });

  els.quizResults.querySelectorAll('.js-quiz-save').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleSaveExpo(btn.dataset.id);
      renderQuizResults();
    });
  });
}

function detectConflicts(savedExpos) {
  const conflicts = [];
  for (let i = 0; i < savedExpos.length; i += 1) {
    for (let j = i + 1; j < savedExpos.length; j += 1) {
      const a = savedExpos[i];
      const b = savedExpos[j];
      if (a.startDate <= b.endDate && b.startDate <= a.endDate) {
        conflicts.push(`「${a.title}」與「${b.title}」展期重疊（${formatDateRange(a.startDate, a.endDate)} vs ${formatDateRange(b.startDate, b.endDate)}）`);
      }
    }
  }
  return conflicts;
}

function renderPlanner() {
  const savedExpos = state.expos
    .filter((e) => state.savedIds.has(e.id))
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  els.plannerCount.textContent = savedExpos.length;

  const conflicts = detectConflicts(savedExpos);
  if (conflicts.length > 0) {
    els.conflictAlert.hidden = false;
    els.conflictAlert.innerHTML = `⚠️ <strong>展期撞期提醒（偵測到 ${conflicts.length} 組重疊）：</strong><br/>${conflicts.map((c) => `• ${escapeHtml(c)}`).join('<br/>')}`;
  } else {
    els.conflictAlert.hidden = true;
  }

  if (savedExpos.length === 0) {
    els.plannerList.innerHTML = `
      <div class="empty-state" style="padding: 28px 16px;">
        <p style="font-size: 1.6rem; margin: 0 0 6px;">🎀</p>
        <p style="margin: 0; font-weight: 700;">目前還沒有收藏展覽喔！</p>
        <p style="margin: 4px 0 0; font-size: 0.82rem;">點擊展覽卡片右上角的「♡ 收藏」就能加入規劃。</p>
      </div>
    `;
    return;
  }

  els.plannerList.innerHTML = savedExpos
    .map((expo) => {
      const status = computeExpoStatus(expo);
      return `
        <div class="planner-item">
          <div>
            <h4>${escapeHtml(expo.title)}</h4>
            <p>🗓️ ${escapeHtml(formatDateRange(expo.startDate, expo.endDate))} ・ ${escapeHtml(status.label)}</p>
            <p>📍 ${escapeHtml(expo.city)}｜${escapeHtml(expo.venue)}</p>
          </div>
          <button type="button" class="btn-soft-pink btn-xs js-remove-saved" data-id="${escapeHtml(expo.id)}">移除</button>
        </div>
      `;
    })
    .join('');

  els.plannerList.querySelectorAll('.js-remove-saved').forEach((btn) => {
    btn.addEventListener('click', () => toggleSaveExpo(btn.dataset.id));
  });
}

function openExpoDetail(id) {
  const expo = state.expos.find((e) => e.id === id);
  if (!expo) return;

  const status = computeExpoStatus(expo);
  const days = getDurationDays(expo.startDate, expo.endDate);
  const tz = CITY_COORDS[expo.city]?.tz || '依主辦國當地時間為準';
  const related = state.expos
    .filter((other) => other.id !== expo.id)
    .map((other) => ({
      expo: other,
      overlap: (other.categories || []).filter((c) => (expo.categories || []).includes(c)).length
    }))
    .filter((item) => item.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap || a.expo.startDate.localeCompare(b.expo.startDate))
    .slice(0, 3);

  els.detailTitle.textContent = `✨ ${expo.title}`;
  els.detailBody.innerHTML = `
    <p class="expo-en-title" style="margin-top: 4px;">${escapeHtml(expo.enTitle)}</p>
    <div class="badge-group" style="margin: 12px 0;">
      <span class="scope-badge ${expo.scope === 'domestic' ? 'scope-domestic' : 'scope-international'}">
        ${expo.scope === 'domestic' ? '🇹🇼 國內展覽' : `🌍 國外展覽・${escapeHtml(expo.country)}`}
      </span>
      <span class="status-badge ${status.badgeClass}">${escapeHtml(status.label)}</span>
      ${renderTopicTags(expo.categories)}
    </div>

    <div class="detail-hero-box">
      <div><strong>🗓️ 展覽日期：</strong>${escapeHtml(formatDateRange(expo.startDate, expo.endDate))}（共 ${days} 天）</div>
      <div><strong>📍 展覽地點：</strong>${escapeHtml(expo.city)}｜${escapeHtml(expo.venue)}</div>
      <div><strong>🕒 當地時區：</strong>${escapeHtml(tz)}</div>
      <div><strong>🎀 主辦單位：</strong>${escapeHtml(expo.organizer)}</div>
      <div><strong>🔗 官方同步狀態：</strong>${expo.officialStatus === 'reachable' ? '✓ 官網連線驗證正常' : '已收錄展覽公告'}</div>
    </div>

    <div class="detail-section">
      <strong>📝 展覽重點介紹</strong>
      <p style="margin: 6px 0 0; color: var(--text-muted);">${escapeHtml(expo.summary)}</p>
    </div>

    <div class="expo-actions" style="margin-top: 16px;">
      <a class="btn-primary-pink" href="${escapeHtml(expo.url)}" target="_blank" rel="noopener noreferrer">前往官方網站 ↗</a>
      <button type="button" class="btn-soft-pink" id="detail-tts-btn">🔊 語音朗讀</button>
      <button type="button" class="btn-soft-pink" id="detail-save-btn">
        ${state.savedIds.has(expo.id) ? '♥ 已收藏' : '♡ 加入清單'}
      </button>
      <button type="button" class="btn-soft-pink" id="detail-ics-btn">📅 行事曆</button>
    </div>

    <div class="detail-section">
      <strong>🪄 系統智慧推薦：同領域相似展覽</strong>
      <div class="related-grid">
        ${related
          .map(
            ({ expo: r }) => `
            <button type="button" class="related-card js-related-jump" data-id="${escapeHtml(r.id)}">
              <strong>${escapeHtml(r.title)}</strong>
              <span>🗓️ ${escapeHtml(formatDateRange(r.startDate, r.endDate))} ・ ${escapeHtml(r.city)}</span>
            </button>
          `
          )
          .join('')}
      </div>
    </div>
  `;

  document.getElementById('detail-tts-btn')?.addEventListener('click', () => speakExpo(expo));
  document.getElementById('detail-save-btn')?.addEventListener('click', () => {
    toggleSaveExpo(expo.id);
    openExpoDetail(expo.id);
  });
  document.getElementById('detail-ics-btn')?.addEventListener('click', () => {
    downloadFile(`${expo.id}.ics`, buildIcsString([expo]), 'text/calendar;charset=utf-8');
    showToast(`📅 已下載「${expo.title}」行事曆！`);
  });

  els.detailBody.querySelectorAll('.js-related-jump').forEach((btn) => {
    btn.addEventListener('click', () => openExpoDetail(btn.dataset.id));
  });

  els.detailModal.hidden = false;
}

async function copyExpoInfo(expo) {
  const text = `【${expo.title}】\n展期：${formatDateRange(expo.startDate, expo.endDate)}\n地點：${expo.city}｜${expo.venue}\n領域：${expo.categories.join('、')}\n官網：${expo.url}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast('📋 已複製展覽公告資訊！');
  } catch {
    showToast('請手動選取複製，或直接點選官網連結');
  }
}

function bindCardActions() {
  document.querySelectorAll('.js-save-btn').forEach((btn) => {
    btn.addEventListener('click', () => toggleSaveExpo(btn.dataset.id));
  });
  document.querySelectorAll('.js-compare-btn').forEach((btn) => {
    btn.addEventListener('click', () => toggleCompareExpo(btn.dataset.id));
  });
  document.querySelectorAll('.js-detail-trigger').forEach((el) => {
    el.addEventListener('click', () => openExpoDetail(el.dataset.id));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openExpoDetail(el.dataset.id);
      }
    });
  });
  document.querySelectorAll('.js-tts-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expo = state.expos.find((e) => e.id === btn.dataset.id);
      if (expo) speakExpo(expo);
    });
  });
  document.querySelectorAll('.js-ics-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expo = state.expos.find((e) => e.id === btn.dataset.id);
      if (expo) {
        downloadFile(`${expo.id}.ics`, buildIcsString([expo]), 'text/calendar;charset=utf-8');
        showToast(`📅 已下載「${expo.title}」行事曆檔案！`);
      }
    });
  });
  document.querySelectorAll('.js-copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expo = state.expos.find((e) => e.id === btn.dataset.id);
      if (expo) copyExpoInfo(expo);
    });
  });
}

function syncTopicChipsUi() {
  els.topicChips.querySelectorAll('.filter-chip').forEach((btn) => {
    const topic = btn.dataset.topic;
    btn.classList.toggle(
      'active',
      topic === 'all' ? state.selectedTopics.size === 0 : state.selectedTopics.has(topic)
    );
  });
}

function resetFilters() {
  state.selectedTopics.clear();
  state.selectedCity = 'all';
  state.scope = 'all';
  state.status = 'all';
  state.year = 'all';
  state.month = 'all';
  state.search = '';
  state.sort = 'upcoming-first';

  els.searchInput.value = '';
  els.scopeSelect.value = 'all';
  els.statusSelect.value = 'all';
  els.yearSelect.value = 'all';
  els.monthSelect.value = 'all';
  els.sortSelect.value = 'upcoming-first';

  syncTopicChipsUi();
  renderMapAndHotspots();
  renderCharts();
  renderAll();
  showToast('✨ 已重設所有篩選條件');
}

function switchInsightTab(tab) {
  state.insightTab = tab;
  els.tabMapBtn.classList.toggle('active', tab === 'map');
  els.tabChartBtn.classList.toggle('active', tab === 'charts');
  els.tabCalBtn.classList.toggle('active', tab === 'calendar');
  els.tabHideBtn.classList.toggle('active', tab === 'none');
  els.insightMapView.hidden = tab !== 'map';
  els.insightChartView.hidden = tab !== 'charts';
  els.insightCalView.hidden = tab !== 'calendar';
}

function renderSyncSummaryModal() {
  const summary = state.syncSummary || {};
  const lines = [
    `最近自動更新時間：${formatDateTime(state.lastAutoUpdated)}`,
    `收錄展覽總筆數：${summary.totalExpos ?? state.expos.length} 場（僅限展覽公告）`,
    `官網自動巡檢狀態：${summary.officialSitesReachable ?? '-'} / ${summary.officialSitesChecked ?? '-'} 站連線驗證完成`,
    `RSS 展覽快訊過濾筆數：${summary.rssAnnouncementsCount ?? (state.autoAnnouncements?.length || 0)} 則`,
    `政府開放資料比對新增：${summary.openDataMatchedCount ?? 0} 場`
  ];
  els.syncSummaryList.innerHTML = lines.map((line) => `<li>${escapeHtml(line)}</li>`).join('');
}

function renderAll() {
  renderExpos();
  renderAutoAnnouncements();
}

function bindEvents() {
  document.querySelectorAll('.theme-dot').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
  });

  els.darkModeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-mode');
    applyMode(current === 'dark' ? 'light' : 'dark');
  });

  // 無障礙工具列開關與控制
  const toggleA11yPanel = (force) => {
    const nextHidden = typeof force === 'boolean' ? !force : !els.a11yPanel.hidden;
    els.a11yPanel.hidden = nextHidden;
    els.openA11yBtn.setAttribute('aria-expanded', String(!nextHidden));
  };

  els.openA11yBtn.addEventListener('click', () => toggleA11yPanel());
  els.closeA11yBtn.addEventListener('click', () => toggleA11yPanel(false));

  document.querySelectorAll('.a11y-btn[data-font]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.a11y.font = btn.dataset.font;
      applyA11y();
    });
  });

  els.a11yContrastBtn.addEventListener('click', () => {
    state.a11y.highContrast = !state.a11y.highContrast;
    applyA11y();
  });
  els.a11yMotionBtn.addEventListener('click', () => {
    state.a11y.reduceMotion = !state.a11y.reduceMotion;
    applyA11y();
  });
  els.a11yGuideBtn.addEventListener('click', () => {
    state.a11y.readingGuide = !state.a11y.readingGuide;
    applyA11y();
  });
  els.a11yStopTtsBtn.addEventListener('click', () => {
    stopSpeech();
    showToast('🔇 已停止語音朗讀');
  });
  els.a11yResetBtn.addEventListener('click', () => {
    state.a11y = { ...defaultA11y };
    applyA11y();
    showToast('↺ 已重設無障礙設定');
  });

  document.addEventListener('mousemove', (e) => {
    if (state.a11y.readingGuide && !els.readingGuide.hidden) {
      els.readingGuide.style.top = `${e.clientY + 12}px`;
    }
  });

  // 探索分頁
  els.tabMapBtn.addEventListener('click', () => switchInsightTab('map'));
  els.tabChartBtn.addEventListener('click', () => switchInsightTab('charts'));
  els.tabCalBtn.addEventListener('click', () => switchInsightTab('calendar'));
  els.tabHideBtn.addEventListener('click', () => switchInsightTab('none'));

  els.calPrevBtn.addEventListener('click', () => {
    state.calMonth -= 1;
    if (state.calMonth < 1) {
      state.calMonth = 12;
      state.calYear -= 1;
    }
    renderCalendar();
  });
  els.calNextBtn.addEventListener('click', () => {
    state.calMonth += 1;
    if (state.calMonth > 12) {
      state.calMonth = 1;
      state.calYear += 1;
    }
    renderCalendar();
  });
  els.calQuickJump.querySelectorAll('button[data-ym]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [y, m] = btn.dataset.ym.split('-').map(Number);
      state.calYear = y;
      state.calMonth = m;
      renderCalendar();
    });
  });

  els.mapClearBtn.addEventListener('click', () => {
    state.selectedCity = 'all';
    renderMapAndHotspots();
    renderAll();
  });

  els.spotlightDetailBtn.addEventListener('click', () => {
    if (state.spotlightExpo) openExpoDetail(state.spotlightExpo.id);
  });

  // 篩選器
  els.topicChips.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-chip');
    if (!btn) return;
    const topic = btn.dataset.topic;
    if (topic === 'all') state.selectedTopics.clear();
    else if (state.selectedTopics.has(topic)) state.selectedTopics.delete(topic);
    else state.selectedTopics.add(topic);
    syncTopicChipsUi();
    renderCharts();
    renderAll();
  });

  els.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderAll();
  });
  els.scopeSelect.addEventListener('change', (e) => {
    state.scope = e.target.value;
    renderAll();
  });
  els.statusSelect.addEventListener('change', (e) => {
    state.status = e.target.value;
    renderAll();
  });
  els.yearSelect.addEventListener('change', (e) => {
    state.year = e.target.value;
    renderAll();
  });
  els.monthSelect.addEventListener('change', (e) => {
    state.month = e.target.value;
    renderCharts();
    renderAll();
  });
  els.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderExpos();
  });

  els.resetBtn.addEventListener('click', resetFilters);

  els.viewGridBtn.addEventListener('click', () => {
    state.viewMode = 'grid';
    els.viewGridBtn.classList.add('active');
    els.viewTimelineBtn.classList.remove('active');
    renderExpos();
  });
  els.viewTimelineBtn.addEventListener('click', () => {
    state.viewMode = 'timeline';
    els.viewTimelineBtn.classList.add('active');
    els.viewGridBtn.classList.remove('active');
    renderExpos();
  });

  // 口袋清單與比較表
  els.openPlannerBtn.addEventListener('click', () => {
    renderPlanner();
    els.plannerBackdrop.hidden = false;
  });
  els.closePlannerBtn.addEventListener('click', () => {
    els.plannerBackdrop.hidden = true;
  });
  els.plannerBackdrop.addEventListener('click', (e) => {
    if (e.target === els.plannerBackdrop) els.plannerBackdrop.hidden = true;
  });

  els.exportAllIcsBtn.addEventListener('click', () => {
    const saved = state.expos.filter((e) => state.savedIds.has(e.id));
    if (saved.length === 0) return showToast('請先收藏至少一場展覽喔！');
    downloadFile('my-healthcare-expos.ics', buildIcsString(saved), 'text/calendar;charset=utf-8');
    showToast(`📅 已匯出 ${saved.length} 場展覽至行事曆！`);
  });

  els.exportCsvBtn.addEventListener('click', () => {
    const saved = state.expos.filter((e) => state.savedIds.has(e.id));
    if (saved.length === 0) return showToast('請先收藏至少一場展覽喔！');
    const header = ['展覽名稱', '英文名稱', '地區', '國家', '城市', '展館', '開始日期', '結束日期', '領域分類', '官網'];
    const rows = saved.map((e) =>
      [
        e.title,
        e.enTitle,
        e.scope === 'domestic' ? '國內' : '國外',
        e.country,
        e.city,
        e.venue,
        e.startDate,
        e.endDate,
        (e.categories || []).join(' / '),
        e.url
      ]
        .map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = `\uFEFF${[header.join(','), ...rows].join('\r\n')}`;
    downloadFile('my-healthcare-expos.csv', csv, 'text/csv;charset=utf-8');
    showToast('📊 已匯出觀展計畫表 (.csv)！');
  });

  els.printPlannerBtn.addEventListener('click', () => {
    window.print();
  });

  els.clearPlannerBtn.addEventListener('click', () => {
    state.savedIds.clear();
    localStorage.setItem(STORAGE_SAVED_KEY, '[]');
    renderPlanner();
    renderExpos();
    showToast('已清空口袋清單');
  });

  els.openCompareBtn.addEventListener('click', openCompareModal);
  els.closeCompareBtn.addEventListener('click', () => {
    els.compareModal.hidden = true;
  });
  els.compareModal.addEventListener('click', (e) => {
    if (e.target === els.compareModal) els.compareModal.hidden = true;
  });

  // 配對精靈
  els.openQuizBtn.addEventListener('click', () => {
    renderQuizResults();
    els.quizModal.hidden = false;
  });
  els.closeQuizBtn.addEventListener('click', () => {
    els.quizModal.hidden = true;
  });
  els.quizModal.addEventListener('click', (e) => {
    if (e.target === els.quizModal) els.quizModal.hidden = true;
  });
  els.quizRoleChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    state.quizRole = btn.dataset.role;
    els.quizRoleChips.querySelectorAll('.filter-chip').forEach((b) => b.classList.toggle('active', b === btn));
    renderQuizResults();
  });
  els.quizScopeChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    state.quizScope = btn.dataset.qscope;
    els.quizScopeChips.querySelectorAll('.filter-chip').forEach((b) => b.classList.toggle('active', b === btn));
    renderQuizResults();
  });

  // 詳情與自動更新彈窗
  els.closeDetailBtn.addEventListener('click', () => {
    els.detailModal.hidden = true;
  });
  els.detailModal.addEventListener('click', (e) => {
    if (e.target === els.detailModal) els.detailModal.hidden = true;
  });

  const openModal = () => {
    renderSyncSummaryModal();
    els.autoModal.hidden = false;
  };
  const closeModal = () => {
    els.autoModal.hidden = true;
  };
  els.openAutoModalBtn.addEventListener('click', openModal);
  els.footerAutoBtn.addEventListener('click', openModal);
  els.closeAutoModalBtn.addEventListener('click', closeModal);
  els.autoModal.addEventListener('click', (e) => {
    if (e.target === els.autoModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.altKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      toggleA11yPanel();
    }
    if (e.key === 'Escape') {
      els.autoModal.hidden = true;
      els.detailModal.hidden = true;
      els.plannerBackdrop.hidden = true;
      els.compareModal.hidden = true;
      els.quizModal.hidden = true;
    }
  });
}

async function init() {
  applyTheme(localStorage.getItem(STORAGE_THEME_KEY) || 'strawberry');
  applyMode(localStorage.getItem(STORAGE_MODE_KEY) || 'light');
  applyA11y();
  bindEvents();
  try {
    const res = await fetch(`./data/expos.json?t=${Date.now()}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();

    state.expos = payload.expos || [];
    state.autoAnnouncements = payload.autoAnnouncements || [];
    state.syncSummary = payload.syncSummary || null;
    state.lastAutoUpdated = payload.lastAutoUpdated || null;

    els.lastUpdatedText.textContent = `最近自動同步：${formatDateTime(state.lastAutoUpdated)}`;
    populateYearOptions();
    updateStats();
    updateSpotlight();
    renderMapAndHotspots();
    renderCharts();
    renderCalendar();
    renderPlanner();
    updateCompareDock();
    renderAll();
  } catch (err) {
    els.expoContainer.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 1.8rem; margin: 0 0 8px;">🥺</p>
        <p style="font-weight: 800; margin: 0 0 6px;">無法載入展覽資料</p>
        <p style="margin: 0;">若您在本機直接雙擊開啟 HTML，瀏覽器可能會限制讀取 JSON；請使用 GitHub Pages 網址瀏覽。（${escapeHtml(err.message)}）</p>
      </div>
    `;
  }
}

init();
