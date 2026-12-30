import { FRAME, garmentImages } from "../data/garments";
import { drawArtwork, prepareArtwork } from "./artwork";
import { createGarmentRenderer } from "./garmentRenderer";
import { loadImage } from "./images";

let shared = null;

function getShared(width) {
  if (!shared) {
    const canvas = document.createElement("canvas");
    const artwork = document.createElement("canvas");
    shared = { canvas, artwork, renderer: createGarmentRenderer(canvas) };
    canvas.addEventListener("webglcontextlost", () => {
      shared = null;
    });
  }
  const height = Math.round((width * FRAME.height) / FRAME.width);
  for (const canvas of [shared.canvas, shared.artwork]) {
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = height;
    }
  }
  return shared;
}

/**
 * Renders one garment view offscreen and returns a data URL.
 * Everything after the awaits is synchronous, so calls can safely overlap.
 */
export async function renderSnapshot({
  garmentId,
  view,
  color,
  elements = [],
  width = 320,
  background = null,
  type = "image/webp",
}) {
  const sources = garmentImages(garmentId, view);
  const visible = elements.filter((element) => element.view === view);
  const [shade, surface] = await Promise.all([
    loadImage(sources.shade),
    loadImage(sources.normal),
    prepareArtwork(visible),
  ]);
  const { canvas, artwork, renderer } = getShared(width);
  drawArtwork(artwork, visible, view);
  renderer.render({ shade, surface, artwork, color });

  const output = document.createElement("canvas");
  output.width = canvas.width;
  output.height = canvas.height;
  const context = output.getContext("2d");
  if (background) {
    context.fillStyle = background;
    context.fillRect(0, 0, output.width, output.height);
  }
  context.drawImage(canvas, 0, 0);
  return output.toDataURL(type, 0.86);
}
