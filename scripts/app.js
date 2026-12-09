const TOPIC_META = {
  輔具: { icon: '🦽', className: 'topic-assistive', color: '#fb6f92' },
  長照: { icon: '🏡', className: 'topic-ltc', color: '#ff9f68' },
  遠距醫療: { icon: '📡', className: 'topic-telemed', color: '#64a6ff' },
  智慧醫療: { icon: '🤖', className: 'topic-smart', color: '#b17dff' }
};

const CITY_COORDS = {
  台北: { lat: 25.03, lng: 121.56, label: '台北・台灣' },
  高雄: { lat: 22.62, lng: 120.30, label: '高雄・台灣' },
  東京: { lat: 35.68, lng: 139.76, label: '東京・日本' },
  上海: { lat: 31.23, lng: 121.47, label: '上海・中國' },
  曼谷: { lat: 13.75, lng: 100.50, label: '曼谷・泰國' },
  杜拜: { lat: 25.20, lng: 55.27, label: '杜拜・阿聯' },
  杜塞道夫: { lat: 51.22, lng: 6.77, label: '杜塞道夫・德國' },
  倫敦: { lat: 51.50, lng: -0.12, label: '倫敦・英國' },
  伯明罕: { lat: 52.48, lng: -1.89, label: '伯明罕・英國' },
  加州長灘: { lat: 33.77, lng: -118.19, label: '長灘・美國' },
  加州安那翰: { lat: 33.83, lng: -117.91, label: '安那翰・美國' },
  芝加哥: { lat: 41.87, lng: -87.62, label: '芝加哥・美國' },
  奧蘭多: { lat: 28.53, lng: -81.37, label: '奧蘭多・美國' }
};

const STORAGE_SAVED_KEY = 'pink-expo-saved-ids';
const STORAGE_THEME_KEY = 'pink-expo-theme';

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
  savedIds: new Set(JSON.parse(localStorage.getItem(STORAGE_SAVED_KEY) || '[]')),
  spotlightExpo: null
};

const els = {
  lastUpdatedText: document.getElementById('last-updated-text'),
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
  tabHideBtn: document.getElementById('tab-hide-btn'),
  insightMapView: document.getElementById('insight-map-view'),
  insightChartView: document.getElementById('insight-chart-view'),
  worldMapWrap: document.getElementById('world-map-wrap'),
  mapStage: document.getElementById('map-stage'),
  mapTooltip: document.getElementById('map-tooltip'),
  mapClearBtn: document.getElementById('map-clear-btn'),
  hotspotList: document.getElementById('hotspot-list'),
  monthBarChart: document.getElementById('month-bar-chart'),
  topicDonutChart: document.getElementById('topic-donut-chart'),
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
  clearPlannerBtn: document.getElementById('clear-planner-btn'),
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
  showToast._timer = setTimeout(() => els.toast.classList.remove('show'), 2400);
}

function applyTheme(theme) {
  const valid = ['strawberry', 'peach', 'taro'].includes(theme) ? theme : 'strawberry';
  document.documentElement.setAttribute('data-theme', valid);
  localStorage.setItem(STORAGE_THEME_KEY, valid);
  document.querySelectorAll('.theme-dot').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.theme === valid);
  });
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

function projectCoord(lat, lng) {
  const x = ((lng + 180) / 360) * 800;
  const y = ((90 - lat) / 180) * 390;
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

function renderWorldMap() {
  const byCity = new Map();
  for (const expo of state.expos) {
    if (!CITY_COORDS[expo.city]) continue;
    if (!byCity.has(expo.city)) byCity.set(expo.city, []);
    byCity.get(expo.city).push(expo);
  }

  const continentPaths = `
    <path d="M55 72 L185 52 L245 86 L232 135 L195 162 L162 182 L145 168 L112 152 L72 122 Z" fill="#ffd6e0" stroke="#ffb3c6" stroke-width="1.5"/>
    <path d="M180 198 L228 212 L252 248 L228 318 L200 342 L188 286 L172 242 Z" fill="#ffd6e0" stroke="#ffb3c6" stroke-width="1.5"/>
    <path d="M352 62 L442 52 L465 82 L448 118 L398 128 L358 112 L346 88 Z" fill="#ffd6e0" stroke="#ffb3c6" stroke-width="1.5"/>
    <path d="M362 142 L438 138 L472 178 L465 235 L432 288 L392 272 L372 212 L352 175 Z" fill="#ffd6e0" stroke="#ffb3c6" stroke-width="1.5"/>
    <path d="M452 68 L628 56 L705 88 L685 152 L635 182 L582 192 L528 175 L485 152 L455 112 Z" fill="#ffd6e0" stroke="#ffb3c6" stroke-width="1.5"/>
    <path d="M622 248 L698 242 L718 282 L688 308 L632 296 Z" fill="#ffd6e0" stroke="#ffb3c6" stroke-width="1.5"/>
    <path d="M664 134 L672 130 L674 146 L666 150 Z" fill="#fb6f92"/>
  `;

  const pinsHtml = [...byCity.entries()]
    .map(([city, list]) => {
      const coord = CITY_COORDS[city];
      const { x, y } = projectCoord(coord.lat, coord.lng);
      const isDomestic = list[0].scope === 'domestic';
      const isActive = state.selectedCity === city;
      const fill = isActive ? '#e05378' : isDomestic ? '#fb6f92' : '#9b6dff';

      return `
        <g class="map-pin ${isActive ? 'active' : ''}" data-city="${escapeHtml(city)}" tabindex="0" role="button" aria-label="${escapeHtml(city)} 共 ${list.length} 場展覽">
          <circle cx="${x}" cy="${y}" r="11" fill="${fill}" opacity="0.28" class="map-pulse-ring"></circle>
          <circle cx="${x}" cy="${y}" r="${isActive ? 9 : 7}" fill="${fill}" stroke="#ffffff" stroke-width="2.5"></circle>
          <text x="${x}" y="${y + 3}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">${list.length}</text>
        </g>
      `;
    })
    .join('');

  els.worldMapWrap.innerHTML = `
    <svg viewBox="0 0 800 390" role="img" aria-label="全球與台灣展覽分佈地圖">
      <defs>
        <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fff8fa" />
          <stop offset="100%" stop-color="#fff0f5" />
        </linearGradient>
      </defs>
      <rect width="800" height="390" rx="16" fill="url(#oceanGrad)" />
      <g stroke="#ffe0ea" stroke-width="1" stroke-dasharray="4 4">
        <line x1="0" y1="195" x2="800" y2="195" />
        <line x1="400" y1="0" x2="400" y2="390" />
      </g>
      ${continentPaths}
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

    pin.addEventListener('mouseenter', showTip);
    pin.addEventListener('focus', showTip);
    pin.addEventListener('mouseleave', () => {
      els.mapTooltip.hidden = true;
    });
    pin.addEventListener('click', () => {
      state.selectedCity = state.selectedCity === city ? 'all' : city;
      renderMapAndHotspots();
      renderAll();
      if (state.selectedCity !== 'all') {
        showToast(`📍 已篩選「${city}」的展覽公告`);
      }
    });
  });

  // 右側熱點快選清單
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
  // 1. 月份分佈長條圖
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

  // 2. 四大領域甜甜圈圖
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
      <text x="76" y="73" text-anchor="middle" font-size="18" font-weight="900" fill="#4a2535">${state.expos.length}</text>
      <text x="76" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#7e5a68">場展覽</text>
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
      const heartBtn = `<button type="button" class="heart-save-btn ${isSaved ? 'saved' : ''} js-save-btn" data-id="${escapeHtml(expo.id)}">${isSaved ? '♥ 已收藏' : '♡ 收藏行程'}</button>`;
      const dateRange = formatDateRange(expo.startDate, expo.endDate);
      const safeId = escapeHtml(expo.id);

      if (state.viewMode === 'timeline') {
        return `
          <article class="expo-card ${expo._status.key === 'ended' ? 'is-ended' : ''} ${isSaved ? 'is-saved' : ''}">
            <div class="timeline-date-col">
              <div class="timeline-date-main">${escapeHtml(dateRange)}</div>
              <div class="timeline-date-sub">${escapeHtml(expo.city)}・${escapeHtml(expo._status.label)}</div>
            </div>
            <div>
              <div class="badge-group" style="margin-bottom: 8px;">
                ${scopeBadge}
                ${heartBtn}
                ${renderTopicTags(expo.categories)}
              </div>
              <h3 class="expo-title js-detail-trigger" data-id="${safeId}">${escapeHtml(expo.title)}</h3>
              <p class="expo-en-title">${escapeHtml(expo.enTitle)} ｜ 📍 ${escapeHtml(expo.venue)}</p>
              <p class="expo-desc" style="margin-top: 8px;">${escapeHtml(expo.summary)}</p>
            </div>
            <div class="expo-actions" style="border-top: none; padding-top: 0; flex-direction: column;">
              <button type="button" class="btn-primary-pink js-detail-trigger" data-id="${safeId}">✨ 展覽詳情</button>
              <a class="btn-soft-pink" href="${escapeHtml(expo.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">官網 ↗</a>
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
            ${heartBtn}
          </div>

          <div>
            <h3 class="expo-title js-detail-trigger" data-id="${safeId}">${escapeHtml(expo.title)}</h3>
            <p class="expo-en-title">${escapeHtml(expo.enTitle)}</p>
          </div>

          <div class="topic-tags">${renderTopicTags(expo.categories)}</div>

          <div class="expo-info-list">
            <div class="info-row"><span class="info-icon">🗓️</span><span><strong>展期：</strong>${escapeHtml(dateRange)}</span></div>
            <div class="info-row"><span class="info-icon">📍</span><span><strong>地點：</strong>${escapeHtml(expo.city)}｜${escapeHtml(expo.venue)}</span></div>
            <div class="info-row"><span class="info-icon">🎀</span><span><strong>主辦：</strong>${escapeHtml(expo.organizer)}</span></div>
          </div>

          <p class="expo-desc">${escapeHtml(expo.summary)}</p>

          <div class="expo-actions">
            <a class="btn-primary-pink" href="${escapeHtml(expo.url)}" target="_blank" rel="noopener noreferrer">前往官網 ↗</a>
            <button type="button" class="btn-soft-pink js-detail-trigger" data-id="${safeId}">✨ 詳情</button>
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
        <p style="margin: 4px 0 0; font-size: 0.82rem;">點擊展覽卡片右上角的「♡ 收藏行程」就能加入規劃。</p>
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
      <div><strong>🗓️ 展覽日期：</strong>${escapeHtml(formatDateRange(expo.startDate, expo.endDate))}</div>
      <div><strong>📍 展覽地點：</strong>${escapeHtml(expo.city)}｜${escapeHtml(expo.venue)}</div>
      <div><strong>🎀 主辦單位：</strong>${escapeHtml(expo.organizer)}</div>
      <div><strong>🔗 官方同步狀態：</strong>${expo.officialStatus === 'reachable' ? '✓ 官網連線驗證正常' : '已收錄展覽公告'}</div>
    </div>

    <div class="detail-section">
      <strong>📝 展覽重點介紹</strong>
      <p style="margin: 6px 0 0; color: var(--text-muted);">${escapeHtml(expo.summary)}</p>
    </div>

    <div class="expo-actions" style="margin-top: 16px;">
      <a class="btn-primary-pink" href="${escapeHtml(expo.url)}" target="_blank" rel="noopener noreferrer">前往官方網站 ↗</a>
      <button type="button" class="btn-soft-pink" id="detail-save-btn">
        ${state.savedIds.has(expo.id) ? '♥ 已收藏行程' : '♡ 加入觀展清單'}
      </button>
      <button type="button" class="btn-soft-pink" id="detail-ics-btn">📅 加入行事曆</button>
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
  document.querySelectorAll('.js-detail-trigger').forEach((el) => {
    el.addEventListener('click', () => openExpoDetail(el.dataset.id));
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
  els.tabHideBtn.classList.toggle('active', tab === 'none');
  els.insightMapView.hidden = tab !== 'map';
  els.insightChartView.hidden = tab !== 'charts';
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

  els.tabMapBtn.addEventListener('click', () => switchInsightTab('map'));
  els.tabChartBtn.addEventListener('click', () => switchInsightTab('charts'));
  els.tabHideBtn.addEventListener('click', () => switchInsightTab('none'));

  els.mapClearBtn.addEventListener('click', () => {
    state.selectedCity = 'all';
    renderMapAndHotspots();
    renderAll();
  });

  els.spotlightDetailBtn.addEventListener('click', () => {
    if (state.spotlightExpo) openExpoDetail(state.spotlightExpo.id);
  });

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

  // 觀展口袋清單抽屜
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

  els.clearPlannerBtn.addEventListener('click', () => {
    state.savedIds.clear();
    localStorage.setItem(STORAGE_SAVED_KEY, '[]');
    renderPlanner();
    renderExpos();
    showToast('已清空口袋清單');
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
    if (e.key === 'Escape') {
      els.autoModal.hidden = true;
      els.detailModal.hidden = true;
      els.plannerBackdrop.hidden = true;
    }
  });
}

async function init() {
  applyTheme(localStorage.getItem(STORAGE_THEME_KEY) || 'strawberry');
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
    renderPlanner();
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
