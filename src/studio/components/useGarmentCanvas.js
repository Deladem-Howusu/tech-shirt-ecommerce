import { useEffect, useRef, useState } from "react";
import { FRAME, garmentImages, VIEWS } from "../data/garments";
import { drawArtwork, prepareArtwork } from "../engine/artwork";
import { createGarmentRenderer } from "../engine/garmentRenderer";
import { loadImage } from "../engine/images";

/** Paints the live garment into a canvas and reports loading and errors. */
export function useGarmentCanvas({ garmentId, view, color, elements }) {
  const canvasRef = useRef(null);
  const engine = useRef(null);
  const [status, setStatus] = useState({ key: null, error: null });
  const [attempt, setAttempt] = useState(0);
  const key = `${garmentId}/${view}`;

  useEffect(() => {
    let active = true;
    let frame = 0;
    const canvas = canvasRef.current;

    const paint = async () => {
      const sources = garmentImages(garmentId, view);
      const [shade, surface] = await Promise.all([
        loadImage(sources.shade),
        loadImage(sources.normal),
        prepareArtwork(elements.filter((el) => el.view === view)),
      ]);
      if (!active) return;
      if (!engine.current) {
        const artwork = document.createElement("canvas");
        artwork.width = FRAME.width;
        artwork.height = FRAME.height;
        engine.current = { artwork, renderer: createGarmentRenderer(canvas), shown: null };
      }
      frame = requestAnimationFrame(() => {
        const { artwork, renderer, shown } = engine.current;
        drawArtwork(artwork, elements, view);
        renderer.render({ shade, surface, artwork, color });
        if (shown !== key) {
          engine.current.shown = key;
          canvas.animate(
            [
              { opacity: 0, transform: "scale(.975)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 260, easing: "ease-out" },
          );
        }
        setStatus((s) => (s.key === key && !s.error ? s : { key, error: null }));
      });
    };

    paint().catch((error) => active && setStatus({ key: null, error: error.message }));
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, [garmentId, view, color, elements, key, attempt]);

  // Rebuild after the browser drops and restores the graphics context.
  useEffect(() => {
    const canvas = canvasRef.current;
    const lost = (event) => event.preventDefault();
    const restored = () => {
      engine.current = null;
      setAttempt((n) => n + 1);
    };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
    };
  }, []);

  // Warm the other angles so switching views is instant.
  useEffect(() => {
    for (const { id } of VIEWS) {
      const { shade, normal } = garmentImages(garmentId, id);
      loadImage(shade).catch(() => {});
      loadImage(normal).catch(() => {});
    }
  }, [garmentId]);

  return {
    canvasRef,
    loading: status.key !== key && !status.error,
    error: status.error,
    retry: () => {
      setStatus({ key: null, error: null });
      setAttempt((n) => n + 1);
    },
  };
}
