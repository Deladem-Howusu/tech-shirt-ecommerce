import { rgbToHex } from "../data/colors";
import { readImageFile } from "./imageUpload";

/**
 * SIMULATED photo-to-garment service.
 *
 * No AI runs here. The steps are timed for the prototype, the garment shape is
 * the template the customer picked, and only the color is really read from the
 * photo. To go live, replace the body of `reconstructGarment` with an API call
 * that resolves to the same { garmentId, color } shape.
 */
export const RECONSTRUCTION_STEPS = [
  "Reading your photo",
  "Sampling the fabric color",
  "Matching a garment template",
  "Preparing front, back and side views",
];

const wait = (ms, signal) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });

/** Most common color in the middle of the photo, where the garment usually is. */
function sampleColor(canvas) {
  const size = 60;
  const small = document.createElement("canvas");
  small.width = small.height = size;
  const context = small.getContext("2d", { willReadFrequently: true });
  const { width, height } = canvas;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, size, size);
  context.drawImage(
    canvas,
    width * 0.3, height * 0.3, width * 0.4, height * 0.45,
    0, 0, size, size,
  );
  const { data } = context.getImageData(0, 0, size, size);
  const buckets = new Map();
  for (let i = 0; i < data.length; i += 4) {
    const key = `${data[i] >> 5},${data[i + 1] >> 5},${data[i + 2] >> 5}`;
    const bucket = buckets.get(key) ?? { count: 0, sum: [0, 0, 0] };
    bucket.count += 1;
    for (let c = 0; c < 3; c++) bucket.sum[c] += data[i + c];
    buckets.set(key, bucket);
  }
  const top = [...buckets.values()].reduce((a, b) => (b.count > a.count ? b : a));
  return rgbToHex(top.sum.map((v) => v / top.count));
}

export async function reconstructGarment(file, { garmentId, onStep, signal }) {
  onStep(0);
  const { canvas } = await readImageFile(file, 600);
  await wait(900, signal);
  onStep(1);
  const hex = sampleColor(canvas);
  await wait(1000, signal);
  onStep(2);
  await wait(1100, signal);
  onStep(3);
  await wait(900, signal);
  return {
    garmentId,
    color: { name: "Photo color", hex },
  };
}
