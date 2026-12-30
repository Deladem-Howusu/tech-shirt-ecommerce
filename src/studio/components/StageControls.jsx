import { Minus, Plus } from "lucide-react";
import { VIEWS } from "../data/garments";
import { useStudio } from "../state/studioContext";
import SnapshotImage from "./SnapshotImage";

const STEP = 0.25;
const MIN = 0.75;
const MAX = 3;

export default function StageControls({ zoom, onZoom }) {
  const { design, view, dispatch } = useStudio();
  return (
    <div className="flex shrink-0 items-end justify-between gap-3 px-3 pb-3 sm:px-5 sm:pb-4">
      <div className="flex gap-1.5 sm:gap-2" role="group" aria-label="Garment view">
        {VIEWS.map(({ id, label }) => {
          const count = design.elements.filter((el) => el.view === id).length;
          return (
            <button
              key={id}
              aria-pressed={view === id}
              aria-label={`${label} view${count ? `, ${count} designs` : ""}`}
              onClick={() => dispatch({ type: "view", view: id })}
              className={`relative w-14 rounded-xl border-2 bg-white/55 p-1 text-(--ink) sm:w-[4.5rem] ${
                view === id ? "border-(--brand) bg-white" : "border-transparent hover:bg-white/85"
              }`}
            >
              <SnapshotImage
                garmentId={design.garmentId}
                view={id}
                color={design.color.hex}
                elements={design.elements}
                width={150}
                delay={350}
              />
              <span className="block text-[11px] font-semibold leading-4 sm:text-xs">
                {label.replace(" side", "")}
              </span>
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-(--ink) px-1 text-[11px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="flex items-center rounded-xl bg-(--panel) p-1" role="group" aria-label="Zoom">
        <button
          className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10"
          aria-label="Zoom out"
          disabled={zoom <= MIN}
          onClick={() => onZoom(zoom - STEP)}
        >
          <Minus size={16} />
        </button>
        <button
          className="hidden min-w-12 rounded-lg text-center text-xs font-semibold tabular-nums hover:bg-white/10 sm:block sm:h-9"
          aria-label="Fit to screen"
          onClick={() => onZoom(1)}
        >
          {Math.round(zoom * 100)}%
        </button>
        <button
          className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10"
          aria-label="Zoom in"
          disabled={zoom >= MAX}
          onClick={() => onZoom(zoom + STEP)}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
