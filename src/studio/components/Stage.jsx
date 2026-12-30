import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Copy, LoaderCircle, Trash2 } from "lucide-react";
import { defaultPlacementFor, FRAME, getGarment, getPlacement } from "../data/garments";
import { useStudio } from "../state/studioContext";
import ElementBox from "./ElementBox";
import StageControls from "./StageControls";
import { useGarmentCanvas } from "./useGarmentCanvas";

const PADDING = 24;

export default function Stage({ showZone, onEdit }) {
  const { state, design, view, selected, dispatch, addFile, addArtwork, duplicate } = useStudio();
  const scroller = useRef(null);
  const frameRef = useRef(null);
  const [fit, setFit] = useState(0.4);
  const [zoom, setZoom] = useState(1);
  const [gesture, setGesture] = useState(null);
  const [dropping, setDropping] = useState(false);

  const { canvasRef, loading, error, retry } = useGarmentCanvas({
    garmentId: design.garmentId,
    view,
    color: design.color.hex,
    elements: design.elements,
  });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setFit(
        Math.max(0.12, Math.min((width - PADDING) / FRAME.width, (height - PADDING) / FRAME.height)),
      );
    });
    observer.observe(scroller.current);
    return () => observer.disconnect();
  }, []);

  const scale = fit * zoom;

  // Zoom around the middle of what is on screen, not the top-left corner.
  const previousScale = useRef(scale);
  useLayoutEffect(() => {
    const el = scroller.current;
    const ratio = scale / previousScale.current;
    previousScale.current = scale;
    el.scrollLeft = (el.scrollLeft + el.clientWidth / 2) * ratio - el.clientWidth / 2;
    el.scrollTop = (el.scrollTop + el.clientHeight / 2) * ratio - el.clientHeight / 2;
  }, [scale]);

  const visible = design.elements.filter((el) => el.view === view && !el.hidden);
  const placement =
    getPlacement(state.placement)?.view === view ? state.placement : defaultPlacementFor(view);
  const zone = getGarment(design.garmentId).spots[placement];
  const zoneVisible = !loading && !error && (showZone || dropping || gesture === "move" || !visible.length);

  const drop = (event) => {
    event.preventDefault();
    setDropping(false);
    const rect = frameRef.current.getBoundingClientRect();
    const at = {
      x: Math.min(FRAME.width, Math.max(0, (event.clientX - rect.left) / scale)),
      y: Math.min(FRAME.height, Math.max(0, (event.clientY - rect.top) / scale)),
    };
    const assetId = event.dataTransfer.getData("application/x-campus-artwork");
    if (assetId) addArtwork(assetId, at);
    else if (event.dataTransfer.files[0]) addFile(event.dataTransfer.files[0], at);
  };

  return (
    <div
      className="ct-stage relative flex min-h-0 min-w-0 flex-1 flex-col"
      onDragOver={(event) => {
        event.preventDefault();
        setDropping(true);
      }}
      onDragLeave={(event) =>
        !event.currentTarget.contains(event.relatedTarget) && setDropping(false)
      }
      onDrop={drop}
    >
      <div
        ref={scroller}
        className="ct-scroll grid min-h-0 flex-1 overflow-auto"
        onPointerDown={() => dispatch({ type: "select", id: null })}
      >
        <div
          ref={frameRef}
          className="ct-live relative m-auto"
          style={{ width: FRAME.width * scale, height: FRAME.height * scale }}
        >
          <div className="ct-shadow" />
          <canvas
            ref={canvasRef}
            width={FRAME.width}
            height={FRAME.height}
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label={`${design.color.name} ${getGarment(design.garmentId).name}, ${view} view`}
          />
          {zoneVisible && (
            <div
              className="pointer-events-none absolute grid place-items-center rounded-lg border-[1.5px] border-dashed border-(--pink)"
              style={{
                left: (zone.x - zone.width / 2) * scale,
                top: (zone.y - zone.height / 2) * scale,
                width: zone.width * scale,
                height: zone.height * scale,
              }}
            >
              {(dropping || !visible.length) && (
                <span className="rounded-md bg-(--ink)/85 px-2 py-1 text-center text-xs font-medium text-white">
                  {dropping || showZone ? getPlacement(placement).label : "Add text or artwork"}
                </span>
              )}
            </div>
          )}
          {gesture === "move" && selected?.x === zone.x && (
            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-(--pink)"
              style={{ left: zone.x * scale }}
            />
          )}
          {visible.map((element) => (
            <ElementBox
              key={element.id}
              element={element}
              scale={scale}
              selected={element.id === selected?.id}
              frameRef={frameRef}
              snapX={zone.x}
              onGesture={setGesture}
            />
          ))}
        </div>
      </div>

      {loading && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center" role="status">
          <span className="flex items-center gap-2 rounded-full bg-(--ink)/85 px-4 py-2 text-sm">
            <LoaderCircle size={16} className="ct-spin" /> Loading garment
          </span>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 grid place-items-center p-6" role="alert">
          <div className="ct-tile max-w-sm space-y-4 p-6 text-center">
            <p className="text-sm">The garment preview couldn't load. {error}</p>
            <button className="ct-btn" onClick={retry}>Try again</button>
          </div>
        </div>
      )}

      {selected && onEdit && (
        <div className="absolute left-1/2 top-3 z-10 flex -translate-x-1/2 gap-1 rounded-2xl bg-(--panel) p-1 shadow-xl">
          <button className="ct-btn" onClick={onEdit}>Edit</button>
          <button className="ct-btn ct-btn-icon" aria-label="Duplicate" onClick={() => duplicate(selected)}>
            <Copy size={17} />
          </button>
          <button className="ct-btn ct-btn-icon" aria-label="Delete" onClick={() => dispatch({ type: "remove", id: selected.id })}>
            <Trash2 size={17} />
          </button>
        </div>
      )}

      <StageControls zoom={zoom} onZoom={setZoom} />
    </div>
  );
}
