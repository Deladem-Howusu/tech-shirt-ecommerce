import { useEffect, useState } from "react";
import { ImageUp, MapPin, Palette, Shirt, SlidersHorizontal, Sparkles, Type } from "lucide-react";
import { toast } from "sonner";
import { useStudio } from "../state/studioContext";
import Inspector from "./Inspector";
import OrderDialog from "./OrderDialog";
import PreviewDialog from "./PreviewDialog";
import Stage from "./Stage";
import Toolbar from "./Toolbar";
import {
  ArtworkPanel, ColorPanel, GarmentPanel, PlacementPanel, TextPanel, UploadPanel,
} from "./toolPanels";
import { useMediaQuery } from "./useMediaQuery";

const TOOLS = [
  { id: "garment", label: "Garment", icon: Shirt, Panel: GarmentPanel },
  { id: "color", label: "Color", icon: Palette, Panel: ColorPanel },
  { id: "text", label: "Text", icon: Type, Panel: TextPanel },
  { id: "upload", label: "Upload", icon: ImageUp, Panel: UploadPanel },
  { id: "artwork", label: "Graphics", icon: Sparkles, Panel: ArtworkPanel },
  { id: "placement", label: "Place", icon: MapPin, Panel: PlacementPanel },
];
const EDIT_TOOL = { id: "edit", label: "Edit", icon: SlidersHorizontal, Panel: Inspector };
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

function useShortcuts({ selected, dispatch, duplicate, enabled }) {
  useEffect(() => {
    if (!enabled) return;
    const onKeyDown = (event) => {
      if (event.target.closest("input, textarea, select")) return;
      const command = event.ctrlKey || event.metaKey;
      const key = event.key.toLowerCase();
      if (command && key === "z") dispatch({ type: event.shiftKey ? "redo" : "undo" });
      else if (command && key === "y") dispatch({ type: "redo" });
      else if (!selected) return;
      else if (command && key === "d") duplicate(selected);
      else if (key === "delete" || key === "backspace") dispatch({ type: "remove", id: selected.id });
      else if (key === "escape") dispatch({ type: "select", id: null });
      else if (ARROWS[event.key]) {
        const [dx, dy] = ARROWS[event.key];
        const step = event.shiftKey ? 20 : 4;
        dispatch({
          type: "patch",
          id: selected.id,
          tag: `nudge-${selected.id}`,
          patch: { x: selected.x + dx * step, y: selected.y + dy * step },
        });
      } else return;
      event.preventDefault();
    };
    const onKeyUp = (event) => ARROWS[event.key] && dispatch({ type: "settle" });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [selected, dispatch, duplicate, enabled]);
}

export default function Editor({ onExit }) {
  const { design, selected, dispatch, duplicate } = useStudio();
  const wide = useMediaQuery("(min-width: 1024px)");
  const [tool, setTool] = useState("color");
  const [dialog, setDialog] = useState(null);
  useShortcuts({ selected, dispatch, duplicate, enabled: !dialog });

  const tools = wide ? TOOLS : [...TOOLS, EDIT_TOOL];
  // The Edit tab exists only on small screens; desktop always shows the inspector.
  const active = tools.find((t) => t.id === tool) ?? (wide ? TOOLS[0] : null);
  const settle = () => dispatch({ type: "settle" });

  const openOrder = () =>
    design.elements.some((el) => !el.hidden)
      ? setDialog("order")
      : toast("Add some text or artwork first, then continue.");

  const rail = (
    <nav
      aria-label="Design tools"
      className="ct-scroll flex shrink-0 overflow-x-auto border-(--line) bg-(--panel) max-lg:border-t max-lg:pb-[env(safe-area-inset-bottom)] lg:w-20 lg:flex-col lg:gap-1 lg:border-r lg:p-2"
    >
      {tools.map(({ id, label, icon }) => {
        const Icon = icon;
        return (
        <button
          key={id}
          aria-pressed={active?.id === id}
          onClick={() => setTool(!wide && tool === id ? null : id)}
          className={`flex min-h-14 min-w-13 flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold lg:min-h-16 lg:flex-none lg:text-xs ${
            active?.id === id ? "text-(--brand-bright) lg:bg-(--brand)/15" : "text-(--muted) hover:text-white"
          }`}
        >
          <Icon size={20} />
          {label}
        </button>
        );
      })}
    </nav>
  );

  const panel = active && (
    <aside
      aria-label={active.label}
      className="ct-scroll shrink-0 overflow-y-auto border-(--line) bg-(--panel) p-4 max-lg:max-h-[40dvh] max-lg:rounded-t-2xl max-lg:border-t lg:w-68 lg:border-r lg:p-5"
    >
      <div key={active.id} className="ct-enter">
        <active.Panel />
      </div>
    </aside>
  );

  return (
    <div className="ct flex h-dvh flex-col overflow-hidden" onPointerUp={settle} onBlur={settle}>
      <Toolbar onExit={onExit} onPreview={() => setDialog("preview")} onContinue={openOrder} />
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {wide && rail}
        {wide && panel}
        <Stage
          showZone={active?.id === "placement"}
          onEdit={wide || tool === "edit" ? null : () => setTool("edit")}
        />
        {!wide && panel}
        {!wide && rail}
        {wide && (
          <aside aria-label="Selected design" className="ct-scroll w-76 shrink-0 overflow-y-auto border-l border-(--line) bg-(--panel) p-5">
            <Inspector />
          </aside>
        )}
      </div>
      {dialog === "preview" && <PreviewDialog onClose={() => setDialog(null)} />}
      {dialog === "order" && <OrderDialog onClose={() => setDialog(null)} />}
    </div>
  );
}
