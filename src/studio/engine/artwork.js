import { FRAME } from "../data/garments";
import { getArtwork } from "../data/artwork";
import { loadImage, peekImage } from "./images";

const LINE_HEIGHT = 1.18;
const measureContext = document.createElement("canvas").getContext("2d");

export const elementSrc = (element) =>
  element.assetId
    ? getArtwork(element.assetId)?.src(element.color)
    : element.src;

const fontOf = ({ italic, bold, size, font }) =>
  `${italic ? "italic " : ""}${bold ? 700 : 400} ${size}px "${font}", sans-serif`;

/** Unrotated width and height of an element in garment space. */
export function elementSize(element) {
  if (element.type !== "text")
    return { width: element.width, height: element.height };
  measureContext.font = fontOf(element);
  const lines = element.text.split("\n");
  const width = Math.max(
    ...lines.map((line) => measureContext.measureText(line).width),
    element.size * 0.5,
  );
  return { width, height: lines.length * element.size * LINE_HEIGHT };
}

function drawText(context, element, width, height) {
  context.font = fontOf(element);
  context.fillStyle = element.color;
  context.textBaseline = "middle";
  context.textAlign = element.align;
  const x = { left: -width / 2, center: 0, right: width / 2 }[element.align];
  const step = element.size * LINE_HEIGHT;
  element.text
    .split("\n")
    .forEach((line, i) =>
      context.fillText(line, x, -height / 2 + step * (i + 0.5)),
    );
}

/** Paints every visible element of one view, flat. The garment renderer then drapes it. */
export function drawArtwork(canvas, elements, view) {
  const context = canvas.getContext("2d");
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvas.width, canvas.height);
  const scale = canvas.width / FRAME.width;
  context.imageSmoothingQuality = "high";
  for (const element of elements) {
    if (element.view !== view || element.hidden) continue;
    const { width, height } = elementSize(element);
    context.setTransform(scale, 0, 0, scale, element.x * scale, element.y * scale);
    context.rotate((element.rotation * Math.PI) / 180);
    context.globalAlpha = element.opacity;
    if (element.type === "text") {
      drawText(context, element, width, height);
    } else {
      const image = peekImage(elementSrc(element));
      if (image)
        context.drawImage(image, -width / 2, -height / 2, width, height);
    }
  }
  context.globalAlpha = 1;
}

/** Resolves once every font and image these elements need can be painted. */
export function prepareArtwork(elements) {
  return Promise.allSettled(
    elements.map((element) =>
      element.type === "text"
        ? document.fonts.load(fontOf(element), element.text || "A")
        : loadImage(elementSrc(element)),
    ),
  );
}
