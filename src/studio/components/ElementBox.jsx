import { useRef } from "react";
import { FRAME } from "../data/garments";
import { elementSize } from "../engine/artwork";
import { elementLabel, scaled } from "../state/elements";
import { useStudio } from "../state/studioContext";

const CORNERS = [
  ["0%", "0%", "nwse-resize"],
  ["100%", "0%", "nesw-resize"],
  ["100%", "100%", "nwse-resize"],
  ["0%", "100%", "nesw-resize"],
];
const SNAP = 9;

const snapAngle = (degrees) => {
  const normal = ((((degrees + 180) % 360) + 360) % 360) - 180;
  const nearest = Math.round(normal / 45) * 45;
  return Math.round(Math.abs(normal - nearest) < 4 ? nearest : normal);
};

/** Invisible hit area over a piece of artwork, with handles once selected. */
export default function ElementBox({ element, scale, selected, frameRef, snapX, onGesture }) {
  const { dispatch } = useStudio();
  const gesture = useRef(null);
  const { width, height } = elementSize(element);

  const toFrame = (event) => {
    const rect = frameRef.current.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * FRAME.width,
      y: ((event.clientY - rect.top) / rect.height) * FRAME.height,
    };
  };

  const start = (kind) => (event) => {
    if (event.button !== 0) return;
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    if (!selected) dispatch({ type: "select", id: element.id });
    gesture.current = { kind, from: toFrame(event), element, moved: false };
  };

  const move = (event) => {
    const active = gesture.current;
    if (!active) return;
    const { kind, from, element: origin } = active;
    const at = toFrame(event);
    if (!active.moved && Math.hypot(at.x - from.x, at.y - from.y) * scale < 3) return;
    if (!active.moved) {
      active.moved = true;
      onGesture(kind);
    }
    let patch;
    if (kind === "move") {
      const x = origin.x + at.x - from.x;
      patch = {
        x: Math.abs(x - snapX) < SNAP ? snapX : x,
        y: origin.y + at.y - from.y,
      };
    } else if (kind === "resize") {
      const distance = (p) => Math.hypot(p.x - origin.x, p.y - origin.y);
      patch = scaled(origin, distance(at) / Math.max(1, distance(from)));
    } else {
      const angle = Math.atan2(at.y - origin.y, at.x - origin.x);
      patch = { rotation: snapAngle((angle * 180) / Math.PI + 90) };
    }
    dispatch({ type: "patch", id: element.id, tag: `drag-${element.id}`, patch });
  };

  const end = () => {
    if (!gesture.current) return;
    gesture.current = null;
    dispatch({ type: "settle" });
    onGesture(null);
  };

  const bind = (kind) => ({
    onPointerDown: start(kind),
    onPointerMove: move,
    onPointerUp: end,
    onPointerCancel: end,
  });

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Select ${elementLabel(element)}`}
      aria-pressed={selected}
      data-element={element.id}
      className={`ct-element ${selected ? "is-selected" : ""}`}
      style={{
        left: (element.x - width / 2) * scale,
        top: (element.y - height / 2) * scale,
        width: width * scale,
        height: height * scale,
        transform: `rotate(${element.rotation}deg)`,
      }}
      onFocus={() => !selected && dispatch({ type: "select", id: element.id })}
      {...bind("move")}
    >
      {selected && (
        <>
          {CORNERS.map(([left, top, cursor]) => (
            <span
              key={left + top}
              data-handle="resize"
              className="ct-handle"
              style={{ left, top, cursor }}
              {...bind("resize")}
            />
          ))}
          <span
            data-handle="rotate"
            className="ct-handle ct-handle-rotate"
            style={{ left: "50%", top: -30, cursor: "grab" }}
            {...bind("rotate")}
          />
        </>
      )}
    </div>
  );
}
