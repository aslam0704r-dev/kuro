import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeReadingStats,
  formatReadingDuration,
  estimateEntryMinutes,
  ALL_GENRES,
  inferGenresForSeries,
  analyzeUserPattern,
  recommendForUser
} from '../client/catalogue-core.mjs';

test('computeReadingStats aggregates daily chapters read and time spent reading for the 7-day bar chart', () => {
  const now = new Date('2026-11-16T12:00:00Z').getTime();
  const oneDayMs = 86400000;

  const historyEntries = [
    {
      chapterId: 'ch-101',
      mangaId: 'comix-solo-leveling',
      mangaTitle: 'Solo Leveling',
      percentageCompleted: 100,
      totalPages: 24,
      durationMinutes: 12,
      readAt: now
    },
    {
      chapterId: 'ch-102',
      mangaId: 'comix-solo-leveling',
      mangaTitle: 'Solo Leveling',
      percentageCompleted: 100,
      totalPages: 26,
      durationMinutes: 14,
      readAt: now - 3600000
    },
    {
      chapterId: 'ch-55',
      mangaId: 'mangadex-one-piece',
      mangaTitle: 'One Piece',
      percentageCompleted: 100,
      totalPages: 20,
      durationMinutes: 10,
      readAt: now - oneDayMs
    }
  ];

  const sessionLogs = [
    {
      id: 's-1',
      mangaTitle: 'Omniscient Reader',
      chaptersRead: 2,
      durationMinutes: 18,
      readAt: now - 2 * oneDayMs
    }
  ];

  const stats = computeReadingStats({
    historyEntries,
    sessionLogs,
    now,
    days: 7,
    includeBaselineWhenEmpty: false
  });

  assert.equal(stats.days, 7);
  assert.equal(stats.daily.length, 7);
  assert.equal(stats.hasLiveUserActivity, true);

  const today = stats.daily[6];
  const yesterday = stats.daily[5];
  const twoDaysAgo = stats.daily[4];

  assert.equal(today.isToday, true);
  assert.equal(today.chaptersRead, 2);
  assert.equal(today.minutesRead, 26);
  assert.equal(today.chaptersHeightPct, 100);
  assert.equal(today.minutesHeightPct, 100);

  assert.equal(yesterday.chaptersRead, 1);
  assert.equal(yesterday.minutesRead, 10);

  assert.equal(twoDaysAgo.chaptersRead, 2);
  assert.equal(twoDaysAgo.minutesRead, 18);

  assert.equal(stats.totals.totalChaptersRead, 5);
  assert.equal(stats.totals.totalMinutesRead, 54);
  assert.equal(stats.totals.formattedTotalTime, '54m');
  assert.equal(stats.totals.currentStreakDays, 3);
  assert.equal(formatReadingDuration(125), '2h 5m');
  assert.ok(estimateEntryMinutes({ totalPages: 22, percentageCompleted: 100 }) >= 8);
});

test('computeReadingStats provides populated 7-day baseline when history is empty', () => {
  const now = new Date('2026-11-16T12:00:00Z').getTime();
  const stats = computeReadingStats({
    historyEntries: [],
    sessionLogs: [],
    now,
    days: 7,
    includeBaselineWhenEmpty: true
  });

  assert.equal(stats.daily.length, 7);
  assert.ok(stats.totals.totalChaptersRead >= 15);
  assert.ok(stats.totals.totalMinutesRead >= 120);
  for (const day of stats.daily) {
    assert.ok(day.chaptersRead > 0);
    assert.ok(day.minutesRead > 0);
    assert.ok(day.chaptersHeightPct >= 14 && day.chaptersHeightPct <= 100);
    assert.ok(day.minutesHeightPct >= 14 && day.minutesHeightPct <= 100);
  }
});

test('analyzeUserPattern and recommendForUser suggest next series and filter by genre based on user pattern', () => {
  assert.ok(ALL_GENRES.includes('Action'));
  assert.ok(ALL_GENRES.includes('Fantasy'));
  assert.ok(ALL_GENRES.includes('Romance'));
  assert.ok(ALL_GENRES.includes('Martial Arts'));

  const pattern = analyzeUserPattern({
    historyEntries: [
      {
        mangaId: 'comix-solo-leveling',
        mangaTitle: 'Solo Leveling',
        kind: 'MANHWA',
        genres: ['Action', 'Fantasy'],
        percentageCompleted: 100
      },
      {
        mangaId: 'comix-omniscient-reader',
        mangaTitle: 'Omniscient Reader',
        kind: 'MANHWA',
        genres: ['Action', 'Fantasy', 'Psychological'],
        percentageCompleted: 95
      }
    ],
    libraryEntries: {
      'comix-return-mount-hua': {
        readingStatus: 'READING',
        manga: {
          id: 'comix-return-mount-hua',
          title: 'Return of the Mount Hua Sect',
          kind: 'MANHWA',
          genres: ['Action', 'Martial Arts', 'Fantasy']
        }
      }
    },
    recentSearches: ['Solo Leveling', 'Dungeon Hunter']
  });

  assert.equal(pattern.preferredKind, 'MANHWA');
  assert.ok(pattern.topGenres.length >= 2);
  assert.equal(pattern.topGenres[0].genre, 'Action');
  assert.ok(pattern.patternSummary.includes('Action'));

  const candidates = [
    {
      id: 'comix-sss-suicide-hunter',
      sourceId: 'comix',
      title: 'SSS-Class Revival Hunter',
      kind: 'MANHWA',
      genres: ['Action', 'Fantasy'],
      coverUrl: 'https://example.com/sss.jpg',
      latestChapter: 'Chapter 115'
    },
    {
      id: 'mangadex-cozy-cafe',
      sourceId: 'mangadex',
      title: 'Cozy Morning Cafe',
      kind: 'MANGA',
      genres: ['Slice of Life', 'Comedy'],
      coverUrl: 'https://example.com/cafe.jpg',
      latestChapter: 'Chapter 12'
    },
    {
      id: 'comix-villains-destined',
      sourceId: 'comix',
      title: 'Villains Are Destined to Die',
      kind: 'MANHWA',
      genres: ['Romance', 'Fantasy', 'Drama'],
      coverUrl: 'https://example.com/villains.jpg',
      latestChapter: 'Chapter 162'
    }
  ];

  const recAll = recommendForUser(candidates, pattern, { selectedGenre: '' });
  assert.ok(recAll.nextPick, 'Must return a top Next For You recommendation');
  assert.equal(recAll.nextPick.id, 'comix-sss-suicide-hunter');
  assert.ok(recAll.nextPick.matchScore >= 85);
  assert.ok(recAll.nextPick.matchReason.includes('Pattern Match'));
  assert.equal(recAll.suggestions.length, 3);

  const recRomance = recommendForUser(candidates, pattern, { selectedGenre: 'Romance' });
  assert.equal(recRomance.suggestions.length, 1);
  assert.equal(recRomance.nextPick.id, 'comix-villains-destined');
  assert.ok(inferGenresForSeries(recRomance.nextPick).includes('Romance'));
});
