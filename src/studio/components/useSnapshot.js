import { useEffect, useState } from "react";
import { renderSnapshot } from "../engine/snapshot";

/** Keeps a small rendered image of a design view up to date. */
export function useSnapshot({ garmentId, view, color, elements, width, background }, delay = 0) {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      renderSnapshot({ garmentId, view, color, elements, width, background })
        .then((next) => active && setUrl(next))
        .catch(() => {});
    }, delay);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [garmentId, view, color, elements, width, background, delay]);

  return url;
}
