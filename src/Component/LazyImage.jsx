import { useEffect, useRef, useState } from "react";

// How long an image must stay near the screen before it is fetched. Jumping
// to a section further down then skips everything that only flies past.
const SETTLE_MS = 120;

/**
 * Fetches its image only when it is about to be seen. The browser's own
 * loading="lazy" starts thousands of pixels early, so it is not used here.
 * The parent sets the size, which keeps the page from moving as images arrive.
 */
function LazyImage({ src, srcSet, sizes, alt, className = "" }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  const [status, setStatus] = useState("waiting");

  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry.isIntersecting) return;
        timer = setTimeout(() => {
          setNear(true);
          observer.disconnect();
        }, SETTLE_MS);
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(ref.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <span ref={ref} className={`lazy-image is-${status} ${className}`}>
      {near && status !== "failed" && (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("failed")}
        />
      )}
      {status === "failed" && (
        <span className="lazy-image-note">Image unavailable</span>
      )}
    </span>
  );
}

export default LazyImage;
