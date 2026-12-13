/**
 * hed-it-Logo als reiner SVG-Text, z. B. für Vorschaubilder (next/og), App-Icon und Download-Dateien.
 * Geometrie identisch zu src/components/brand/Logo.tsx.
 */

const STOPS = [
  ["0", "#2997ff"],
  ["0.38", "#6f6bff"],
  ["0.68", "#b45cff"],
  ["1", "#ff6a8d"],
] as const;

const LETTERS = {
  h: "M0 0h5.2v9.4h8.6V0H19v24h-5.2v-9.4H5.2V24H0z",
  e: "M23 0h15v5.2h-9.8v4.2h8.6v5.2h-8.6v4.2H38V24H23z",
  d: "M42 0h9a12 12 0 0 1 0 24h-9zM47.2 5.2v13.6H51a6.8 6.8 0 0 0 0-13.6z",
  i: "M105 0h5.2v24H105z",
  t: "M113 0h19v5.2h-6.9V24h-5.2V5.2H113z",
};

const grad = (id: string, x1: number, x2: number) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="0" x2="${x2}" y2="0">${STOPS.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;

const arrow = (paint: string, stroke = 3.2) =>
  `<g fill="none" stroke="${paint}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5L15 16L4 27"/><path d="M12 2L19 9"/><path d="M12 30L19 23"/><path d="M3 16H44"/><path d="M35 7L44 16L35 25"/><circle cx="20.6" cy="10.6" r="2.6" fill="${paint}" stroke="none"/><circle cx="20.6" cy="21.4" r="2.6" fill="${paint}" stroke="none"/></g>`;

/** Wortmarke «HED»IT» (Buchstaben in `text`-Farbe, Pfeil und «IT» im Verlauf). */
export function wordmarkSvg({ text = "#1d1d1f", width, height }: { text?: string; width?: number; height?: number } = {}) {
  const size = width || height ? ` width="${width ?? Math.round(((height ?? 26) * 134) / 26)}" height="${height ?? Math.round(((width ?? 134) * 26) / 134)}"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 134 26"${size}><defs>${grad("w", 66, 132)}${grad("a", 2, 46)}</defs><g fill="${text}"><path d="${LETTERS.h}"/><path d="${LETTERS.e}"/><path d="${LETTERS.d}" fill-rule="evenodd"/></g><g transform="translate(66 0) scale(0.75)">${arrow("url(#a)")}</g><g fill="url(#w)"><path d="${LETTERS.i}"/><path d="${LETTERS.t}"/></g></svg>`;
}

/** Zeichen allein: Pfeil im Markenverlauf. */
export function markSvg(size?: number) {
  const s = size ? ` width="${size}" height="${Math.round((size * 34) / 50)}"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 50 34"${s}><defs>${grad("a", 2, 46)}</defs>${arrow("url(#a)")}</svg>`;
}

/** App-Icon: weisser Pfeil auf Verlaufsfläche (Favicon, Startbildschirm). */
export function tileSvg(size?: number, radius = 10) {
  const s = size ? ` width="${size}" height="${size}"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"${s}><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">${STOPS.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect width="40" height="40" rx="${radius}" fill="url(#g)"/><g transform="translate(5.9 10.4) scale(0.6)" fill="none" stroke="#fff" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5L15 16L4 27"/><path d="M3 16H44"/><path d="M35 7L44 16L35 25"/></g></svg>`;
}

export const svgDataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
