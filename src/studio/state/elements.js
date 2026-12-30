import { getArtwork } from "../data/artwork";
import { contrastInk } from "../data/colors";
import { getGarment, getPlacement } from "../data/garments";
import { elementSize } from "../engine/artwork";

export const createId = () => crypto.randomUUID?.() ?? `el-${Date.now()}-${Math.random()}`;

const base = { rotation: 0, opacity: 1, hidden: false };

export const createText = (design, preset = {}) => ({
  ...base,
  id: createId(),
  type: "text",
  text: preset.text ?? "Your text",
  font: preset.font ?? "Poppins",
  size: preset.size ?? 60,
  bold: preset.bold ?? true,
  italic: false,
  align: "center",
  color: contrastInk(design.color.hex),
});

export function createArtwork(design, assetId) {
  const art = getArtwork(assetId);
  return {
    ...base,
    id: createId(),
    type: "image",
    assetId,
    name: art.name,
    color: contrastInk(design.color.hex),
    width: 240,
    height: 240 / art.ratio,
  };
}

export const createImage = ({ src, name, width, height }) => ({
  ...base,
  id: createId(),
  type: "image",
  src,
  name,
  width: 300,
  height: (300 * height) / width,
});

/** Returns the size change for scaling an element by a factor. */
export function scaled(element, factor) {
  if (element.type === "text")
    return { size: Math.min(400, Math.max(12, element.size * factor)) };
  const safe = Math.min(1100 / element.width, Math.max(24 / element.width, factor));
  return { width: element.width * safe, height: element.height * safe };
}

/** Position and size that center an element inside a named placement. */
export function fitToPlacement(element, garmentId, placementId, { grow = true } = {}) {
  const spot = getGarment(garmentId).spots[placementId];
  const { width, height } = elementSize(element);
  const factor = Math.min(spot.width / width, spot.height / height);
  return {
    view: getPlacement(placementId).view,
    x: spot.x,
    y: spot.y,
    rotation: 0,
    ...(grow || factor < 1 ? scaled(element, factor) : {}),
  };
}

export const elementLabel = (element) =>
  element.type === "text"
    ? element.text.replace(/\s+/g, " ").trim() || "Empty text"
    : element.name;
