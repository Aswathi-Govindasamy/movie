// src/hooks/useFavorites.jsx
import { useEffect, useState } from "react";

/**
 * useFavorites - small hook for storing favorites in localStorage.
 * Returns { list, toggle(item), isFav(imdbID) }.
 *
 * This file exports only a hook (no JSX, no component).
 */
export default function useFavorites() {
  const key = "favorites_v1";

  const [list, setList] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {}
  }, [list]);

  function toggle(item) {
    setList((prev) => {
      const idx = prev.findIndex((i) => i.imdbID === item.imdbID);
      if (idx === -1) {
        return [...prev, item];
      } else {
        // remove without .filter()
        return [...prev.slice(0, idx), ...prev.slice(idx + 1)];
      }
    });
  }

  function isFav(imdbID) {
    return list.some((i) => i.imdbID === imdbID);
  }

  return { list, toggle, isFav };
}
