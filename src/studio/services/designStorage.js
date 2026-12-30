/**
 * Saves designs in this browser. The functions are async and return plain
 * objects so a cloud API can replace the bodies without touching the editor.
 */
const DRAFT_KEY = "campus-tees:studio-draft";
const DESIGNS_KEY = "campus-tees:studio-designs";

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error(
      "This browser's storage is full. Delete a saved design or use smaller images.",
    );
  }
}

export const readDraft = () => read(DRAFT_KEY, null);
export const listDesigns = () => read(DESIGNS_KEY, []);

export async function saveDraft(design) {
  write(DRAFT_KEY, design);
}

export async function saveDesign(design, thumbnail) {
  const saved = {
    ...design,
    id: design.id ?? `design-${Date.now()}`,
    thumbnail,
    savedAt: new Date().toISOString(),
  };
  write(DESIGNS_KEY, [saved, ...listDesigns().filter((d) => d.id !== saved.id)]);
  return saved;
}

export async function deleteDesign(id) {
  const remaining = listDesigns().filter((d) => d.id !== id);
  write(DESIGNS_KEY, remaining);
  return remaining;
}
