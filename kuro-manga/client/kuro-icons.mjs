// High-precision 0ms SVG icon renderer for KURO web & native-web views.
// Guarantees instant, zero-lag vector icon rendering across all screens without font-loading stalls.

const IONICONS_FONT_URL = '/assets/vendor/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf';
const CINEMA_FONT_URL = '/assets/assets/fonts/CinemaDisplay.da0af4e9427ac8ddcac1a4eb0fb06f69.ttf';

export function ensureIoniconsFontInjected() {
  if (typeof document === 'undefined' || !document.head) return;
  if (document.getElementById('kuro-ionicons-font-face')) return;
  const style = document.createElement('style');
  style.id = 'kuro-ionicons-font-face';
  style.textContent =
    `@font-face { font-family: "ionicons"; src: url("${IONICONS_FONT_URL}") format("truetype"); font-weight: normal; font-style: normal; font-display: block; }\n` +
    `@font-face { font-family: "CinemaDisplay"; src: url("${CINEMA_FONT_URL}") format("truetype"); font-weight: normal; font-style: normal; font-display: block; }`;
  document.head.appendChild(style);
}

const SVG_PATHS = {
  'person-circle-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9.25', stroke: 'currentColor', strokeWidth: '1.75', fill: 'none' }),
    h('circle', { key: 'h', cx: '12', cy: '9.5', r: '3.1', stroke: 'currentColor', strokeWidth: '1.75', fill: 'none' }),
    h('path', { key: 'b', d: 'M6.5 18.4c1.35-2.3 3.3-3.4 5.5-3.4s4.15 1.1 5.5 3.4', stroke: 'currentColor', strokeWidth: '1.75', strokeLinecap: 'round', fill: 'none' })
  ],
  'person-outline': (h) => [
    h('circle', { key: 'h', cx: '12', cy: '8', r: '4', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'b', d: 'M4.5 20c1.6-3.8 4.3-5.5 7.5-5.5s5.9 1.7 7.5 5.5', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' })
  ],
  'search-outline': (h) => [
    h('circle', { key: 'c', cx: '10.5', cy: '10.5', r: '6.8', stroke: 'currentColor', strokeWidth: '1.9', fill: 'none' }),
    h('path', { key: 'l', d: 'M15.6 15.6L20.2 20.2', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', fill: 'none' })
  ],
  'search': (h) => [
    h('circle', { key: 'c', cx: '10.5', cy: '10.5', r: '6.8', stroke: 'currentColor', strokeWidth: '2.2', fill: 'none' }),
    h('path', { key: 'l', d: 'M15.6 15.6L20.2 20.2', stroke: 'currentColor', strokeWidth: '2.3', strokeLinecap: 'round', fill: 'none' })
  ],
  'home-outline': (h) => [
    h('path', { key: 'p1', d: 'M3.5 10.5L12 3.5l8.5 7', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 'p2', d: 'M5.5 9.2V19.5a1 1 0 001 1h3.75v-5.25h3.5V20.5H17.5a1 1 0 001-1V9.2', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'compass-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('polygon', { key: 'p', points: '15.8,8.2 13.6,13.6 8.2,15.8 10.4,10.4', stroke: 'currentColor', strokeWidth: '1.7', strokeLinejoin: 'round', fill: 'none' })
  ],
  'albums-outline': (h) => [
    h('rect', { key: 'r', x: '3.5', y: '7.5', width: '17', height: '12.5', rx: '2', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'l1', d: 'M6 5h12', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round' }),
    h('path', { key: 'l2', d: 'M8 2.8h8', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round' })
  ],
  'options-outline': (h) => [
    h('path', { key: 'l1', d: 'M4 7h16M4 12h16M4 17h16', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round' }),
    h('circle', { key: 'c1', cx: '9', cy: '7', r: '2.1', fill: '#18181B', stroke: 'currentColor', strokeWidth: '1.8' }),
    h('circle', { key: 'c2', cx: '15', cy: '12', r: '2.1', fill: '#18181B', stroke: 'currentColor', strokeWidth: '1.8' }),
    h('circle', { key: 'c3', cx: '10', cy: '17', r: '2.1', fill: '#18181B', stroke: 'currentColor', strokeWidth: '1.8' })
  ],
  'filter-outline': (h) => [
    h('path', { key: 'f', d: 'M3.5 6h17M6.5 12h11M10 18h4', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round' })
  ],
  'sparkles-outline': (h) => [
    h('path', { key: 's1', d: 'M12 3l1.9 4.8L18.7 9.7l-4.8 1.9L12 16.4l-1.9-4.8L5.3 9.7l4.8-1.9L12 3z', stroke: 'currentColor', strokeWidth: '1.75', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 's2', d: 'M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z', stroke: 'currentColor', strokeWidth: '1.5', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 's3', d: 'M5.5 16l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5z', stroke: 'currentColor', strokeWidth: '1.5', strokeLinejoin: 'round', fill: 'none' })
  ],
  'flash-outline': (h) => [
    h('path', { key: 'f', d: 'M13.2 2.8L5.2 13.2h5.8l-1 8 8.8-10.4H13l.2-8z', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', strokeLinecap: 'round', fill: 'none' })
  ],
  'flash': (h) => [
    h('path', { key: 'f', d: 'M13.2 2.8L5.2 13.2h5.8l-1 8 8.8-10.4H13l.2-8z', fill: 'currentColor' })
  ],
  'flame-outline': (h) => [
    h('path', { key: 'f', d: 'M12 2.8c2.4 3.2 6 6.2 6 10.6a6 6 0 01-12 0c0-2.6 1.3-4.9 3.1-6.8.3 1.7 1.2 2.7 2.4 3.2-.4-2.3.4-4.8 2.5-7z', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', strokeLinecap: 'round', fill: 'none' })
  ],
  'planet-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '6.2', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('ellipse', { key: 'e', cx: '12', cy: '12', rx: '10.5', ry: '3.6', transform: 'rotate(-28 12 12)', stroke: 'currentColor', strokeWidth: '1.7', fill: 'none' })
  ],
  'heart-outline': (h) => [
    h('path', { key: 'h', d: 'M12 20.2s-7.5-4.6-7.5-10.2A4.4 4.4 0 0112 6.8a4.4 4.4 0 017.5 3.2c0 5.6-7.5 10.2-7.5 10.2z', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', fill: 'none' })
  ],
  'heart': (h) => [
    h('path', { key: 'h', d: 'M12 20.2s-7.5-4.6-7.5-10.2A4.4 4.4 0 0112 6.8a4.4 4.4 0 017.5 3.2c0 5.6-7.5 10.2-7.5 10.2z', fill: 'currentColor' })
  ],
  'star-outline': (h) => [
    h('polygon', { key: 's', points: '12,3.2 14.7,8.7 20.8,9.6 16.4,13.9 17.4,20 12,17.1 6.6,20 7.6,13.9 3.2,9.6 9.3,8.7', stroke: 'currentColor', strokeWidth: '1.75', strokeLinejoin: 'round', fill: 'none' })
  ],
  'star': (h) => [
    h('polygon', { key: 's', points: '12,3.2 14.7,8.7 20.8,9.6 16.4,13.9 17.4,20 12,17.1 6.6,20 7.6,13.9 3.2,9.6 9.3,8.7', fill: 'currentColor' })
  ],
  'cafe-outline': (h) => [
    h('path', { key: 'p1', d: 'M4.5 7.5h11.5v6.2a4.8 4.8 0 01-4.8 4.8H9.3a4.8 4.8 0 01-4.8-4.8V7.5z', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 'p2', d: 'M16 8.5h2a2.5 2.5 0 010 5h-2', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' }),
    h('path', { key: 'p3', d: 'M3.5 20.5h13.5', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round' })
  ],
  'arrow-forward': (h) => [
    h('path', { key: 'a', d: 'M4.5 12h15M13.5 6l6 6-6 6', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'arrow-back': (h) => [
    h('path', { key: 'a', d: 'M19.5 12h-15M10.5 6l-6 6 6 6', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'arrow-up-outline': (h) => [
    h('path', { key: 'a', d: 'M12 19.5v-15M6 10.5l6-6 6 6', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'arrow-down-outline': (h) => [
    h('path', { key: 'a', d: 'M12 4.5v15M6 13.5l6 6 6-6', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'arrow-down-circle-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'a', d: 'M12 8v8M8.5 12.5L12 16l3.5-3.5', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'reorder-four-outline': (h) => [
    h('path', { key: 'r', d: 'M4 6.5h16M4 10.2h16M4 13.8h16M4 17.5h16', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round' })
  ],
  'list-outline': (h) => [
    h('path', { key: 'l', d: 'M8 6.5h12M8 12h12M8 17.5h12M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round' })
  ],
  'play': (h) => [
    h('polygon', { key: 'p', points: '6.5,4.2 19.5,12 6.5,19.8', fill: 'currentColor' })
  ],
  'play-outline': (h) => [
    h('polygon', { key: 'p', points: '6.5,4.2 19.5,12 6.5,19.8', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', fill: 'none' })
  ],
  'pause-outline': (h) => [
    h('path', { key: 'p', d: 'M8.5 5.5v13M15.5 5.5v13', stroke: 'currentColor', strokeWidth: '2.2', strokeLinecap: 'round' })
  ],
  'play-skip-back': (h) => [
    h('polygon', { key: 'p', points: '18.5,5 8.5,12 18.5,19', fill: 'currentColor' }),
    h('path', { key: 'l', d: 'M6 5.5v13', stroke: 'currentColor', strokeWidth: '2.2', strokeLinecap: 'round' })
  ],
  'play-skip-forward': (h) => [
    h('polygon', { key: 'p', points: '5.5,5 15.5,12 5.5,19', fill: 'currentColor' }),
    h('path', { key: 'l', d: 'M18 5.5v13', stroke: 'currentColor', strokeWidth: '2.2', strokeLinecap: 'round' })
  ],
  'book-outline': (h) => [
    h('path', { key: 'b1', d: 'M3.5 5.5A2.5 2.5 0 016 3h4.5a1.5 1.5 0 011.5 1.5v15a1.5 1.5 0 00-1.5-1.5H6a2.5 2.5 0 00-2.5 2.5v-15z', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 'b2', d: 'M20.5 5.5A2.5 2.5 0 0018 3h-4.5A1.5 1.5 0 0012 4.5v15a1.5 1.5 0 011.5-1.5H18a2.5 2.5 0 012.5 2.5v-15z', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', fill: 'none' })
  ],
  'book': (h) => [
    h('path', { key: 'b', d: 'M3.5 5.5A2.5 2.5 0 016 3h4.5a1.5 1.5 0 011.5 1.5v15a1.5 1.5 0 00-1.5-1.5H6a2.5 2.5 0 00-2.5 2.5v-15zm17 0A2.5 2.5 0 0018 3h-4.5A1.5 1.5 0 0012 4.5v15a1.5 1.5 0 011.5-1.5H18a2.5 2.5 0 012.5 2.5v-15z', fill: 'currentColor' })
  ],
  'bookmark-outline': (h) => [
    h('path', { key: 'b', d: 'M6 4.2A1.7 1.7 0 017.7 2.5h8.6A1.7 1.7 0 0118 4.2v16.6l-6-4.1-6 4.1V4.2z', stroke: 'currentColor', strokeWidth: '1.85', strokeLinejoin: 'round', fill: 'none' })
  ],
  'bookmark': (h) => [
    h('path', { key: 'b', d: 'M6 4.2A1.7 1.7 0 017.7 2.5h8.6A1.7 1.7 0 0118 4.2v16.6l-6-4.1-6 4.1V4.2z', fill: 'currentColor' })
  ],
  'bookmarks-outline': (h) => [
    h('path', { key: 'b1', d: 'M5.5 6.5A1.5 1.5 0 017 5h7.5A1.5 1.5 0 0116 6.5v14l-5.25-3.6L5.5 20.5v-14z', stroke: 'currentColor', strokeWidth: '1.75', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 'b2', d: 'M9 3h8a1.5 1.5 0 011.5 1.5v13', stroke: 'currentColor', strokeWidth: '1.75', strokeLinecap: 'round', fill: 'none' })
  ],
  'bookmarks': (h) => [
    h('path', { key: 'b1', d: 'M5.5 6.5A1.5 1.5 0 017 5h7.5A1.5 1.5 0 0116 6.5v14l-5.25-3.6L5.5 20.5v-14z', fill: 'currentColor' }),
    h('path', { key: 'b2', d: 'M9 3h8a1.5 1.5 0 011.5 1.5v13', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' })
  ],
  'checkmark': (h) => [
    h('path', { key: 'c', d: 'M4.5 12.5l5 5 10-11', stroke: 'currentColor', strokeWidth: '2.2', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'checkmark-circle': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9.2', fill: 'currentColor' }),
    h('path', { key: 'k', d: 'M8 12.3l2.7 2.7 5.5-6', stroke: '#0C0B09', strokeWidth: '2.1', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'checkmark-circle-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'k', d: 'M8 12.3l2.7 2.7 5.5-6', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'checkmark-done-outline': (h) => [
    h('path', { key: 'c1', d: 'M2.8 12.5l4.2 4.2 8.5-9.2', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 'c2', d: 'M9.5 16.7l2.5 2.5 9.2-10', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'checkmark-done': (h) => [
    h('path', { key: 'c1', d: 'M2.8 12.5l4.2 4.2 8.5-9.2M9.5 16.7l2.5 2.5 9.2-10', stroke: 'currentColor', strokeWidth: '2.1', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'chevron-back': (h) => [
    h('path', { key: 'c', d: 'M15 5l-7 7 7 7', stroke: 'currentColor', strokeWidth: '2.1', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'chevron-forward': (h) => [
    h('path', { key: 'c', d: 'M9 5l7 7-7 7', stroke: 'currentColor', strokeWidth: '2.1', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'chevron-down': (h) => [
    h('path', { key: 'c', d: 'M5 9l7 7 7-7', stroke: 'currentColor', strokeWidth: '2.1', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'chevron-up': (h) => [
    h('path', { key: 'c', d: 'M5 15l7-7 7 7', stroke: 'currentColor', strokeWidth: '2.1', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'close': (h) => [
    h('path', { key: 'x', d: 'M6 6l12 12M18 6L6 18', stroke: 'currentColor', strokeWidth: '2.1', strokeLinecap: 'round' })
  ],
  'close-circle': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9', fill: 'currentColor', fillOpacity: '0.22', stroke: 'currentColor', strokeWidth: '1.6' }),
    h('path', { key: 'x', d: 'M9 9l6 6M15 9l-6 6', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round' })
  ],
  'cloud-offline-outline': (h) => [
    h('path', { key: 'c', d: 'M4 4l16 16M6.5 18h11a4 4 0 001.2-7.8A5.5 5.5 0 008.2 7.5M5.2 9.8A4.2 4.2 0 006.5 18', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'color-palette-outline': (h) => [
    h('path', { key: 'p', d: 'M12 3a9 9 0 00-9 9c0 4.97 4.03 9 9 9 1.4 0 2.5-1.1 2.5-2.5 0-.6-.2-1.2-.6-1.6-.35-.4-.55-.9-.55-1.4 0-1.4 1.1-2.5 2.5-2.5H17a4 4 0 004-4c0-3.87-4.03-6-9-6z', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('circle', { key: 'c1', cx: '8', cy: '10', r: '1.2', fill: 'currentColor' }),
    h('circle', { key: 'c2', cx: '12', cy: '7.5', r: '1.2', fill: 'currentColor' }),
    h('circle', { key: 'c3', cx: '16', cy: '10', r: '1.2', fill: 'currentColor' })
  ],
  'download-outline': (h) => [
    h('path', { key: 'd1', d: 'M12 3.5v11.5M8 11.5l4 4 4-4', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 'd2', d: 'M4.5 15.5v3a1.5 1.5 0 001.5 1.5h12a1.5 1.5 0 001.5-1.5v-3', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', fill: 'none' })
  ],
  'ellipse-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '8.5', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' })
  ],
  'eye-outline': (h) => [
    h('path', { key: 'e', d: 'M2.2 12S5.8 5.5 12 5.5 21.8 12 21.8 12 18.2 18.5 12 18.5 2.2 12 2.2 12z', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('circle', { key: 'c', cx: '12', cy: '12', r: '3', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' })
  ],
  'eye-off-outline': (h) => [
    h('path', { key: 'e', d: 'M3.5 3.5l17 17M9.9 5.8A9.8 9.8 0 0112 5.5c6.2 0 9.8 6.5 9.8 6.5a16.8 16.8 0 01-3.2 4.2M6.2 8.2A16.5 16.5 0 002.2 12s3.6 6.5 9.8 6.5c1.8 0 3.4-.5 4.8-1.3', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' })
  ],
  'folder-outline': (h) => [
    h('path', { key: 'f', d: 'M3.5 6.5A1.5 1.5 0 015 5h4.2l2 2.2H19A1.5 1.5 0 0120.5 8.7v9.8A1.5 1.5 0 0119 20H5a1.5 1.5 0 01-1.5-1.5v-12z', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', fill: 'none' })
  ],
  'folder-open-outline': (h) => [
    h('path', { key: 'f', d: 'M3.5 18.5V6.5A1.5 1.5 0 015 5h4.2l2 2.2H19A1.5 1.5 0 0120.5 8.7v1.8M3.5 18.5l2.2-8h15.3l-2.2 8H3.5z', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', fill: 'none' })
  ],
  'git-network-outline': (h) => [
    h('circle', { key: 'c1', cx: '6.5', cy: '6', r: '2.3', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('circle', { key: 'c2', cx: '17.5', cy: '6', r: '2.3', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('circle', { key: 'c3', cx: '12', cy: '18.5', r: '2.3', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'p', d: 'M6.5 8.3v1.7a3 3 0 003 3h5a3 3 0 003-3V8.3M12 13v3.2', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' })
  ],
  'globe-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('ellipse', { key: 'e', cx: '12', cy: '12', rx: '4.2', ry: '9', stroke: 'currentColor', strokeWidth: '1.7', fill: 'none' }),
    h('path', { key: 'l', d: 'M3.5 12h17', stroke: 'currentColor', strokeWidth: '1.7' })
  ],
  'grid-outline': (h) => [
    h('rect', { key: 'r1', x: '3.5', y: '3.5', width: '7', height: '7', rx: '1.5', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('rect', { key: 'r2', x: '13.5', y: '3.5', width: '7', height: '7', rx: '1.5', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('rect', { key: 'r3', x: '3.5', y: '13.5', width: '7', height: '7', rx: '1.5', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('rect', { key: 'r4', x: '13.5', y: '13.5', width: '7', height: '7', rx: '1.5', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' })
  ],
  'information-circle-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'i', d: 'M12 11v5.5M12 8h.01', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round' })
  ],
  'layers-outline': (h) => [
    h('polygon', { key: 'p1', points: '12,3.5 21,8.2 12,12.9 3,8.2', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 'p2', d: 'M3 12.5l9 4.7 9-4.7', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 'p3', d: 'M3 16.5l9 4.7 9-4.7', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'library-outline': (h) => [
    h('rect', { key: 'r1', x: '3.5', y: '4.5', width: '3.8', height: '15', rx: '1', stroke: 'currentColor', strokeWidth: '1.75', fill: 'none' }),
    h('rect', { key: 'r2', x: '9.2', y: '4.5', width: '3.8', height: '15', rx: '1', stroke: 'currentColor', strokeWidth: '1.75', fill: 'none' }),
    h('path', { key: 'r3', d: 'M15.2 5.2l3.5-.8 2.2 14.6-3.5.8-2.2-14.6z', stroke: 'currentColor', strokeWidth: '1.75', strokeLinejoin: 'round', fill: 'none' })
  ],
  'library': (h) => [
    h('rect', { key: 'r1', x: '3.5', y: '4.5', width: '3.8', height: '15', rx: '1', fill: 'currentColor' }),
    h('rect', { key: 'r2', x: '9.2', y: '4.5', width: '3.8', height: '15', rx: '1', fill: 'currentColor' }),
    h('path', { key: 'r3', d: 'M15.2 5.2l3.5-.8 2.2 14.6-3.5.8-2.2-14.6z', fill: 'currentColor' })
  ],
  'link-outline': (h) => [
    h('path', { key: 'l', d: 'M10 13a4.5 4.5 0 006.36 0l2.83-2.83a4.5 4.5 0 00-6.36-6.36L11 5.6M14 11a4.5 4.5 0 00-6.36 0l-2.83 2.83a4.5 4.5 0 006.36 6.36L13 18.4', stroke: 'currentColor', strokeWidth: '1.85', strokeLinecap: 'round', fill: 'none' })
  ],
  'link': (h) => [
    h('path', { key: 'l', d: 'M10 13a4.5 4.5 0 006.36 0l2.83-2.83a4.5 4.5 0 00-6.36-6.36L11 5.6M14 11a4.5 4.5 0 00-6.36 0l-2.83 2.83a4.5 4.5 0 006.36 6.36L13 18.4', stroke: 'currentColor', strokeWidth: '2.1', strokeLinecap: 'round', fill: 'none' })
  ],
  'lock-closed-outline': (h) => [
    h('rect', { key: 'r', x: '5', y: '10.5', width: '14', height: '10', rx: '2', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'p', d: 'M8 10.5V7a4 4 0 018 0v3.5', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' })
  ],
  'lock-open-outline': (h) => [
    h('rect', { key: 'r', x: '5', y: '10.5', width: '14', height: '10', rx: '2', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'p', d: 'M8 10.5V7a4 4 0 017.5-1.8', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' })
  ],
  'open-outline': (h) => [
    h('path', { key: 'p1', d: 'M18 13.5v5A1.5 1.5 0 0116.5 20h-11A1.5 1.5 0 014 18.5v-11A1.5 1.5 0 015.5 6h5', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' }),
    h('path', { key: 'p2', d: 'M14.5 4H20v5.5M10.5 13.5L20 4', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'open': (h) => [
    h('path', { key: 'p1', d: 'M18 13.5v5A1.5 1.5 0 0116.5 20h-11A1.5 1.5 0 014 18.5v-11A1.5 1.5 0 015.5 6h5M14.5 4H20v5.5M10.5 13.5L20 4', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'refresh': (h) => [
    h('path', { key: 'r', d: 'M20 11a8 8 0 10-2.1 5.4M20 4v7h-7', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'refresh-outline': (h) => [
    h('path', { key: 'r', d: 'M20 11a8 8 0 10-2.1 5.4M20 4v7h-7', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'remove': (h) => [
    h('path', { key: 'r', d: 'M5 12h14', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round' })
  ],
  'add': (h) => [
    h('path', { key: 'a', d: 'M12 5v14M5 12h14', stroke: 'currentColor', strokeWidth: '2.1', strokeLinecap: 'round' })
  ],
  'add-circle-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'a', d: 'M12 8v8M8 12h8', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round' })
  ],
  'alert-circle-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'a', d: 'M12 7.5v5.5M12 16.2h.01', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round' })
  ],
  'shield-checkmark-outline': (h) => [
    h('path', { key: 's', d: 'M12 3l7.5 3v5.5c0 4.8-3.2 8.7-7.5 10-4.3-1.3-7.5-5.2-7.5-10V6L12 3z', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 'c', d: 'M8.8 12.2l2.2 2.2 4.4-4.6', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'swap-vertical': (h) => [
    h('path', { key: 's', d: 'M7.5 4v16M4 7.5L7.5 4 11 7.5M16.5 20V4M13 16.5l3.5 3.5 3.5-3.5', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'time-outline': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '9', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 't', d: 'M12 7v5.2l3.5 2', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'trash-outline': (h) => [
    h('path', { key: 't1', d: 'M4.5 6.5h15M9.5 6.5V4.5a1 1 0 011-1h3a1 1 0 011 1v2', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' }),
    h('path', { key: 't2', d: 'M6.5 6.5l.8 12.5a1.5 1.5 0 001.5 1.5h6.4a1.5 1.5 0 001.5-1.5l.8-12.5', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round', fill: 'none' }),
    h('path', { key: 't3', d: 'M10 10.5v6M14 10.5v6', stroke: 'currentColor', strokeWidth: '1.6', strokeLinecap: 'round' })
  ],
  'wifi-outline': (h) => [
    h('path', { key: 'w1', d: 'M2.5 9a13.5 13.5 0 0119 0', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' }),
    h('path', { key: 'w2', d: 'M5.8 12.5a9 9 0 0112.4 0', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' }),
    h('path', { key: 'w3', d: 'M9.2 16a4.5 4.5 0 015.6 0', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' }),
    h('circle', { key: 'c', cx: '12', cy: '19', r: '1.3', fill: 'currentColor' })
  ],
  'code': (h) => [
    h('path', { key: 'c', d: 'M8 7l-5 5 5 5M16 7l5 5-5 5', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'settings': (h) => [
    h('circle', { key: 'c', cx: '12', cy: '12', r: '3.2', stroke: 'currentColor', strokeWidth: '1.9', fill: 'none' }),
    h('path', { key: 'p', d: 'M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z', stroke: 'currentColor', strokeWidth: '1.7', fill: 'none' })
  ],
  'mail-outline': (h) => [
    h('rect', { key: 'r', x: '3', y: '5.5', width: '18', height: '13', rx: '2', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'p', d: 'M3.5 7l8.5 6 8.5-6', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'key-outline': (h) => [
    h('circle', { key: 'c', cx: '7.5', cy: '14.5', r: '4', stroke: 'currentColor', strokeWidth: '1.8', fill: 'none' }),
    h('path', { key: 'p', d: 'M10.5 11.5L19 3m-2 2l3 3m-5.5-.5l2.5 2.5', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ],
  'log-out-outline': (h) => [
    h('path', { key: 'p1', d: 'M10 17v2a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 013 19V5a1.5 1.5 0 011.5-1.5h4A1.5 1.5 0 0110 5v2', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', fill: 'none' }),
    h('path', { key: 'p2', d: 'M15 8l5 4-5 4M8.5 12H20', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' })
  ]
};

const DEFAULT_FALLBACK_SVG = (h) => [
  h('circle', { key: 'c', cx: '12', cy: '12', r: '8.5', stroke: 'currentColor', strokeWidth: '1.75', fill: 'none' }),
  h('circle', { key: 'd', cx: '12', cy: '12', r: '2.2', fill: 'currentColor' })
];

function resolveSvgRenderer(name) {
  if (!name || typeof name !== 'string') return DEFAULT_FALLBACK_SVG;
  if (SVG_PATHS[name]) return SVG_PATHS[name];
  const base = name.replace(/-(?:outline|sharp)$/, '');
  if (SVG_PATHS[base + '-outline']) return SVG_PATHS[base + '-outline'];
  if (SVG_PATHS[base]) return SVG_PATHS[base];
  return DEFAULT_FALLBACK_SVG;
}

function flattenStyle(style) {
  if (!style) return {};
  if (Array.isArray(style)) return Object.assign({}, ...style.map(flattenStyle));
  if (typeof style === 'object') return style;
  return {};
}

function resolveTransform(transform) {
  if (!Array.isArray(transform)) return typeof transform === 'string' ? transform : undefined;
  const parts = [];
  for (const item of transform) {
    if (!item || typeof item !== 'object') continue;
    for (const [k, v] of Object.entries(item)) {
      if (typeof v === 'number' && k.startsWith('translate')) parts.push(`${k}(${v}px)`);
      else parts.push(`${k}(${v})`);
    }
  }
  return parts.length ? parts.join(' ') : undefined;
}

export function createKuroIonicons(React, OrigIonicons) {
  ensureIoniconsFontInjected();
  const h = React.createElement;
  const glyphMap = OrigIonicons?.glyphMap || OrigIonicons?.getRawGlyphMap?.() || {};

  const KuroIonicons = React.forwardRef(function KuroIonicons(props, ref) {
    const { name, size = 20, color = '#F4EFE6', style, ...rest } = props || {};
    const flat = flattenStyle(style);
    const cssTransform = resolveTransform(flat.transform);
    const renderer = resolveSvgRenderer(name);

    const wrapperStyle = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: size + 'px',
      height: size + 'px',
      color: color || flat.color || '#F4EFE6',
      flexShrink: 0,
      lineHeight: 1,
      userSelect: 'none',
      ...(flat.marginTop !== undefined ? { marginTop: flat.marginTop } : {}),
      ...(flat.marginBottom !== undefined ? { marginBottom: flat.marginBottom } : {}),
      ...(flat.marginLeft !== undefined ? { marginLeft: flat.marginLeft } : {}),
      ...(flat.marginRight !== undefined ? { marginRight: flat.marginRight } : {}),
      ...(flat.position ? { position: flat.position } : {}),
      ...(flat.top !== undefined ? { top: flat.top } : {}),
      ...(flat.right !== undefined ? { right: flat.right } : {}),
      ...(flat.bottom !== undefined ? { bottom: flat.bottom } : {}),
      ...(flat.left !== undefined ? { left: flat.left } : {}),
      ...(flat.opacity !== undefined ? { opacity: flat.opacity } : {}),
      ...(cssTransform ? { transform: cssTransform } : {})
    };

    return h('span', {
      ref,
      'data-icon': name || 'icon',
      'aria-hidden': rest['aria-label'] ? undefined : 'true',
      'aria-label': rest['aria-label'],
      style: wrapperStyle
    }, h('svg', {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      xmlns: 'http://www.w3.org/2000/svg',
      style: { display: 'block', width: size + 'px', height: size + 'px' }
    }, ...renderer(h)));
  });

  KuroIonicons.displayName = 'Ionicons';
  KuroIonicons.glyphMap = glyphMap;
  KuroIonicons.getRawGlyphMap = () => glyphMap;
  KuroIonicons.getFontFamily = () => 'ionicons';
  KuroIonicons.loadFont = () => {
    ensureIoniconsFontInjected();
    return Promise.resolve();
  };
  KuroIonicons.hasIcon = (n) => Boolean(SVG_PATHS[n] || Object.prototype.hasOwnProperty.call(glyphMap, n));
  if (OrigIonicons?.Button) KuroIonicons.Button = OrigIonicons.Button;

  return KuroIonicons;
}
