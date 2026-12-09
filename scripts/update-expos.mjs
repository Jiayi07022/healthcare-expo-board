import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.resolve(__dirname, '../data/expos.json');

const REQUEST_TIMEOUT_MS = 9000;
const USER_AGENT =
  'Mozilla/5.0 (compatible; HealthcareExpoAutoSync/1.0; +https://github.com/)';

const TOPIC_RULES = [
  {
    topic: '輔具',
    keywords: [
      '輔具',
      '福祉',
      '復健',
      '無障礙',
      '輪椅',
      '義肢',
      'assistive',
      'rehab',
      'rehacare',
      'abilities expo',
      'accessibility',
      'atlife'
    ]
  },
  {
    topic: '長照',
    keywords: [
      '長照',
      '照護',
      '照顧',
      '高齡',
      '銀髮',
      '養老',
      '介護',
      'long-term care',
      'care show',
      'home care',
      'elder',
      'aging',
      'cares expo'
    ]
  },
  {
    topic: '遠距醫療',
    keywords: [
      '遠距醫療',
      '遠距照護',
      '遠距',
      '在宅醫療',
      'telemedicine',
      'telehealth',
      'virtual care',
      'remote patient',
      'ata nexus'
    ]
  },
  {
    topic: '智慧醫療',
    keywords: [
      '智慧醫療',
      '智慧醫院',
      '醫療科技',
      '數位健康',
      'ai醫療',
      'smart health',
      'smart hospital',
      'digital health',
      'medtech',
      'healthtech',
      'himss',
      'medica',
      'medical taiwan',
      'healthcare+ expo'
    ]
  }
];

// 僅保留確定為展覽／展會公告的字詞，排除一般新聞與非四大領域之展覽
const EXPO_ALLOW_PATTERN =
  /(展覽|博覽會|大展|專業展|國際展|貿易展|\bexpo\b|\bexhibition\b|trade fair|trade show|care show|\bmedica\b|\brehacare\b|\bhimss\b|\batlife\b|\bcmef\b|h\.c\.r|南港展覽館|世貿|展覽館)/i;

const DOMAIN_ALLOW_PATTERN =
  /(輔具|長照|長期照護|照護|照顧|高齡|銀髮|遠距醫療|遠距照護|在宅醫療|智慧醫療|醫療科技|健康照護|assistive|rehab|rehacare|long-term care|care show|telemedicine|telehealth|smart health|digital health|healthcare|\bmedica\b|\bhimss\b|\batlife\b|\bcmef\b)/i;

const EXPO_BLOCK_PATTERN =
  /(股價|漲停|跌停|財報|營收|法說會|徵才|招募|開工動土|繪畫|美術|畫展|攝影展|書法|pacprint|股票|\betf\b)/i;

const RSS_QUERIES = [
  {
    label: '台灣輔具暨長照展覽',
    scope: 'domestic',
    url: 'https://news.google.com/rss/search?q=(%22%E8%BC%94%E5%85%B7%22+OR+%22%E9%95%B7%E7%85%A7%22)+(%22%E5%B1%95%E8%A6%BD%22+OR+%22%E5%8D%9A%E8%A6%BD%E6%9C%83%22+OR+%22ATLife%22)+when:180d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant'
  },
  {
    label: '台灣智慧與遠距醫療展覽',
    scope: 'domestic',
    url: 'https://news.google.com/rss/search?q=(%22%E6%99%BA%E6%85%A7%E9%86%AB%E7%99%82%22+OR+%22%E9%81%A0%E8%B7%9D%E9%86%AB%E7%99%82%22)+(%22%E5%B1%95%E8%A6%BD%22+OR+%22%E5%A4%A7%E5%B1%95%22+OR+%22%E5%8D%9A%E8%A6%BD%E6%9C%83%22)+when:180d&hl=zh-TW&gl=TW&ceid=TW:zh-Hant'
  },
  {
    label: 'International Assistive & Care Expos',
    scope: 'international',
    url: 'https://news.google.com/rss/search?q=(%22assistive+technology%22+OR+%22long-term+care%22+OR+%22rehacare%22)+(%22expo%22+OR+%22exhibition%22+OR+%22trade+fair%22)+when:180d&hl=en-US&gl=US&ceid=US:en'
  },
  {
    label: 'International Telemedicine & Smart Healthcare Expos',
    scope: 'international',
    url: 'https://news.google.com/rss/search?q=(%22telemedicine%22+OR+%22smart+healthcare%22+OR+%22digital+health%22)+(%22expo%22+OR+%22exhibition%22+OR+%22HIMSS%22+OR+%22MEDICA%22)+when:180d&hl=en-US&gl=US&ceid=US:en'
  }
];

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      ...options,
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/xhtml+xml,application/xml,application/json;q=0.9,*/*;q=0.8',
        ...(options.headers || {})
      }
    });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

function decodeHtmlEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(str = '') {
  return decodeHtmlEntities(str.replace(/<[^>]+>/g, ' '));
}

function classifyTopics(text) {
  const lower = text.toLowerCase();
  const matched = [];
  for (const rule of TOPIC_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw.toLowerCase()))) {
      matched.push(rule.topic);
    }
  }
  return matched.length > 0 ? matched : ['智慧醫療'];
}

function extractEventJsonLd(html) {
  const blocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const match of blocks) {
    try {
      const parsed = JSON.parse(match[1].trim());
      const items = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.['@graph'])
          ? parsed['@graph']
          : [parsed];
      for (const item of items) {
        if (item && (item['@type'] === 'Event' || item['@type'] === 'ExhibitionEvent')) {
          return item;
        }
      }
    } catch {
      // Ignore malformed JSON-LD blocks on third-party sites
    }
  }
  return null;
}

function normalizeIsoDate(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const m = raw.match(/(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

async function verifyOfficialExpo(expo) {
  try {
    const res = await fetchWithTimeout(expo.url);
    const reachable = res.ok;
    let detectedTitle = null;
    let updatedStart = expo.startDate;
    let updatedEnd = expo.endDate;

    if (reachable) {
      const html = await res.text();
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      if (titleMatch) {
        detectedTitle = decodeHtmlEntities(titleMatch[1]).slice(0, 120);
      }
      const eventLd = extractEventJsonLd(html);
      if (eventLd) {
        const ldStart = normalizeIsoDate(eventLd.startDate);
        const ldEnd = normalizeIsoDate(eventLd.endDate);
        // 僅在官網提供合理且比現有紀錄更新的未來展覽日期時自動覆寫
        if (ldStart && ldStart >= expo.startDate) {
          updatedStart = ldStart;
          updatedEnd = ldEnd && ldEnd >= ldStart ? ldEnd : ldStart;
        }
      }
    }

    return {
      ...expo,
      startDate: updatedStart,
      endDate: updatedEnd,
      lastCheckedAt: new Date().toISOString(),
      officialStatus: reachable ? 'reachable' : `http-${res.status}`,
      ...(detectedTitle ? { officialPageTitle: detectedTitle } : {})
    };
  } catch {
    return {
      ...expo,
      lastCheckedAt: new Date().toISOString(),
      officialStatus: 'timeout-fallback'
    };
  }
}

function parseRssItems(xml, feedConfig) {
  const items = [];
  const itemMatches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)];

  for (const match of itemMatches) {
    const block = match[1];
    const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '';
    const rawLink = block.match(/<link>([\s\S]*?)<\/link>/i)?.[1] || '';
    const rawPubDate = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] || '';
    const rawSource = block.match(/<source[^>]*>([\s\S]*?)<\/source>/i)?.[1] || '';

    const title = stripTags(rawTitle);
    const link = decodeHtmlEntities(rawLink);
    const source = stripTags(rawSource) || feedConfig.label;

    if (!title || !link) continue;
    if (!EXPO_ALLOW_PATTERN.test(title)) continue;
    if (!DOMAIN_ALLOW_PATTERN.test(title)) continue;
    if (EXPO_BLOCK_PATTERN.test(title)) continue;

    const categories = classifyTopics(title);
    const publishedAt = rawPubDate ? new Date(rawPubDate).toISOString() : new Date().toISOString();

    items.push({
      id: crypto.createHash('sha256').update(link).digest('hex').slice(0, 16),
      title,
      link,
      source,
      scope: feedConfig.scope,
      categories,
      publishedAt
    });
  }

  return items;
}

async function fetchRssAnnouncements() {
  const allItems = [];
  for (const feed of RSS_QUERIES) {
    try {
      const res = await fetchWithTimeout(feed.url);
      if (!res.ok) continue;
      const xml = await res.text();
      allItems.push(...parseRssItems(xml, feed));
    } catch {
      // Skip feed gracefully on transient network failure
    }
  }

  const seen = new Set();
  const deduped = [];
  for (const item of allItems.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))) {
    const key = item.title.slice(0, 28).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(item);
    if (deduped.length >= 12) break;
  }
  return deduped;
}

async function fetchTaiwanOpenDataExpos() {
  const endpoint =
    'https://cloud.culture.tw/frontsite/trans/SearchShowAction.do?method=doFindTypeJ&category=6';
  const relevantPattern =
    /(輔具|長照|長期照護|照護科技|遠距醫療|智慧醫療|醫療科技|健康照護|復健器材|福祉機器)/;
  const excludePattern = /(繪畫|美術|畫展|攝影展|書法|藝術作品)/;
  try {
    const res = await fetchWithTimeout(endpoint);
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];

    const matched = [];
    for (const item of data) {
      const text = `${item.title || ''} ${item.descriptionFilterHtml || ''}`;
      if (!relevantPattern.test(text) || excludePattern.test(text)) continue;
      const showInfo = Array.isArray(item.showInfo) ? item.showInfo[0] : null;
      const start = showInfo?.time ? showInfo.time.slice(0, 10).replace(/\//g, '-') : null;
      const end = showInfo?.endTime ? showInfo.endTime.slice(0, 10).replace(/\//g, '-') : start;
      if (!start || !/^\d{4}-\d{2}-\d{2}$/.test(start)) continue;

      matched.push({
        id: `opendata-${item.UID || Buffer.from(item.title).toString('base64url').slice(0, 12)}`,
        title: item.title,
        enTitle: 'Taiwan Open Data Exhibition',
        scope: 'domestic',
        country: '台灣',
        city: (showInfo?.locationName || showInfo?.location || '台灣').slice(0, 12),
        venue: showInfo?.locationName || showInfo?.location || '台灣各地展館',
        startDate: start,
        endDate: end,
        categories: classifyTopics(text),
        organizer: (item.masterUnit && item.masterUnit[0]) || '政府開放資料公告',
        summary: stripTags(item.descriptionFilterHtml || item.title).slice(0, 140),
        url: item.sourceWebPromote || item.webSales || 'https://cloud.culture.tw/',
        sourceType: 'taiwan-opendata'
      });
    }
    return matched;
  } catch {
    return [];
  }
}

async function main() {
  const raw = await fs.readFile(DATA_PATH, 'utf-8');
  const current = JSON.parse(raw);

  const curatedExpos = (current.expos || []).filter(
    (expo) => expo.sourceType !== 'taiwan-opendata'
  );

  const verifiedExpos = [];
  for (const expo of curatedExpos) {
    verifiedExpos.push(await verifyOfficialExpo(expo));
  }

  const [rssAnnouncements, openDataExpos] = await Promise.all([
    fetchRssAnnouncements(),
    fetchTaiwanOpenDataExpos()
  ]);

  const existingIds = new Set(verifiedExpos.map((e) => e.id));
  const mergedExpos = [...verifiedExpos];
  for (const odExpo of openDataExpos) {
    if (!existingIds.has(odExpo.id)) {
      mergedExpos.push(odExpo);
      existingIds.add(odExpo.id);
    }
  }

  mergedExpos.sort((a, b) => a.startDate.localeCompare(b.startDate));

  const reachableCount = verifiedExpos.filter((e) => e.officialStatus === 'reachable').length;

  const nextPayload = {
    lastAutoUpdated: new Date().toISOString(),
    syncSummary: {
      totalExpos: mergedExpos.length,
      officialSitesChecked: verifiedExpos.length,
      officialSitesReachable: reachableCount,
      rssAnnouncementsCount: rssAnnouncements.length,
      openDataMatchedCount: openDataExpos.length,
      engine: 'GitHub Actions + Node.js Auto-Sync'
    },
    expos: mergedExpos,
    autoAnnouncements:
      rssAnnouncements.length > 0 ? rssAnnouncements : current.autoAnnouncements || []
  };

  await fs.writeFile(DATA_PATH, `${JSON.stringify(nextPayload, null, 2)}\n`, 'utf-8');
  console.log(
    `[Auto-Sync Complete] Expos: ${mergedExpos.length}, Reachable: ${reachableCount}/${verifiedExpos.length}, RSS: ${rssAnnouncements.length}, OpenData: ${openDataExpos.length}`
  );
}

main().catch((err) => {
  console.error('Auto-sync failed:', err);
  process.exit(1);
});
