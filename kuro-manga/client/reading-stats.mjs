const READING_SESSIONS_STORAGE_KEY = 'kuro:reading-sessions:v1';

const DEFAULT_DEMO_HISTORY = [
  {
    chapterId: 'demo-solo-leveling-ch-14',
    mangaId: 'comix-solo-leveling',
    sourceId: 'comix',
    mangaTitle: 'Solo Leveling',
    chapterTitle: 'Chapter 14',
    chapterNumber: 14,
    percentageCompleted: 100,
    totalPages: 24,
    durationMinutes: 11,
    daysAgo: 6,
    chaptersCount: 3
  },
  {
    chapterId: 'demo-omniscient-reader-ch-8',
    mangaId: 'comix-omniscient-reader',
    sourceId: 'comix',
    mangaTitle: 'Omniscient Reader',
    chapterTitle: 'Chapter 8',
    chapterNumber: 8,
    percentageCompleted: 100,
    totalPages: 22,
    durationMinutes: 9,
    daysAgo: 5,
    chaptersCount: 2
  },
  {
    chapterId: 'demo-one-piece-ch-1110',
    mangaId: 'mangadex-one-piece',
    sourceId: 'mangadex',
    mangaTitle: 'One Piece',
    chapterTitle: 'Chapter 1110',
    chapterNumber: 1110,
    percentageCompleted: 100,
    totalPages: 19,
    durationMinutes: 8,
    daysAgo: 4,
    chaptersCount: 4
  },
  {
    chapterId: 'demo-villains-destined-ch-21',
    mangaId: 'comix-villains-are-destined-to-die',
    sourceId: 'comix',
    mangaTitle: 'Villains Are Destined to Die',
    chapterTitle: 'Chapter 21',
    chapterNumber: 21,
    percentageCompleted: 100,
    totalPages: 26,
    durationMinutes: 12,
    daysAgo: 3,
    chaptersCount: 2
  },
  {
    chapterId: 'demo-tbate-ch-45',
    mangaId: 'comix-the-beginning-after-the-end',
    sourceId: 'comix',
    mangaTitle: 'The Beginning After the End',
    chapterTitle: 'Chapter 45',
    chapterNumber: 45,
    percentageCompleted: 100,
    totalPages: 28,
    durationMinutes: 14,
    daysAgo: 2,
    chaptersCount: 5
  },
  {
    chapterId: 'demo-sakamoto-days-ch-32',
    mangaId: 'mangadex-sakamoto-days',
    sourceId: 'mangadex',
    mangaTitle: 'Sakamoto Days',
    chapterTitle: 'Chapter 32',
    chapterNumber: 32,
    percentageCompleted: 100,
    totalPages: 20,
    durationMinutes: 9,
    daysAgo: 1,
    chaptersCount: 3
  },
  {
    chapterId: 'demo-solo-leveling-ch-18',
    mangaId: 'comix-solo-leveling',
    sourceId: 'comix',
    mangaTitle: 'Solo Leveling',
    chapterTitle: 'Chapter 18',
    chapterNumber: 18,
    percentageCompleted: 92,
    totalPages: 25,
    durationMinutes: 10,
    daysAgo: 0,
    chaptersCount: 4
  }
];

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function toLocalDateKey(timestamp) {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadingDuration(totalMinutes) {
  const mins = Math.max(0, Math.round(Number(totalMinutes) || 0));
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem > 0 ? `${hours}h ${rem}m` : `${hours}h`;
}

export function estimateEntryMinutes(entry) {
  if (!entry || typeof entry !== 'object') return 0;
  if (Number.isFinite(entry.durationMinutes) && entry.durationMinutes > 0) {
    return Math.round(entry.durationMinutes);
  }
  const pages = Number(entry.totalPages) > 0 ? Number(entry.totalPages) : 20;
  const pct = Number.isFinite(entry.percentageCompleted)
    ? Math.max(0.25, Math.min(1, entry.percentageCompleted / 100))
    : 0.85;
  return Math.max(3, Math.min(25, Math.round(pages * 0.45 * pct)));
}

export function loadStoredReadingSessions() {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(READING_SESSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordReadingSession(session = {}) {
  try {
    if (typeof localStorage === 'undefined') return [];
    const current = loadStoredReadingSessions();
    const entry = {
      id: session.id || `session-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      mangaId: session.mangaId || 'custom-session',
      mangaTitle: String(session.mangaTitle || 'Reading Session').trim(),
      chapterTitle: String(session.chapterTitle || 'Chapter').trim(),
      chaptersRead: Math.max(1, Number(session.chaptersRead) || 1),
      durationMinutes: Math.max(1, Number(session.durationMinutes) || 8),
      readAt: Number(session.readAt) || Date.now()
    };
    const next = [entry, ...current].slice(0, 400);
    localStorage.setItem(READING_SESSIONS_STORAGE_KEY, JSON.stringify(next));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('kuro:reading-stats-updated', { detail: entry }));
    }
    return next;
  } catch {
    return [];
  }
}

export function computeReadingStats({
  historyEntries = [],
  sessionLogs = [],
  now = Date.now(),
  days = 7,
  includeBaselineWhenEmpty = true
} = {}) {
  const safeDays = Math.max(1, Math.min(30, Number(days) || 7));
  const anchor = new Date(now);
  anchor.setHours(12, 0, 0, 0);

  const buckets = [];
  const bucketMap = new Map();

  for (let i = safeDays - 1; i >= 0; i--) {
    const d = new Date(anchor.getTime() - i * 86400000);
    const dateKey = toLocalDateKey(d.getTime());
    const bucket = {
      dateKey,
      dayLabel: DAY_NAMES[d.getDay()],
      shortDate: `${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`,
      chaptersRead: 0,
      minutesRead: 0,
      titles: [],
      isToday: i === 0
    };
    buckets.push(bucket);
    bucketMap.set(dateKey, bucket);
  }

  const validHistory = Array.isArray(historyEntries)
    ? historyEntries.filter(x => x && typeof x === 'object')
    : [];
  const validLogs = Array.isArray(sessionLogs)
    ? sessionLogs.filter(x => x && typeof x === 'object')
    : [];

  const hasUserActivity = validHistory.length > 0 || validLogs.length > 0;

  if (validHistory.length > 0) {
    const seenChapterKeys = new Set();
    for (const item of validHistory) {
      const readAt = Number(item.readAt) || now;
      const key = `${item.chapterId || item.mangaId || 'ch'}:${toLocalDateKey(readAt)}`;
      if (seenChapterKeys.has(key)) continue;
      seenChapterKeys.add(key);

      const dateKey = toLocalDateKey(readAt);
      const bucket = bucketMap.get(dateKey);
      const chapters = Math.max(1, Number(item.chaptersCount) || 1);
      const mins = estimateEntryMinutes(item);
      if (bucket) {
        bucket.chaptersRead += chapters;
        bucket.minutesRead += mins;
        if (item.mangaTitle && !bucket.titles.includes(item.mangaTitle)) {
          bucket.titles.push(item.mangaTitle);
        }
      }
    }
  } else if (includeBaselineWhenEmpty) {
    for (const demo of DEFAULT_DEMO_HISTORY) {
      if (demo.daysAgo >= safeDays) continue;
      const d = new Date(anchor.getTime() - demo.daysAgo * 86400000);
      const dateKey = toLocalDateKey(d.getTime());
      const bucket = bucketMap.get(dateKey);
      if (bucket) {
        const count = Math.max(1, Number(demo.chaptersCount) || 1);
        bucket.chaptersRead += count;
        bucket.minutesRead += count * (Number(demo.durationMinutes) || 9);
        if (demo.mangaTitle && !bucket.titles.includes(demo.mangaTitle)) {
          bucket.titles.push(demo.mangaTitle);
        }
      }
    }
  }

  for (const log of validLogs) {
    const readAt = Number(log.readAt) || now;
    const dateKey = toLocalDateKey(readAt);
    const bucket = bucketMap.get(dateKey);
    const chapters = Math.max(1, Number(log.chaptersRead) || 1);
    const mins = Math.max(1, Number(log.durationMinutes) || estimateEntryMinutes(log));
    if (bucket) {
      bucket.chaptersRead += chapters;
      bucket.minutesRead += mins;
      if (log.mangaTitle && !bucket.titles.includes(log.mangaTitle)) {
        bucket.titles.push(log.mangaTitle);
      }
    }
  }

  const maxChapters = Math.max(1, ...buckets.map(b => b.chaptersRead));
  const maxMinutes = Math.max(10, ...buckets.map(b => b.minutesRead));

  const daily = buckets.map(b => ({
    ...b,
    formattedTime: formatReadingDuration(b.minutesRead),
    chaptersHeightPct:
      b.chaptersRead > 0 ? Math.max(14, Math.round((b.chaptersRead / maxChapters) * 100)) : 4,
    minutesHeightPct:
      b.minutesRead > 0 ? Math.max(14, Math.round((b.minutesRead / maxMinutes) * 100)) : 4
  }));

  const totalChaptersRead = daily.reduce((sum, b) => sum + b.chaptersRead, 0);
  const totalMinutesRead = daily.reduce((sum, b) => sum + b.minutesRead, 0);
  const avgDailyChapters = Number((totalChaptersRead / safeDays).toFixed(1));
  const avgDailyMinutes = Math.round(totalMinutesRead / safeDays);

  let currentStreakDays = 0;
  for (let i = daily.length - 1; i >= 0; i--) {
    if (daily[i].chaptersRead > 0 || daily[i].minutesRead > 0) {
      currentStreakDays++;
    } else if (i < daily.length - 1) {
      break;
    }
  }

  const peakDay = daily.reduce(
    (best, cur) =>
      cur.minutesRead + cur.chaptersRead * 8 > best.minutesRead + best.chaptersRead * 8
        ? cur
        : best,
    daily[0] || { dayLabel: 'Today', shortDate: '', chaptersRead: 0, minutesRead: 0 }
  );

  return {
    days: safeDays,
    hasLiveUserActivity: hasUserActivity,
    daily,
    maxChapters,
    maxMinutes,
    totals: {
      totalChaptersRead,
      totalMinutesRead,
      formattedTotalTime: formatReadingDuration(totalMinutesRead),
      avgDailyChapters,
      avgDailyMinutes,
      formattedAvgDailyTime: formatReadingDuration(avgDailyMinutes),
      currentStreakDays,
      peakDay: {
        dayLabel: peakDay.dayLabel,
        shortDate: peakDay.shortDate,
        chaptersRead: peakDay.chaptersRead,
        minutesRead: peakDay.minutesRead,
        formattedTime: formatReadingDuration(peakDay.minutesRead)
      }
    }
  };
}
