export const GARMENT_COLORS = [
  { name: "White", hex: "#fbfaf7" },
  { name: "Black", hex: "#1b1b1e" },
  { name: "Grey", hex: "#9c9fa3" },
  { name: "Navy blue", hex: "#1f2c4d" },
  { name: "Red", hex: "#b8232b" },
  { name: "Green", hex: "#1f6b47" },
  { name: "Beige", hex: "#dccbb0" },
  { name: "Brown", hex: "#6b4630" },
];

export const INK_COLORS = [
  "#ffffff",
  "#15161a",
  "#00b074",
  "#ec4899",
  "#f5b82e",
  "#e2452f",
  "#2f6fed",
  "#7a4b2a",
];

export const isHex = (value) => /^#[0-9a-f]{6}$/i.test(value);

export function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export const rgbToHex = (rgb) =>
  `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

export function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => (v / 255) ** 2.2);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Ink that stays readable on the given garment color. */
export const contrastInk = (hex) => (luminance(hex) > 0.3 ? "#15161a" : "#ffffff");
