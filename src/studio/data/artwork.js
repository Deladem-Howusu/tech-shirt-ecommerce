/** Original Campus Tees graphics. Each one is a single-color SVG, so it can be re-inked. */
const svg = (viewBox, body) => (color) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewBox}" width="${viewBox.split(" ")[0] * 4}" height="${viewBox.split(" ")[1] * 4}">${body.replaceAll("INK", color)}</svg>`,
  )}`;

const rays = (count, inner, outer) =>
  Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const point = (r) =>
      `${(100 + Math.cos(angle) * r).toFixed(1)} ${(100 + Math.sin(angle) * r).toFixed(1)}`;
    return `<path d="M${point(inner)}L${point(outer)}"/>`;
  }).join("");

const petals = Array.from(
  { length: 8 },
  (_, i) =>
    `<ellipse cx="100" cy="46" rx="21" ry="38" transform="rotate(${i * 45} 100 100)"/>`,
).join("");

export const ARTWORK = [
  { id: "star", name: "Varsity star", ratio: 1, src: svg("200 200", `<g fill="none" stroke="INK" stroke-linejoin="round"><path stroke-width="9" d="M100 14l25 57 62 6-47 41 14 61-54-32-54 32 14-61-47-41 62-6z"/><path fill="INK" stroke="none" d="M100 48l16 36 39 4-30 26 9 38-34-20-34 20 9-38-30-26 39-4z"/></g>`) },
  { id: "bolt", name: "Bolt", ratio: 1, src: svg("200 200", `<path fill="INK" d="M118 8L42 112h46l-14 80 84-112h-50z"/>`) },
  { id: "sun", name: "Sunburst", ratio: 1, src: svg("200 200", `<circle cx="100" cy="100" r="42" fill="INK"/><g stroke="INK" stroke-width="9" stroke-linecap="round">${rays(16, 58, 88)}</g>`) },
  { id: "flower", name: "Smile flower", ratio: 1, src: svg("200 200", `<defs><mask id="m"><rect width="200" height="200" fill="#fff"/><circle cx="100" cy="100" r="37" fill="none" stroke="#000" stroke-width="6"/><circle cx="87" cy="92" r="5" fill="#000"/><circle cx="113" cy="92" r="5" fill="#000"/><path d="M82 107q18 20 36 0" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round"/></mask></defs><g fill="INK" mask="url(#m)">${petals}<circle cx="100" cy="100" r="40"/></g>`) },
  { id: "cap", name: "Graduation cap", ratio: 1.25, src: svg("250 200", `<g fill="INK"><path d="M125 24L10 76l115 52 115-52z"/><path d="M56 112v38c0 16 32 30 69 30s69-14 69-30v-38l-69 31z"/><path d="M222 88h9v56h-9z"/><circle cx="226.500" cy="152" r="11"/></g>`) },
  { id: "code", name: "Code", ratio: 1.4, src: svg("280 200", `<g fill="none" stroke="INK" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"><path d="M82 44L24 100l58 56M198 44l58 56-58 56M162 26l-44 148"/></g>`) },
  { id: "wave", name: "Waves", ratio: 1.6, src: svg("320 200", `<g fill="none" stroke="INK" stroke-width="15" stroke-linecap="round"><path d="M16 50q36-36 72 0t72 0 72 0 72 0M16 100q36-36 72 0t72 0 72 0 72 0M16 150q36-36 72 0t72 0 72 0 72 0"/></g>`) },
  { id: "heart", name: "Heart", ratio: 1, src: svg("200 200", `<path fill="INK" d="M100 178C20 122 14 84 22 58c10-34 56-40 78-6 22-34 68-28 78 6 8 26 2 64-78 120z"/>`) },
  { id: "globe", name: "Globe", ratio: 1, src: svg("200 200", `<g fill="none" stroke="INK" stroke-width="9"><circle cx="100" cy="100" r="82"/><ellipse cx="100" cy="100" rx="38" ry="82"/><path d="M18 100h164M30 58h140M30 142h140"/></g>`) },
  { id: "checker", name: "Checker strip", ratio: 3.2, src: svg("320 100", `<g fill="INK">${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 40}" y="${i % 2 ? 50 : 0}" width="40" height="50"/>`).join("")}</g>`) },
];

export const getArtwork = (id) => ARTWORK.find((art) => art.id === id);
