export const ALL_GENRES = [
  'Action',
  'Fantasy',
  'Romance',
  'Adventure',
  'Martial Arts',
  'Drama',
  'Comedy',
  'Mystery',
  'Sci-Fi',
  'Slice of Life',
  'Supernatural',
  'Psychological',
  'Horror',
  'Sports',
  'Historical'
];

const GENRE_KEYWORDS = {
  Action: /\b(action|solo\s*leveling|hunter|dungeon|battle|fight|warrior|assassin|mercenary|sakamoto|chainsaw|jujutsu|bleach|naruto|baki|sword|slayer|combat|war|overpowered)\b/i,
  Fantasy: /\b(fantasy|magic|mage|wizard|dragon|isekai|reincarnat|regression|regressor|tower|demon\s*king|necromancer|beginning\s*after\s*the\s*end|omniscient|world|dungeon|archmage|mana|elves|guild)\b/i,
  Romance: /\b(romance|love|villainess|duke|empress|marriage|bride|fiance|heart|kiss|dating|tyrant|husband|wife|destined\s*to\s*die|horimiya|kaguya|otome|princess|affection)\b/i,
  Adventure: /\b(adventure|one\s*piece|journey|quest|explore|pirate|treasure|island|labyrinth|expedition|frontier|traveler)\b/i,
  'Martial Arts': /\b(martial\s*arts?|murim|cultivat|sect|heavenly\s*demon|mount\s*hua|jianghu|swordmaster|fist|dao|qi|immortal|return\s*of\s*the|nano\s*machine|northern\s*blade)\b/i,
  Drama: /\b(drama|revenge|betrayal|tragedy|family|throne|politics|empire|nobles|inheritance|secret|scandal)\b/i,
  Comedy: /\b(comedy|funny|hilarious|gag|parody|bizarre|daily\s*life|grand\s*blue|spy\s*x\s*family| gintama)\b/i,
  Mystery: /\b(mystery|detective|murder|crime|investigation|case|thriller|secret|conan|enigma|disappearance)\b/i,
  'Sci-Fi': /\b(sci-?fi|science\s*fiction|cyber|mecha|space|alien|future|robot|apocalypse|post-apocalyptic|virus|mutation)\b/i,
  'Slice of Life': /\b(slice\s*of\s*life|school|campus|cafe|cooking|cozy|healing|farming|peaceful|everyday|friendship)\b/i,
  Supernatural: /\b(supernatural|ghost|spirit|curse|vampire|phantom|exorcist|occult|yokai|grim\s*reaper|soul)\b/i,
  Psychological: /\b(psychological|mind\s*game|liar|survival|death\s*game|omniscient\s*reader|manipulation|sanity|monster)\b/i,
  Horror: /\b(horror|zombie|nightmare|terror|gore|creepy|haunted|parasite|abyss|ghoul)\b/i,
  Sports: /\b(sports?|soccer|football|basketball|volleyball|boxing|blue\s*lock|haikyuu|slam\s*dunk|athlete|tournament)\b/i,
  Historical: /\b(historical|emperor|dynasty|samurai|edo|medieval|kingdom|era|ancient|warlord|knight)\b/i
};

const MANHWA_KEYWORDS = /\b(manhwa|webtoon|solo\s*leveling|omniscient\s*reader|beginning\s*after\s*the\s*end|villains\s*are\s*destined|murim|hunter|dungeon|regressor|regression|necromancer|duke|villainess|mount\s*hua|sss-class|overgeared|lookism|tower\s*of\s*god|eleceed|wind\s*breaker)\b/i;

export function inferGenresForSeries(item = {}) {
  const explicit = Array.isArray(item.genres)
    ? item.genres
        .map(g => (typeof g === 'string' ? g.trim() : g?.name ? String(g.name).trim() : ''))
        .filter(Boolean)
    : [];
  const normalizedSet = new Set();

  for (const raw of explicit) {
    const match = ALL_GENRES.find(g => g.toLowerCase() === raw.toLowerCase());
    if (match) normalizedSet.add(match);
    else if (/martial|murim|wuxia/i.test(raw)) normalizedSet.add('Martial Arts');
    else if (/sci-?fi|mecha/i.test(raw)) normalizedSet.add('Sci-Fi');
    else if (/slice\s*of\s*life|school/i.test(raw)) normalizedSet.add('Slice of Life');
    else if (/action|battle/i.test(raw)) normalizedSet.add('Action');
    else if (/fantasy|isekai|magic/i.test(raw)) normalizedSet.add('Fantasy');
    else if (/romance|shoujo|josei/i.test(raw)) normalizedSet.add('Romance');
    else if (/adventure/i.test(raw)) normalizedSet.add('Adventure');
    else if (/drama/i.test(raw)) normalizedSet.add('Drama');
    else if (/comedy/i.test(raw)) normalizedSet.add('Comedy');
    else if (/mystery|thriller/i.test(raw)) normalizedSet.add('Mystery');
    else if (/supernatural/i.test(raw)) normalizedSet.add('Supernatural');
    else if (/psycholog/i.test(raw)) normalizedSet.add('Psychological');
    else if (/horror/i.test(raw)) normalizedSet.add('Horror');
    else if (/sport/i.test(raw)) normalizedSet.add('Sports');
    else if (/histor/i.test(raw)) normalizedSet.add('Historical');
  }

  const text = [
    item.title || '',
    item.mangaTitle || '',
    ...(Array.isArray(item.altTitles) ? item.altTitles : []),
    item.description || ''
  ].join(' ');

  for (const [genre, regex] of Object.entries(GENRE_KEYWORDS)) {
    if (regex.test(text)) normalizedSet.add(genre);
  }

  if (normalizedSet.size === 0) {
    if (item.kind === 'MANHWA' || MANHWA_KEYWORDS.test(text)) {
      normalizedSet.add('Action');
      normalizedSet.add('Fantasy');
    } else {
      normalizedSet.add('Action');
      normalizedSet.add('Adventure');
    }
  }

  return [...normalizedSet];
}

export function inferKindForSeries(item = {}) {
  const raw = String(item.kind || '').toUpperCase();
  if (raw === 'MANHWA' || raw === 'MANGA' || raw === 'MANHUA') return raw;
  const text = `${item.title || ''} ${item.mangaTitle || ''} ${item.description || ''}`;
  if (MANHWA_KEYWORDS.test(text) || ['asurascans', 'flamecomics', 'thunderscans'].includes(item.sourceId)) {
    return 'MANHWA';
  }
  return 'MANGA';
}

function extractTitleTokens(title) {
  return String(title || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 4 && !['the', 'and', 'with', 'from', 'that', 'this', 'after', 'into', 'only'].includes(w));
}

export function analyzeUserPattern({
  historyEntries = [],
  libraryEntries = {},
  recentSearches = [],
  interactedSeries = [],
  activeGenre = ''
} = {}) {
  const genreWeights = new Map();
  const kindWeights = { MANGA: 0, MANHWA: 0, MANHUA: 0 };
  const statusWeights = { ONGOING: 0, COMPLETED: 0 };
  const anchorTitles = [];
  const tokenWeights = new Map();
  const readMangaIds = new Set();

  const addSignal = (seriesLike, weight = 1) => {
    if (!seriesLike) return;
    const title = seriesLike.title || seriesLike.mangaTitle || '';
    const id = seriesLike.id || seriesLike.mangaId || '';
    if (id) readMangaIds.add(id);
    if (title && !anchorTitles.includes(title) && anchorTitles.length < 6) {
      anchorTitles.push(title);
    }
    const genres = inferGenresForSeries(seriesLike);
    genres.forEach((g, idx) => {
      const decay = idx === 0 ? 1 : idx === 1 ? 0.85 : 0.65;
      genreWeights.set(g, (genreWeights.get(g) || 0) + weight * decay);
    });
    const kind = inferKindForSeries(seriesLike);
    if (kindWeights[kind] !== undefined) {
      kindWeights[kind] += weight;
    }
    if (seriesLike.status === 'COMPLETED') statusWeights.COMPLETED += weight;
    else if (seriesLike.status === 'ONGOING') statusWeights.ONGOING += weight;

    for (const token of extractTitleTokens(title)) {
      tokenWeights.set(token, (tokenWeights.get(token) || 0) + weight);
    }
  };

  const validHistory = Array.isArray(historyEntries) ? historyEntries : [];
  validHistory.slice(0, 40).forEach((entry, index) => {
    const recencyBoost = Math.max(0.8, 2.6 - index * 0.08);
    const completionBoost = Number.isFinite(entry?.percentageCompleted)
      ? 0.6 + Math.min(1, entry.percentageCompleted / 100) * 0.8
      : 1;
    addSignal(entry, recencyBoost * completionBoost);
  });

  const libValues = Array.isArray(libraryEntries)
    ? libraryEntries
    : libraryEntries && typeof libraryEntries === 'object'
      ? Object.values(libraryEntries)
      : [];
  for (const entry of libValues) {
    const manga = entry?.manga || entry;
    const status = entry?.readingStatus || entry?.status || 'READING';
    const statusMultiplier =
      status === 'READING'
        ? 3.0
        : status === 'COMPLETED'
          ? 2.4
          : status === 'PLAN_TO_READ'
            ? 1.9
            : 1.2;
    addSignal(manga, statusMultiplier);
  }

  if (Array.isArray(interactedSeries)) {
    interactedSeries.slice(0, 25).forEach((item, idx) => {
      addSignal(item, Math.max(0.9, 2.0 - idx * 0.08));
    });
  }

  if (Array.isArray(recentSearches)) {
    recentSearches.slice(0, 10).forEach((term, idx) => {
      if (typeof term !== 'string' || !term.trim()) return;
      addSignal({ title: term.trim() }, Math.max(0.7, 1.5 - idx * 0.1));
    });
  }

  if (activeGenre && ALL_GENRES.includes(activeGenre)) {
    genreWeights.set(activeGenre, (genreWeights.get(activeGenre) || 0) + 4.5);
  }

  if (genreWeights.size === 0) {
    genreWeights.set('Action', 4.0);
    genreWeights.set('Fantasy', 3.5);
    genreWeights.set('Romance', 2.4);
    genreWeights.set('Adventure', 2.0);
    kindWeights.MANHWA = 3;
    kindWeights.MANGA = 2.5;
  }

  const totalGenreWeight = [...genreWeights.values()].reduce((a, b) => a + b, 0) || 1;
  const topGenres = [...genreWeights.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([genre, weight]) => ({
      genre,
      weight: Number(weight.toFixed(2)),
      sharePct: Math.min(99, Math.max(8, Math.round((weight / totalGenreWeight) * 100)))
    }));

  const totalKindWeight = kindWeights.MANGA + kindWeights.MANHWA + kindWeights.MANHUA || 1;
  const manhwaPct = Math.round((kindWeights.MANHWA / totalKindWeight) * 100);
  const mangaPct = Math.round((kindWeights.MANGA / totalKindWeight) * 100);
  const preferredKind =
    kindWeights.MANHWA > kindWeights.MANGA * 1.15
      ? 'MANHWA'
      : kindWeights.MANGA > kindWeights.MANHWA * 1.15
        ? 'MANGA'
        : kindWeights.MANHWA >= kindWeights.MANGA
          ? 'MANHWA'
          : 'MANGA';

  const topGenreNames = topGenres.slice(0, 3).map(g => g.genre);
  const mediumLabel =
    Math.abs(manhwaPct - mangaPct) <= 18
      ? 'Manhwa & Manga'
      : preferredKind === 'MANHWA'
        ? 'Manhwa'
        : 'Manga';

  const totalSignals =
    validHistory.length +
    libValues.length +
    (Array.isArray(interactedSeries) ? interactedSeries.length : 0) +
    (Array.isArray(recentSearches) ? recentSearches.length : 0);

  const anchorSample = anchorTitles[0] || 'Solo Leveling';
  const patternSummary = `Pattern affinity: ${mediumLabel} · ${topGenreNames.join(', ')}${anchorSample ? ` · Inspired by ${anchorSample}` : ''}`;

  return {
    topGenres,
    preferredKind,
    kindBreakdown: {
      manhwaPct,
      mangaPct,
      manhuaPct: Math.max(0, 100 - manhwaPct - mangaPct)
    },
    anchorTitles,
    tokenWeights: Object.fromEntries(tokenWeights.entries()),
    readMangaIds: [...readMangaIds],
    patternSummary,
    totalSignals,
    confidence: Math.min(98, Math.max(76, 74 + Math.min(24, totalSignals * 3)))
  };
}

export function recommendForUser(
  candidates = [],
  pattern = null,
  { selectedGenre = '', excludeIds = [], limit = 16 } = {}
) {
  const effectivePattern = pattern || analyzeUserPattern({ activeGenre: selectedGenre });
  const excludedSet = new Set([
    ...(Array.isArray(excludeIds) ? excludeIds : [...excludeIds]),
    ...(effectivePattern.readMangaIds || [])
  ]);

  const topGenreMap = new Map(
    (effectivePattern.topGenres || []).map((g, idx) => [g.genre, (5 - idx) * 14 + (g.sharePct || 15) * 0.4])
  );
  const anchorSet = new Set(
    (effectivePattern.anchorTitles || []).map(t => String(t).toLowerCase().trim())
  );
  const tokenMap = effectivePattern.tokenWeights || {};

  const seenIds = new Set();
  const seenTitles = new Set();
  const scored = [];
  const genreCounter = new Map();

  for (const raw of Array.isArray(candidates) ? candidates : []) {
    if (!raw || !raw.id || !raw.title) continue;
    if (seenIds.has(raw.id)) continue;
    const normTitle = String(raw.title).toLowerCase().replace(/[^a-z0-9]+/g, '');
    if (!normTitle || seenTitles.has(normTitle)) continue;

    const itemGenres = inferGenresForSeries(raw);
    const itemKind = inferKindForSeries(raw);

    for (const g of itemGenres) {
      genreCounter.set(g, (genreCounter.get(g) || 0) + 1);
    }

    if (selectedGenre) {
      const matchesSelected = itemGenres.some(
        g => g.toLowerCase() === selectedGenre.toLowerCase()
      );
      if (!matchesSelected) continue;
    }

    seenIds.add(raw.id);
    seenTitles.add(normTitle);

    const isAlreadyRead =
      excludedSet.has(raw.id) || anchorSet.has(String(raw.title).toLowerCase().trim());

    let score = 45;
    const matchedGenres = [];
    for (const g of itemGenres) {
      if (topGenreMap.has(g)) {
        score += topGenreMap.get(g);
        matchedGenres.push(g);
      }
    }

    if (selectedGenre && itemGenres.includes(selectedGenre)) {
      score += 28;
      if (!matchedGenres.includes(selectedGenre)) matchedGenres.unshift(selectedGenre);
    }

    if (itemKind === effectivePattern.preferredKind) {
      score += 14;
    } else if (itemKind === 'MANHWA' || itemKind === 'MANGA') {
      score += 7;
    }

    let tokenOverlap = 0;
    for (const token of extractTitleTokens(raw.title)) {
      if (tokenMap[token]) {
        tokenOverlap += Math.min(8, tokenMap[token] * 2);
      }
    }
    score += Math.min(16, tokenOverlap);

    if (raw.coverUrl) score += 8;
    if (raw.latestChapter) score += 5;
    if (isAlreadyRead) score -= 35;

    const matchScore = Math.min(99, Math.max(72, Math.round(score)));
    const reasonGenres = (matchedGenres.length ? matchedGenres : itemGenres).slice(0, 2).join(' & ');
    const anchor = effectivePattern.anchorTitles?.[0];
    const kindName = itemKind === 'MANHWA' ? 'Manhwa' : itemKind === 'MANHUA' ? 'Manhua' : 'Manga';
    const matchReason = anchor
      ? `${matchScore}% Pattern Match · ${kindName} · Fits your ${reasonGenres} taste (${anchor})`
      : `${matchScore}% Pattern Match · ${kindName} · Matches your ${reasonGenres} pattern`;

    scored.push({
      ...raw,
      kind: itemKind,
      genres: itemGenres,
      matchScore,
      matchReason,
      isAlreadyRead
    });
  }

  scored.sort((a, b) => b.matchScore - a.matchScore);

  const unreadFirst = [
    ...scored.filter(x => !x.isAlreadyRead),
    ...scored.filter(x => x.isAlreadyRead)
  ];

  const nextPick = unreadFirst[0] || null;
  const suggestions = unreadFirst.slice(0, Math.max(1, limit));

  return {
    nextPick,
    suggestions,
    availableGenres: ALL_GENRES,
    genreCounts: Object.fromEntries(genreCounter.entries()),
    pattern: effectivePattern
  };
}
