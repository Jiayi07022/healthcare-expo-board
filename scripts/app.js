const TOPIC_META = {
  輔具: { icon: '🦽', className: 'topic-assistive' },
  長照: { icon: '🏡', className: 'topic-ltc' },
  遠距醫療: { icon: '📡', className: 'topic-telemed' },
  智慧醫療: { icon: '🤖', className: 'topic-smart' }
};

const state = {
  expos: [],
  autoAnnouncements: [],
  syncSummary: null,
  lastAutoUpdated: null,
  selectedTopics: new Set(),
  scope: 'all',
  status: 'all',
  year: 'all',
  month: 'all',
  search: '',
  sort: 'upcoming-first',
  viewMode: 'grid'
};

const els = {
  lastUpdatedText: document.getElementById('last-updated-text'),
  statTotal: document.getElementById('stat-total'),
  statUpcoming: document.getElementById('stat-upcoming'),
  statDomestic: document.getElementById('stat-domestic'),
  statInternational: document.getElementById('stat-international'),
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
    return {
      key: 'ongoing',
      label: '🎪 展期進行中',
      badgeClass: 'status-ongoing',
      daysLeft: 0
    };
  }
  if (todayIso < expo.startDate) {
    const todayMs = new Date(`${todayIso}T00:00:00`).getTime();
    const startMs = new Date(`${expo.startDate}T00:00:00`).getTime();
    const diffDays = Math.ceil((startMs - todayMs) / (1000 * 60 * 60 * 24));
    const label =
      diffDays === 1 ? '✨ 明天登場' : `✨ 還有 ${diffDays} 天`;
    return {
      key: 'upcoming',
      label,
      badgeClass: 'status-upcoming',
      daysLeft: diffDays
    };
  }
  return {
    key: 'ended',
    label: '📅 已結束（歷屆參考）',
    badgeClass: 'status-ended',
    daysLeft: -1
  };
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
  showToast._timer = setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2400);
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
  els.statInternational.textContent = withStatus.filter(
    (e) => e.scope === 'international'
  ).length;
}

function getFilteredExpos() {
  const keyword = state.search.trim().toLowerCase();

  const filtered = state.expos
    .map((expo) => ({ ...expo, _status: computeExpoStatus(expo) }))
    .filter((expo) => {
      if (state.selectedTopics.size > 0) {
        const hasTopic = expo.categories.some((cat) => state.selectedTopics.has(cat));
        if (!hasTopic) return false;
      }

      if (state.scope !== 'all' && expo.scope !== state.scope) {
        return false;
      }

      if (state.status === 'active') {
        if (expo._status.key !== 'upcoming' && expo._status.key !== 'ongoing') {
          return false;
        }
      } else if (state.status !== 'all' && expo._status.key !== state.status) {
        return false;
      }

      if (state.year !== 'all' && !expo.startDate.startsWith(state.year)) {
        return false;
      }

      if (state.month !== 'all') {
        const startMonth = Number(expo.startDate.slice(5, 7));
        const endMonth = Number(expo.endDate.slice(5, 7));
        const targetMonth = Number(state.month);
        if (targetMonth < startMonth || targetMonth > endMonth) {
          return false;
        }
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
    if (state.sort === 'date-asc') {
      return a.startDate.localeCompare(b.startDate);
    }
    if (state.sort === 'date-desc') {
      return b.startDate.localeCompare(a.startDate);
    }
    if (state.sort === 'domestic-first') {
      if (a.scope !== b.scope) return a.scope === 'domestic' ? -1 : 1;
      return a.startDate.localeCompare(b.startDate);
    }
    // default: upcoming-first
    const rank = { ongoing: 0, upcoming: 1, ended: 2 };
    if (rank[a._status.key] !== rank[b._status.key]) {
      return rank[a._status.key] - rank[b._status.key];
    }
    if (a._status.key === 'ended') {
      return b.startDate.localeCompare(a.startDate);
    }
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
  els.resultCounter.textContent = `共篩選出 ${list.length} / ${state.expos.length} 場展覽`;

  els.expoContainer.classList.toggle('timeline-mode', state.viewMode === 'timeline');

  if (list.length === 0) {
    els.expoContainer.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 2rem; margin: 0 0 8px;">🌸</p>
        <p style="font-weight: 800; font-size: 1.05rem; margin: 0 0 6px;">找不到符合篩選條件的展覽公告</p>
        <p style="margin: 0 0 14px;">試著調整關鍵字、年份或重設篩選條件看看吧！</p>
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

      const verifiedHtml =
        expo.officialStatus === 'reachable'
          ? '<span class="verified-badge" title="最近一次自動同步時官網連線正常">✓ 官網已驗證</span>'
          : '';

      const dateRange = formatDateRange(expo.startDate, expo.endDate);
      const safeId = escapeHtml(expo.id);

      if (state.viewMode === 'timeline') {
        return `
          <article class="expo-card ${expo._status.key === 'ended' ? 'is-ended' : ''}">
            <div class="timeline-date-col">
              <div class="timeline-date-main">${escapeHtml(dateRange)}</div>
              <div class="timeline-date-sub">${escapeHtml(expo.city)}・${escapeHtml(expo._status.label)}</div>
            </div>
            <div>
              <div class="badge-group" style="margin-bottom: 8px;">
                ${scopeBadge}
                ${verifiedHtml}
                ${renderTopicTags(expo.categories)}
              </div>
              <h3 class="expo-title">${escapeHtml(expo.title)}</h3>
              <p class="expo-en-title">${escapeHtml(expo.enTitle)} ｜ 📍 ${escapeHtml(expo.venue)}</p>
              <p class="expo-desc" style="margin-top: 8px;">${escapeHtml(expo.summary)}</p>
            </div>
            <div class="expo-actions" style="border-top: none; padding-top: 0; flex-direction: column;">
              <a class="btn-primary-pink" href="${escapeHtml(expo.url)}" target="_blank" rel="noopener noreferrer">
                前往官網 ↗
              </a>
              <button type="button" class="btn-soft-pink js-ics-btn" data-id="${safeId}">
                📅 加入行事曆
              </button>
            </div>
          </article>
        `;
      }

      return `
        <article class="expo-card ${expo._status.key === 'ended' ? 'is-ended' : ''}">
          <div class="expo-card-top">
            <div class="badge-group">
              ${scopeBadge}
              <span class="status-badge ${expo._status.badgeClass}">${escapeHtml(expo._status.label)}</span>
            </div>
            ${verifiedHtml}
          </div>

          <div>
            <h3 class="expo-title">${escapeHtml(expo.title)}</h3>
            <p class="expo-en-title">${escapeHtml(expo.enTitle)}</p>
          </div>

          <div class="topic-tags">
            ${renderTopicTags(expo.categories)}
          </div>

          <div class="expo-info-list">
            <div class="info-row">
              <span class="info-icon">🗓️</span>
              <span><strong>展期：</strong>${escapeHtml(dateRange)}</span>
            </div>
            <div class="info-row">
              <span class="info-icon">📍</span>
              <span><strong>地點：</strong>${escapeHtml(expo.city)}｜${escapeHtml(expo.venue)}</span>
            </div>
            <div class="info-row">
              <span class="info-icon">🎀</span>
              <span><strong>主辦：</strong>${escapeHtml(expo.organizer)}</span>
            </div>
          </div>

          <p class="expo-desc">${escapeHtml(expo.summary)}</p>

          <div class="expo-actions">
            <a class="btn-primary-pink" href="${escapeHtml(expo.url)}" target="_blank" rel="noopener noreferrer">
              前往展覽官網 ↗
            </a>
            <button type="button" class="btn-soft-pink js-ics-btn" data-id="${safeId}" title="下載 .ics 行事曆檔">
              📅 行事曆
            </button>
            <button type="button" class="btn-soft-pink js-copy-btn" data-id="${safeId}" title="複製展覽資訊">
              📋 複製
            </button>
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

  if (filtered.length === 0) {
    els.autoFeedList.innerHTML =
      '<p style="color: var(--text-muted); margin: 0;">目前篩選條件下尚無符合的自動快訊。</p>';
    return;
  }

  els.autoFeedList.innerHTML = filtered
    .map(
      (item) => `
      <article class="feed-item">
        <div class="feed-item-meta">
          <span>${item.scope === 'domestic' ? '🇹🇼 國內' : '🌍 國外'}・${escapeHtml(item.source)}</span>
          <span>${escapeHtml(item.publishedAt.slice(0, 10))}</span>
        </div>
        <h3 class="feed-item-title">
          <a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(item.title)} ↗
          </a>
        </h3>
        <div class="topic-tags">
          ${renderTopicTags(item.categories)}
        </div>
      </article>
    `
    )
    .join('');
}

function downloadIcs(expo) {
  const start = expo.startDate.replace(/-/g, '');
  const endDateObj = new Date(`${expo.endDate}T00:00:00`);
  endDateObj.setDate(endDateObj.getDate() + 1);
  const end = [
    endDateObj.getFullYear(),
    String(endDateObj.getMonth() + 1).padStart(2, '0'),
    String(endDateObj.getDate()).padStart(2, '0')
  ].join('');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Healthcare Expo Board//ZH-TW',
    'BEGIN:VEVENT',
    `UID:${expo.id}@healthcare-expo-board`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${expo.title} (${expo.enTitle})`,
    `LOCATION:${expo.city} - ${expo.venue}`,
    `DESCRIPTION:${expo.summary} 官網：${expo.url}`,
    `URL:${expo.url}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${expo.id}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast(`📅 已下載「${expo.title}」行事曆檔案！`);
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
  document.querySelectorAll('.js-ics-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expo = state.expos.find((e) => e.id === btn.dataset.id);
      if (expo) downloadIcs(expo);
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
  const buttons = els.topicChips.querySelectorAll('.filter-chip');
  buttons.forEach((btn) => {
    const topic = btn.dataset.topic;
    if (topic === 'all') {
      btn.classList.toggle('active', state.selectedTopics.size === 0);
    } else {
      btn.classList.toggle('active', state.selectedTopics.has(topic));
    }
  });
}

function resetFilters() {
  state.selectedTopics.clear();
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
  renderAll();
  showToast('✨ 已重設所有篩選條件');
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
  els.topicChips.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-chip');
    if (!btn) return;
    const topic = btn.dataset.topic;
    if (topic === 'all') {
      state.selectedTopics.clear();
    } else if (state.selectedTopics.has(topic)) {
      state.selectedTopics.delete(topic);
    } else {
      state.selectedTopics.add(topic);
    }
    syncTopicChipsUi();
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
    if (e.key === 'Escape' && !els.autoModal.hidden) closeModal();
  });

  // 自動偵測 GitHub Pages 網址以更新 Footer GitHub 連結
  if (window.location.hostname.endsWith('.github.io')) {
    const owner = window.location.hostname.split('.')[0];
    const repo = window.location.pathname.split('/').filter(Boolean)[0];
    const repoLink = document.getElementById('repo-link');
    if (owner && repo && repoLink) {
      repoLink.href = `https://github.com/${owner}/${repo}`;
    }
  }
}

async function init() {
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
    renderAll();
  } catch (err) {
    els.expoContainer.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 1.8rem; margin: 0 0 8px;">🥺</p>
        <p style="font-weight: 800; margin: 0 0 6px;">無法載入展覽資料</p>
        <p style="margin: 0;">若您在本機直接雙擊開啟 HTML，瀏覽器可能會限制讀取 JSON；請使用本機伺服器或部署至 GitHub Pages 瀏覽。（${escapeHtml(err.message)}）</p>
      </div>
    `;
  }
}

init();
