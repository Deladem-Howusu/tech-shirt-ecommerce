const TYPES = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
const MAX_BYTES = 10 * 1024 * 1024;
const MAX_SIDE = 1000;

export const ACCEPTED_IMAGES = TYPES.join(",");

function decode(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () =>
      reject(new Error("We couldn't read that image. The file may be damaged."));
    image.src = url;
  });
}

/** Validates and decodes an image file, scaled so its longest side fits `maxSide`. */
export async function readImageFile(file, maxSide = MAX_SIDE) {
  if (!file) throw new Error("No file was selected.");
  if (!TYPES.includes(file.type))
    throw new Error("Please use a PNG, JPG, WebP or SVG image.");
  if (file.size > MAX_BYTES)
    throw new Error("That image is over 10 MB. Please use a smaller file.");

  const url = URL.createObjectURL(file);
  try {
    const image = await decode(url);
    const isVector = file.type === "image/svg+xml";
    const natural = {
      width: image.naturalWidth || 600,
      height: image.naturalHeight || 600,
    };
    const longest = Math.max(natural.width, natural.height);
    const scale = isVector ? maxSide / longest : Math.min(1, maxSide / longest);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(natural.width * scale));
    canvas.height = Math.max(1, Math.round(natural.height * scale));
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    return { canvas, natural, isVector };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Prepares customer artwork. The data URL keeps designs self-contained in
 * local storage; with a backend, upload the file here and return its URL.
 */
export async function readArtworkFile(file) {
  const { canvas, natural, isVector } = await readImageFile(file);
  return {
    src: canvas.toDataURL("image/webp", 0.9),
    name: file.name.replace(/\.[^.]+$/, "").slice(0, 40) || "Artwork",
    width: canvas.width,
    height: canvas.height,
    lowResolution: !isVector && Math.max(natural.width, natural.height) < 400,
  };
}
