const cache = new Map();

/** Loads and decodes an image once. Failed loads are evicted so they can be retried. */
export function loadImage(src) {
  let entry = cache.get(src);
  if (!entry) {
    entry = { image: null };
    entry.promise = new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        entry.image = image;
        resolve(image);
      };
      image.onerror = () => {
        cache.delete(src);
        reject(new Error("This image could not be loaded."));
      };
      image.src = src;
    });
    cache.set(src, entry);
  }
  return entry.promise;
}

export const peekImage = (src) => cache.get(src)?.image ?? null;
