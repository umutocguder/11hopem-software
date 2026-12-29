// Created by 11Hopem
type Point = [lon: number, lat: number];

/** Addresses stay in Turkish on every language, that is how mail and maps find them. Same city order as `placeValue`. */
export const OFFICES: { at: Point; street: string; city: string; postalCode?: string; map: string }[] = [
  { at: [29.1578, 40.9125], street: 'Cevizli Mah. Cemre Çk. No: 4, DAP Dalga Kule, A162', city: 'Maltepe, İstanbul', postalCode: '34846', map: 'https://www.google.com/maps/search/?api=1&amp;query=DAP%20Dalga%20Kule&amp;query_place_id=ChIJM_-tSwzEyhQR4Yz2iIGNPMY' },
  { at: [32.7947, 39.8933], street: 'İşçi Blokları Mah. 1543. Sk. No: 27/9', city: 'Çankaya, Ankara', map: 'https://maps.app.goo.gl/B2bWJmeQwCKj2jsn9' },
  { at: [32.4986, 37.8603], street: 'Çaybaşı Mah. Baruthane Cad. No: 83/3', city: 'Meram, Konya', map: 'https://maps.app.goo.gl/b7aWEDF1apFejVbk9' },
];

/** Coarse outline of Türkiye, Anatolia then Thrace. Source: Natural Earth 1:110m, public domain. */
const LAND: Point[][] = [
  [[36.91, 41.34], [38.35, 40.95], [39.51, 41.1], [40.37, 41.01], [41.55, 41.54], [42.62, 41.58], [43.58, 41.09], [43.75, 40.74], [43.66, 40.25], [44.4, 40], [44.79, 39.71], [44.11, 39.43], [44.42, 38.28], [44.23, 37.97], [44.77, 37.17], [44.29, 37], [43.94, 37.26], [42.78, 37.39], [42.35, 37.23], [41.21, 37.07], [40.67, 37.09], [39.52, 36.72], [38.7, 36.71], [38.17, 36.9], [37.07, 36.62], [36.74, 36.82], [36.69, 36.26], [36.42, 36.04], [36.15, 35.82], [35.78, 36.27], [36.16, 36.65], [35.55, 36.57], [34.71, 36.8], [34.03, 36.22], [32.51, 36.11], [31.7, 36.64], [30.62, 36.68], [30.39, 36.26], [29.7, 36.14], [28.73, 36.68], [27.64, 36.66], [27.05, 37.65], [26.32, 38.21], [26.8, 38.99], [26.17, 39.46], [27.28, 40.42], [28.82, 40.46], [29.24, 41.22], [31.15, 41.09], [32.35, 41.74], [33.51, 42.02], [35.17, 42.04]],
  [[27.19, 40.69], [26.36, 40.15], [26.04, 40.62], [26.06, 40.82], [26.29, 40.94], [26.6, 41.56], [26.12, 41.83], [27.14, 42.14], [28, 42.01], [28.12, 41.62], [28.99, 41.3], [28.81, 41.05], [27.62, 41]],
];
const x = (lon: number) => Math.round((lon - 25.7) * 54);
const y = (lat: number) => Math.round((42.4 - lat) * 70);

/** The country drawn from upright bars, like the letters of the logo. */
function bars() {
  const all: number[][] = [];
  for (let lon = 26.2; lon < 44.8; lon += 1 / 3) {
    for (const ring of LAND) {
      const cuts = ring.flatMap(([a, b], i) => {
        const [c, e] = ring[(i + 1) % ring.length];
        return a > lon === c > lon ? [] : [b + ((lon - a) / (c - a)) * (e - b)];
      }).sort((p, q) => q - p);
      for (let i = 0; i < cuts.length; i += 2) {
        if (cuts[i] - cuts[i + 1] > 0.25) all.push([x(lon) - 6, y(cuts[i]), y(cuts[i + 1])]);
      }
    }
  }
  return all;
}
/** Left edge, top and bottom of each bar, and the place of each office. The home page draws them with points of light. */
export const BARS = bars();
export const CITIES = OFFICES.map(({ at }) => [x(at[0]), y(at[1])]);

/** The list beside it carries the same links, so screen readers and the Tab key skip the drawing. */
export const officeMap = (cities: string[]) => `<svg class="map" viewBox="0 0 1050 480" aria-hidden="true"><path class="land" d="${BARS.map(([left, top, bottom]) => `M${left} ${top}h12V${bottom}h-12Z`).join('')}"/>${OFFICES.map(({ at, map }, i) =>
  `<a href="${map}" target="_blank" rel="noopener noreferrer" tabindex="-1" transform="translate(${x(at[0])} ${y(at[1])})"><path fill-rule="evenodd" d="M0 0C-8-16-24-28-24-46a24 24 0 0 1 48 0C24-28 8-16 0 0ZM0-36a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"/><text y="38" text-anchor="middle">${cities[i]}</text></a>`).join('')}</svg>`;
