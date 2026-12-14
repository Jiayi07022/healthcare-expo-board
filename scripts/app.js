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

const VENUE_GUIDES = [
  { match: '南港展覽館', transit: '🚇 台北捷運板南線／文湖線「南港展覽館站」1 號或 2 號出口直達；高鐵／台鐵「南港站」轉乘捷運 1 站即達。' },
  { match: '高雄展覽館', transit: '🚊 高雄輕軌 C8「高雄展覽館站」步行 3 分鐘；捷運紅線「三多商圈站」2 號出口步行約 10 分鐘。' },
  { match: 'Tokyo Big Sight', transit: '🚝 東京臨海線「國際展示場站」步行 7 分鐘，或搭乘百合海鷗號至「東京Big Sight站」下車直達。' },
  { match: 'Messe Düsseldorf', transit: '🚈 杜塞道夫中央車站搭乘地鐵 U78 / U79 約 15 分鐘直達「Messe Ost」站，或搭 722 公車。' },
  { match: 'ExCeL London', transit: '🚇 倫敦伊麗莎白線（Elizabeth line）或 DLR 輕軌至「Custom House」站，出口空橋直達展館。' },
  { match: 'NEC Birmingham', transit: '🚆 搭乘英國國鐵至「Birmingham International」站，由室內空橋步行 5 分鐘直達 NEC 展廳。' },
  { match: 'BITEC Bangkok', transit: '🚝 曼谷 BTS 空鐵綠線至「Bang Na 站」1 號出口，經由高架人行空橋直達 BITEC 展館。' },
  { match: '上海國家會展中心', transit: '🚇 上海地鐵 2 號線、17 號線「國家會展中心站」出站直達；虹橋高鐵／機場車程約 10 分鐘。' },
  { match: 'Dubai Exhibition Centre', transit: '🚇 杜拜地鐵紅線直達「Expo 2020 站」，出站即為 Expo City DEC 主展館。' },
  { match: 'McCormick Place', transit: '🚆 芝加哥市區搭乘 Metra Electric 線至「McCormick Place 站」直達會場大廳。' },
  { match: 'Long Beach', transit: '🚊 洛杉磯 Metro A 線（藍線）至「Downtown Long Beach 站」，步行約 5 分鐘可達。' },
  { match: 'Anaheim', transit: '🚌 鄰近安那翰迪士尼渡假區接駁網，距洛杉磯國際機場 (LAX) 或約翰韋恩機場 (SNA) 車程約 25–45 分鐘。' },
  { match: 'Hyatt Regency Grand Cypress', transit: '🚕 距離奧蘭多國際機場 (MCO) 車程約 20 分鐘，會場園區提供住宿與接駁服務。' }
];

const STORAGE_SAVED_KEY = 'pink-expo-saved-ids';
const STORAGE_COMPARE_KEY = 'pink-expo-compare-ids';
const STORAGE_NOTES_KEY = 'pink-expo-notes';
const STORAGE_THEME_KEY = 'pink-expo-theme';
const STORAGE_MODE_KEY = 'pink-expo-mode';
const STORAGE_A11Y_KEY = 'pink-expo-a11y';

const defaultA11y = {
  font: '100',
  highContrast: false,
  easyRead: false,
  eyeCare: false,
  reduceMotion: false,
  readingGuide: false
};

const HOST_COUNTRY_IDS = new Set(['158', '392', '156', '764', '784', '276', '826', '840']);

const REGION_VIEWBOXES = {
  world: '0 0 960 440',
  asia: '545 100 355 215',
  europe: '410 55 155 105',
  americas: '55 55 280 220'
};

const state = {
  expos: [],
  mapPaths: null,
  autoAnnouncements: [],
  syncSummary: null,
  lastAutoUpdated: null,
  selectedTopics: new Set(),
  selectedCity: 'all',
  mapRegion: 'world',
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
  notes: JSON.parse(localStorage.getItem(STORAGE_NOTES_KEY) || '{}'),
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
  a11yEasyReadBtn: document.getElementById('a11y-easyread-btn'),
  a11yEyeCareBtn: document.getElementById('a11y-eyecare-btn'),
  a11yMotionBtn: document.getElementById('a11y-motion-btn'),
  a11yGuideBtn: document.getElementById('a11y-guide-btn'),
  a11yStopTtsBtn: document.getElementById('a11y-stop-tts-btn'),
  a11yResetBtn: document.getElementById('a11y-reset-btn'),
  eyeCareOverlay: document.getElementById('eye-care-overlay'),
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
  keywordCloud: document.getElementById('keyword-cloud'),
  searchInput: document.getElementById('search-input'),
  voiceSearchBtn: document.getElementById('voice-search-btn'),
  scopeSelect: document.getElementById('scope-select'),
  statusSelect: document.getElementById('status-select'),
  yearSelect: document.getElementById('year-select'),
  monthSelect: document.getElementById('month-select'),
  sortSelect: document.getElementById('sort-select'),
  shareFilterBtn: document.getElementById('share-filter-btn'),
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
  commitTimeline: document.getElementById('commit-timeline'),
  introSplash: document.getElementById('intro-splash'),
  introSkipBtn: document.getElementById('intro-skip-btn'),
  heroDgnBtn: document.getElementById('hero-dgn-btn'),
  backToTopBtn: document.getElementById('back-to-top-btn'),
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
  const { font, highContrast, easyRead, eyeCare, reduceMotion, readingGuide } = state.a11y;
  document.documentElement.setAttribute('data-font', font);
  document.documentElement.classList.toggle('a11y-high-contrast', Boolean(highContrast));
  document.documentElement.classList.toggle('a11y-easy-read', Boolean(easyRead));
  document.documentElement.classList.toggle('a11y-reduce-motion', Boolean(reduceMotion));
  if (els.eyeCareOverlay) els.eyeCareOverlay.hidden = !eyeCare;
  els.readingGuide.hidden = !readingGuide;

  document.querySelectorAll('.a11y-btn[data-font]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.font === font);
  });
  els.a11yContrastBtn.setAttribute('aria-pressed', String(Boolean(highContrast)));
  els.a11yEasyReadBtn?.setAttribute('aria-pressed', String(Boolean(easyRead)));
  els.a11yEyeCareBtn?.setAttribute('aria-pressed', String(Boolean(eyeCare)));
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
  const x = ((lng + 180) / 360) * 960 + dx;
  const clampedLat = Math.max(-56, Math.min(84, lat));
  const y = ((84 - clampedLat) / 140) * 440 + dy;
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

function renderTaiwanInset(byCity) {
  if (!els.taiwanInsetWrap) return;
  const isDark = document.documentElement.getAttribute('data-mode') === 'dark';
  const seaTop = isDark ? '#140b12' : '#eef4ff';
  const seaBot = isDark ? '#1e101b' : '#f8ecff';
  const countyFill = isDark ? '#6d3a55' : '#f7b2c4';
  const countyHostFill = isDark ? '#ff4d84' : '#d6336c';
  const countyStroke = isDark ? '#ffc2d1' : '#ffffff';
  const borderPink = isDark ? '#ff9ebb' : '#c9184a';
  const textFill = isDark ? '#ffffff' : '#3a1624';

  const taipeiCount = (byCity.get('台北') || []).length;
  const kaohsiungCount = (byCity.get('高雄') || []).length;
  const tpActive = state.selectedCity === '台北';
  const khActive = state.selectedCity === '高雄';

  const counties = state.mapPaths?.twCounties || [];
  const countiesSvg = counties
    .map((c) => {
      const isHost = c.name === '台北市' || c.name === '高雄市';
      const fill = isHost ? countyHostFill : countyFill;
      return `<path d="${c.d}" fill="${fill}" stroke="${countyStroke}" stroke-width="1.2"><title>${escapeHtml(c.name)}</title></path>`;
    })
    .join('');

  els.taiwanInsetWrap.innerHTML = `
    <svg viewBox="0 0 280 280" role="img" aria-label="台灣縣市與台北高雄展覽位置特寫地圖">
      <defs>
        <linearGradient id="twSea" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${seaTop}" />
          <stop offset="100%" stop-color="${seaBot}" />
        </linearGradient>
        <filter id="twShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#9e1946" flood-opacity="0.28" />
        </filter>
      </defs>
      <rect width="280" height="280" rx="14" fill="url(#twSea)" />
      <g filter="url(#twShadow)">${countiesSvg}</g>

      <!-- 高鐵連線 -->
      <path d="M214.5 36.7 Q148 118 105.3 210.8" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="4 3" opacity="0.95" />

      <!-- 台北座標 (25.03, 121.56) -->
      <g class="map-pin ${tpActive ? 'active' : ''}" data-city="台北" tabindex="0" role="button" aria-label="台北 共 ${taipeiCount} 場展覽">
        <circle cx="214.5" cy="36.7" r="16" fill="#c9184a" opacity="0.28" class="map-pulse-ring"></circle>
        <circle cx="214.5" cy="36.7" r="10.5" fill="${tpActive ? '#9e1946' : '#c9184a'}" stroke="#ffffff" stroke-width="2.6"></circle>
        <text x="214.5" y="40.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">${taipeiCount}</text>
        <rect x="148" y="54" width="118" height="24" rx="12" fill="${isDark ? '#2a1925' : '#ffffff'}" stroke="${borderPink}" stroke-width="1.6"/>
        <text x="207" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="${textFill}">台北南港 (${taipeiCount}場)</text>
      </g>

      <!-- 高雄座標 (22.62, 120.30) -->
      <g class="map-pin ${khActive ? 'active' : ''}" data-city="高雄" tabindex="0" role="button" aria-label="高雄 共 ${kaohsiungCount} 場展覽">
        <circle cx="105.3" cy="210.8" r="15" fill="#c9184a" opacity="0.28" class="map-pulse-ring"></circle>
        <circle cx="105.3" cy="210.8" r="10" fill="${khActive ? '#9e1946' : '#c9184a'}" stroke="#ffffff" stroke-width="2.6"></circle>
        <text x="105.3" y="214.5" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">${kaohsiungCount}</text>
        <rect x="14" y="232" width="118" height="24" rx="12" fill="${isDark ? '#2a1925' : '#ffffff'}" stroke="${borderPink}" stroke-width="1.6"/>
        <text x="73" y="248" text-anchor="middle" font-size="11.5" font-weight="800" fill="${textFill}">高雄展覽館 (${kaohsiungCount}場)</text>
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
  const landBase = isDark ? '#4a2b3d' : '#ebd0dc';
  const landHost = isDark ? '#ff6b93' : '#ff7597';
  const landTaiwan = isDark ? '#ff2a6d' : '#c9184a';
  const landStroke = isDark ? '#7f506c' : '#b57b93';
  const landHostStroke = isDark ? '#ffd6e0' : '#c9184a';
  const oceanTop = isDark ? '#120910' : '#f4f7ff';
  const oceanBottom = isDark ? '#1c0f18' : '#fceef5';
  const gridColor = isDark ? '#321c2a' : '#dce2f2';
  const labelColor = isDark ? '#ffffff' : '#3a1624';
  const pillBg = isDark ? 'rgba(20, 10, 16, 0.92)' : 'rgba(255, 255, 255, 0.95)';

  const byCity = new Map();
  for (const expo of state.expos) {
    if (!CITY_COORDS[expo.city]) continue;
    if (!byCity.has(expo.city)) byCity.set(expo.city, []);
    byCity.get(expo.city).push(expo);
  }

  const countries = state.mapPaths?.worldCountries || [];
  const countriesSvg = countries
    .map((c) => {
      const isTw = c.id === '158';
      const isHost = HOST_COUNTRY_IDS.has(c.id);
      const fill = isTw ? landTaiwan : isHost ? landHost : landBase;
      const stroke = isTw ? '#ffffff' : isHost ? landHostStroke : landStroke;
      const sw = state.mapRegion === 'world' ? (isHost ? 0.95 : 0.75) : (isHost ? 0.55 : 0.42);
      return `<path class="map-country" d="${c.d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"><title>${escapeHtml(c.name)}</title></path>`;
    })
    .join('');

  const pinScale = state.mapRegion === 'world' ? 1 : state.mapRegion === 'europe' ? 0.42 : 0.68;

  const pinsHtml = [...byCity.entries()]
    .map(([city, list]) => {
      const cfg = CITY_COORDS[city];
      const offsetMul = state.mapRegion === 'world' ? 1 : 0.45;
      const { x, y } = projectCoord(cfg.lat, cfg.lng, (cfg.dx || 0) * offsetMul, (cfg.dy || 0) * offsetMul);
      const isDomestic = list[0].scope === 'domestic';
      const isActive = state.selectedCity === city;
      const fill = isActive ? '#9e1946' : isDomestic ? '#c9184a' : '#6d28d9';

      const rMain = (isActive ? 10 : 8) * pinScale;
      const rRing = 14 * pinScale;
      const fSize = 9 * pinScale;
      const lSize = 10.5 * pinScale;

      let lx = x;
      let ly = y - 13 * pinScale;
      let anchor = 'middle';
      if (cfg.lpos === 'bottom') {
        ly = y + 19 * pinScale;
      } else if (cfg.lpos === 'left') {
        lx = x - 12 * pinScale;
        ly = y + 3.5 * pinScale;
        anchor = 'end';
      } else if (cfg.lpos === 'right') {
        lx = x + 12 * pinScale;
        ly = y + 3.5 * pinScale;
        anchor = 'start';
      }

      return `
        <g class="map-pin ${isActive ? 'active' : ''}" data-city="${escapeHtml(city)}" tabindex="0" role="button" aria-label="${escapeHtml(city)} 共 ${list.length} 場展覽">
          <circle cx="${x}" cy="${y}" r="${rRing.toFixed(1)}" fill="${fill}" opacity="0.32" class="map-pulse-ring"></circle>
          <circle cx="${x}" cy="${y}" r="${rMain.toFixed(1)}" fill="${fill}" stroke="#ffffff" stroke-width="${(2.6 * pinScale).toFixed(1)}"></circle>
          <text x="${x}" y="${(y + 3.2 * pinScale).toFixed(1)}" text-anchor="middle" font-size="${fSize.toFixed(1)}" font-weight="900" fill="#ffffff">${list.length}</text>
          <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" font-size="${lSize.toFixed(1)}" fill="${labelColor}" stroke="${pillBg}" stroke-width="${(3.4 * pinScale).toFixed(1)}" paint-order="stroke" class="map-pin-label">${escapeHtml(cfg.short || city)}</text>
        </g>
      `;
    })
    .join('');

  const vb = REGION_VIEWBOXES[state.mapRegion] || REGION_VIEWBOXES.world;

  els.worldMapWrap.innerHTML = `
    <svg viewBox="${vb}" role="img" aria-label="全球與台灣展覽分佈地圖">
      <defs>
        <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${oceanTop}" />
          <stop offset="100%" stop-color="${oceanBottom}" />
        </linearGradient>
        <filter id="landShadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#9e1946" flood-opacity="0.2" />
        </filter>
      </defs>
      <rect x="0" y="0" width="960" height="440" fill="url(#oceanGrad)" />
      <g stroke="${gridColor}" stroke-width="0.9" stroke-dasharray="4 5">
        <line x1="0" y1="110" x2="960" y2="110" />
        <line x1="0" y1="220" x2="960" y2="220" />
        <line x1="0" y1="330" x2="960" y2="330" />
        <line x1="240" y1="0" x2="240" y2="440" />
        <line x1="480" y1="0" x2="480" y2="440" />
        <line x1="720" y1="0" x2="720" y2="440" />
      </g>
      <g filter="url(#landShadow)">${countriesSvg}</g>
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
    .map((expo, idx) => {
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
        <article class="expo-card ${expo._status.key === 'ended' ? 'is-ended' : ''} ${isSaved ? 'is-saved' : ''}" style="animation-delay: ${Math.min(idx * 45, 360)}ms;">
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
      const note = state.notes[expo.id] || '';
      return `
        <div class="planner-item">
          <div class="planner-item-top">
            <div>
              <h4>${escapeHtml(expo.title)}</h4>
              <p>🗓️ ${escapeHtml(formatDateRange(expo.startDate, expo.endDate))} ・ ${escapeHtml(status.label)}</p>
              <p>📍 ${escapeHtml(expo.city)}｜${escapeHtml(expo.venue)}</p>
            </div>
            <button type="button" class="btn-soft-pink btn-xs js-remove-saved" data-id="${escapeHtml(expo.id)}">移除</button>
          </div>
          <textarea
            class="planner-note-input js-note-input"
            data-id="${escapeHtml(expo.id)}"
            placeholder="✏️ 寫下個人觀展筆記（例如：體驗智慧輔具、詢問長照補助、帶學生證）…"
          >${escapeHtml(note)}</textarea>
        </div>
      `;
    })
    .join('');

  els.plannerList.querySelectorAll('.js-remove-saved').forEach((btn) => {
    btn.addEventListener('click', () => toggleSaveExpo(btn.dataset.id));
  });

  els.plannerList.querySelectorAll('.js-note-input').forEach((ta) => {
    ta.addEventListener('input', () => {
      state.notes[ta.dataset.id] = ta.value;
      localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(state.notes));
    });
  });
}

function getVenueTransitGuide(expo) {
  const target = `${expo.venue || ''} ${expo.city || ''}`;
  const found = VENUE_GUIDES.find((g) => target.includes(g.match));
  if (found) return found.transit;
  return expo.scope === 'domestic'
    ? '🚆 建議出發前至展覽官網確認最新接駁車與大眾運輸轉乘資訊。'
    : '✈️ 國際展覽建議提前 2–3 個月預訂鄰近地鐵／輕軌站之住宿與機票，並確認展館入場證件規定。';
}

function wrapCanvasText(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const ch of text) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawExpoPoster(canvas, expo) {
  const ctx = canvas.getContext('2d');
  const W = 720;
  const H = 940;
  canvas.width = W;
  canvas.height = H;

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#fff2f7');
  grad.addColorStop(0.55, '#ffe1ec');
  grad.addColorStop(1, '#ffd0e2');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // 可愛背景泡泡
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.arc(100, 120, 90, 0, Math.PI * 2);
  ctx.arc(640, 190, 110, 0, Math.PI * 2);
  ctx.arc(130, 820, 120, 0, Math.PI * 2);
  ctx.fill();

  // 主卡片容器
  ctx.save();
  ctx.shadowColor = 'rgba(251, 111, 146, 0.22)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#ffffff';
  drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 36);
  ctx.fill();
  ctx.restore();

  // 頂部標籤
  const badgeGrad = ctx.createLinearGradient(80, 80, 320, 120);
  badgeGrad.addColorStop(0, '#ff8fab');
  badgeGrad.addColorStop(1, '#fb6f92');
  ctx.fillStyle = badgeGrad;
  drawRoundedRect(ctx, 80, 84, 270, 42, 21);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px "Noto Sans TC", sans-serif';
  ctx.fillText(
    expo.scope === 'domestic' ? '🇹🇼 國內精選醫護展覽' : `🌍 國際展覽・${expo.country}`,
    102,
    112
  );

  // 展覽標題
  ctx.fillStyle = '#421d2c';
  ctx.font = '900 34px "Noto Sans TC", sans-serif';
  const titleLines = wrapCanvasText(ctx, expo.title, W - 168).slice(0, 2);
  let curY = 182;
  for (const ln of titleLines) {
    ctx.fillText(ln, 80, curY);
    curY += 46;
  }

  ctx.fillStyle = '#7e5a68';
  ctx.font = '600 18px "Quicksand", "Noto Sans TC", sans-serif';
  const enLines = wrapCanvasText(ctx, expo.enTitle, W - 168).slice(0, 2);
  for (const ln of enLines) {
    ctx.fillText(ln, 80, curY);
    curY += 26;
  }

  // 粉紅資訊框
  const boxTop = Math.max(curY + 14, 290);
  ctx.fillStyle = '#fff6f9';
  ctx.strokeStyle = '#ffd6e0';
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, 80, boxTop, W - 160, 240, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#4a2c38';
  ctx.font = '700 20px "Noto Sans TC", sans-serif';
  ctx.fillText(`🗓️ 展期：${formatDateRange(expo.startDate, expo.endDate)}`, 106, boxTop + 48);
  ctx.fillText(`📍 地點：${expo.city}｜${expo.venue}`.slice(0, 28), 106, boxTop + 92);
  ctx.fillText(`🎀 主辦：${expo.organizer}`.slice(0, 28), 106, boxTop + 136);
  ctx.fillStyle = '#e05378';
  ctx.fillText(`🏷️ 領域：${(expo.categories || []).join(' ・ ')}`, 106, boxTop + 184);

  // QR Code 區塊
  const qrTop = boxTop + 268;
  ctx.fillStyle = '#ffe5ec';
  drawRoundedRect(ctx, 80, qrTop, W - 160, 210, 24);
  ctx.fill();

  if (typeof window.qrcode === 'function') {
    const qr = window.qrcode(0, 'M');
    qr.addData(expo.url || window.location.href);
    qr.make();
    const count = qr.getModuleCount();
    const qrSize = 156;
    const cell = qrSize / count;
    const qx = 108;
    const qy = qrTop + 27;

    ctx.fillStyle = '#ffffff';
    drawRoundedRect(ctx, qx - 10, qy - 10, qrSize + 20, qrSize + 20, 14);
    ctx.fill();

    ctx.fillStyle = '#421d2c';
    for (let r = 0; r < count; r += 1) {
      for (let c = 0; c < count; c += 1) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(qx + c * cell, qy + r * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
  }

  ctx.fillStyle = '#421d2c';
  ctx.font = '800 22px "Noto Sans TC", sans-serif';
  ctx.fillText('📱 掃描 QR Code', 300, qrTop + 74);
  ctx.fillStyle = '#7e5a68';
  ctx.font = '600 18px "Noto Sans TC", sans-serif';
  ctx.fillText('立即前往展覽官方網站', 300, qrTop + 110);
  ctx.fillText('或收藏進你的觀展口袋清單 💖', 300, qrTop + 144);

  // 底部簽名
  ctx.fillStyle = '#e05378';
  ctx.font = '700 16px "Noto Sans TC", sans-serif';
  ctx.fillText('🎀 醫護展覽公告板｜輔具・長照・遠距醫療・智慧醫療', 142, H - 74);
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

    <div class="transit-guide-box">
      <strong>🚆 展館交通與參展指南</strong>
      <span>${escapeHtml(getVenueTransitGuide(expo))}</span>
    </div>

    <div class="expo-actions" style="margin-top: 16px;">
      <a class="btn-primary-pink" href="${escapeHtml(expo.url)}" target="_blank" rel="noopener noreferrer">前往官方網站 ↗</a>
      <button type="button" class="btn-soft-pink" id="detail-poster-btn">🖼️ 生成分享海報</button>
      <button type="button" class="btn-soft-pink" id="detail-tts-btn">🔊 語音朗讀</button>
      <button type="button" class="btn-soft-pink" id="detail-save-btn">
        ${state.savedIds.has(expo.id) ? '♥ 已收藏' : '♡ 加入清單'}
      </button>
      <button type="button" class="btn-soft-pink" id="detail-ics-btn">📅 行事曆</button>
    </div>

    <div class="poster-preview-box" id="poster-preview-box" hidden>
      <canvas id="expo-poster-canvas"></canvas>
      <button type="button" class="btn-primary-pink" id="download-poster-btn">⬇️ 下載可愛粉紅海報 (.png)</button>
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

  document.getElementById('detail-poster-btn')?.addEventListener('click', () => {
    const box = document.getElementById('poster-preview-box');
    const canvas = document.getElementById('expo-poster-canvas');
    if (box && canvas) {
      box.hidden = false;
      drawExpoPoster(canvas, expo);
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
  document.getElementById('download-poster-btn')?.addEventListener('click', () => {
    const canvas = document.getElementById('expo-poster-canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `${expo.id}-poster.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast(`🖼️ 已下載「${expo.title}」粉紅海報！`);
  });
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

function syncKeywordCloudUi() {
  if (!els.keywordCloud) return;
  const kw = state.search.trim().toLowerCase();
  els.keywordCloud.querySelectorAll('.kw-pill').forEach((btn) => {
    btn.classList.toggle('active', kw !== '' && btn.dataset.kw.toLowerCase() === kw);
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
  syncKeywordCloudUi();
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

async function loadCloudSyncTimeline() {
  if (!els.commitTimeline) return;
  try {
    const res = await fetch('https://api.github.com/repos/Jiayi07022/healthcare-expo-board/commits?per_page=8');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const commits = await res.json();
    if (!Array.isArray(commits) || commits.length === 0) {
      els.commitTimeline.innerHTML = '<p style="margin:0;font-size:0.84rem;color:var(--text-muted);">尚無雲端紀錄。</p>';
      return;
    }
    els.commitTimeline.innerHTML = commits
      .map((c) => {
        const msg = c.commit?.message?.split('\n')[0] || '';
        const author = c.commit?.author?.name || '';
        const date = formatDateTime(c.commit?.author?.date);
        const isBot = author.includes('actions') || msg.includes('auto-update');
        return `
          <div class="commit-item ${isBot ? 'is-bot' : ''}">
            <div>
              <div><strong>${isBot ? '🤖 自動排程同步' : '🎀 網頁功能更新'}</strong>・${escapeHtml(msg)}</div>
              <div style="color:var(--text-muted);font-size:0.75rem;">🕒 ${escapeHtml(date)}</div>
            </div>
            <a href="${escapeHtml(c.html_url)}" target="_blank" rel="noopener noreferrer">檢視 ↗</a>
          </div>
        `;
      })
      .join('');
  } catch {
    els.commitTimeline.innerHTML =
      '<p style="margin:0;font-size:0.82rem;color:var(--text-muted);">無法即時連線 GitHub API，請點右上角「查看 Actions ↗」檢視完整每日排程紀錄。</p>';
  }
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
  loadCloudSyncTimeline();
}

function syncUrlFromState() {
  const params = new URLSearchParams();
  if (state.selectedTopics.size > 0) params.set('topics', [...state.selectedTopics].join(','));
  if (state.selectedCity !== 'all') params.set('city', state.selectedCity);
  if (state.scope !== 'all') params.set('scope', state.scope);
  if (state.status !== 'all') params.set('status', state.status);
  if (state.year !== 'all') params.set('year', state.year);
  if (state.month !== 'all') params.set('month', state.month);
  if (state.sort !== 'upcoming-first') params.set('sort', state.sort);
  if (state.search.trim()) params.set('q', state.search.trim());

  const query = params.toString();
  const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  window.history.replaceState(null, '', nextUrl);
}

function restoreStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const topics = params.get('topics');
  if (topics) {
    topics
      .split(',')
      .map((t) => t.trim())
      .filter((t) => TOPIC_META[t])
      .forEach((t) => state.selectedTopics.add(t));
  }
  const city = params.get('city');
  if (city && CITY_COORDS[city]) state.selectedCity = city;

  const scope = params.get('scope');
  if (['all', 'domestic', 'international'].includes(scope)) state.scope = scope;

  const status = params.get('status');
  if (['all', 'active', 'upcoming', 'ongoing', 'ended'].includes(status)) state.status = status;

  const year = params.get('year');
  if (year && [...els.yearSelect.options].some((o) => o.value === year)) state.year = year;

  const month = params.get('month');
  if (month && [...els.monthSelect.options].some((o) => o.value === month)) state.month = month;

  const sort = params.get('sort');
  if (['upcoming-first', 'date-asc', 'date-desc', 'domestic-first'].includes(sort)) state.sort = sort;

  const q = params.get('q');
  if (q) state.search = q;

  els.searchInput.value = state.search;
  els.scopeSelect.value = state.scope;
  els.statusSelect.value = state.status;
  els.yearSelect.value = state.year;
  els.monthSelect.value = state.month;
  els.sortSelect.value = state.sort;
  syncTopicChipsUi();
  syncKeywordCloudUi();
}

function renderAll() {
  syncUrlFromState();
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
  els.a11yEasyReadBtn?.addEventListener('click', () => {
    state.a11y.easyRead = !state.a11y.easyRead;
    applyA11y();
    showToast(state.a11y.easyRead ? '📖 已開啟易讀寬鬆排版' : '已恢復標準排版');
  });
  els.a11yEyeCareBtn?.addEventListener('click', () => {
    state.a11y.eyeCare = !state.a11y.eyeCare;
    applyA11y();
    showToast(state.a11y.eyeCare ? '🔆 已開啟柔光抗藍光護眼濾鏡' : '已關閉護眼濾鏡');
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

  document.querySelectorAll('.js-map-zoom').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mapRegion = btn.dataset.region;
      document.querySelectorAll('.js-map-zoom').forEach((b) => b.classList.toggle('active', b === btn));
      renderWorldMap();
    });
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
    syncKeywordCloudUi();
    renderAll();
  });

  els.keywordCloud?.addEventListener('click', (e) => {
    const btn = e.target.closest('.kw-pill');
    if (!btn) return;
    const kw = btn.dataset.kw;
    state.search = state.search.trim().toLowerCase() === kw.toLowerCase() ? '' : kw;
    els.searchInput.value = state.search;
    syncKeywordCloudUi();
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
    syncUrlFromState();
    renderExpos();
  });

  els.shareFilterBtn?.addEventListener('click', async () => {
    syncUrlFromState();
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('🔗 已複製目前篩選結果網址，可直接分享給朋友！');
    } catch {
      showToast('🔗 網址列已更新為目前篩選結果，可直接複製分享！');
    }
  });

  els.resetBtn.addEventListener('click', resetFilters);

  // 語音搜尋
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  els.voiceSearchBtn?.addEventListener('click', () => {
    if (!SpeechRec) {
      return showToast('此瀏覽器尚未支援麥克風語音搜尋，建議使用 Chrome 或 Edge');
    }
    const rec = new SpeechRec();
    rec.lang = 'zh-TW';
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    els.voiceSearchBtn.classList.add('is-listening');
    showToast('🎙️ 請說出展覽關鍵字（例如：輔具、長照、台北）…');

    rec.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim() || '';
      if (transcript) {
        state.search = transcript.replace(/[。，！？]$/g, '');
        els.searchInput.value = state.search;
        syncKeywordCloudUi();
        renderAll();
        showToast(`🔎 已語音搜尋：「${state.search}」`);
      }
    };
    rec.onerror = () => {
      showToast('未能辨識語音或麥克風權限未開啟');
    };
    rec.onend = () => {
      els.voiceSearchBtn.classList.remove('is-listening');
    };
    rec.start();
  });

  // 回到頂部按鈕
  window.addEventListener('scroll', () => {
    if (els.backToTopBtn) {
      els.backToTopBtn.hidden = window.scrollY < 320;
    }
  }, { passive: true });

  els.backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: state.a11y.reduceMotion ? 'auto' : 'smooth' });
  });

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
    const header = ['展覽名稱', '英文名稱', '地區', '國家', '城市', '展館', '開始日期', '結束日期', '領域分類', '個人觀展筆記', '官網'];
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
        state.notes[e.id] || '',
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
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = document.activeElement?.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault();
        els.searchInput.focus();
        els.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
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

function dismissIntroSplash(immediate = false) {
  if (!els.introSplash || els.introSplash.hidden) return;
  if (immediate) {
    els.introSplash.hidden = true;
    return;
  }
  els.introSplash.classList.add('is-leaving');
  setTimeout(() => {
    if (els.introSplash) els.introSplash.hidden = true;
  }, 460);
}

function setupIntroSplash() {
  if (!els.introSplash) return;
  const prefersReduced =
    state.a11y.reduceMotion ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    dismissIntroSplash(true);
    return;
  }
  els.introSkipBtn?.addEventListener('click', () => dismissIntroSplash(false));
  els.introSplash.addEventListener('click', (e) => {
    if (e.target === els.introSplash) dismissIntroSplash(false);
  });
  setTimeout(() => dismissIntroSplash(false), 1250);
}

const DGN_LINES = [
  '喵！我是松喵喵（DA-GO-NYANG），祝你逛展開心 🌸',
  '仔細看我的右眼裡有藏一顆小星星喔 ⭐',
  '覺得不錯的展覽記得點「♡ 收藏」放進口袋清單 💖',
  '點一下世界與台灣地圖，可以快速看各城市展場 🗺️'
];

let dgnLineIndex = 0;

function setupDaGoNyangHead() {
  if (!els.heroDgnBtn) return;
  els.heroDgnBtn.addEventListener('click', () => {
    els.heroDgnBtn.classList.remove('is-hopping');
    void els.heroDgnBtn.offsetWidth;
    els.heroDgnBtn.classList.add('is-hopping');
    showToast(DGN_LINES[dgnLineIndex % DGN_LINES.length]);
    dgnLineIndex += 1;
  });
}

async function init() {
  applyTheme(localStorage.getItem(STORAGE_THEME_KEY) || 'strawberry');
  applyMode(localStorage.getItem(STORAGE_MODE_KEY) || 'light');
  applyA11y();
  setupIntroSplash();
  setupDaGoNyangHead();
  bindEvents();
  try {
    const [res, mapRes] = await Promise.all([
      fetch(`./data/expos.json?t=${Date.now()}`),
      fetch(`./data/map-paths.json?v=20261209-4`)
    ]);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    state.mapPaths = mapRes.ok ? await mapRes.json() : null;

    state.expos = payload.expos || [];
    state.autoAnnouncements = payload.autoAnnouncements || [];
    state.syncSummary = payload.syncSummary || null;
    state.lastAutoUpdated = payload.lastAutoUpdated || null;

    els.lastUpdatedText.textContent = `最近自動同步：${formatDateTime(state.lastAutoUpdated)}`;
    populateYearOptions();
    restoreStateFromUrl();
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
