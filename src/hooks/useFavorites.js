import { useSyncExternalStore } from "react";

// Saved product ids, newest first. Kept in this browser until there are accounts.
const KEY = "campus-tees:favorites";
const listeners = new Set();

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let ids = read();

function update(next) {
  ids = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

window.addEventListener("storage", (event) => {
  if (event.key === KEY) update(read());
});

function toggleFavorite(id) {
  update(ids.includes(id) ? ids.filter((item) => item !== id) : [id, ...ids]);
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    // Storage is full or blocked: favorites still work until the page closes.
  }
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, () => ids);
  return {
    favorites,
    isFavorite: (id) => favorites.includes(id),
    toggleFavorite,
  };
}
