import { ChevronDown, ChevronUp, Eye, EyeOff, Image, Type } from "lucide-react";
import { VIEWS } from "../data/garments";
import { elementLabel } from "../state/elements";
import { useStudio } from "../state/studioContext";
import { Section } from "./controls";

const iconButton = "grid h-8 w-7 place-items-center rounded-lg text-(--muted) hover:bg-white/10 hover:text-white";

export default function Layers() {
  const { design, view, selected, dispatch, clearAll } = useStudio();
  const layers = design.elements.filter((el) => el.view === view).reverse();
  const label = VIEWS.find((v) => v.id === view).label.toLowerCase();

  return (
    <Section title={`Layers on ${label}`}>
      {layers.length === 0 && (
        <p className="text-[13px] text-(--muted)">Designs you add to this view show up here.</p>
      )}
      <ul className="space-y-1.5">
        {layers.map((element, index) => {
          const Icon = element.type === "text" ? Type : Image;
          const name = elementLabel(element);
          return (
            <li
              key={element.id}
              className={`ct-tile flex items-center gap-1 pr-1 ${selected?.id === element.id ? "border-(--pink)!" : ""}`}
            >
              <button
                className={`flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2.5 text-left text-[13px] font-medium ${element.hidden ? "opacity-45" : ""}`}
                onClick={() => dispatch({ type: "select", id: element.id })}
              >
                <Icon size={15} className="shrink-0 text-(--muted)" />
                <span className="truncate">{name}</span>
              </button>
              <button className={iconButton} aria-label={`Bring ${name} forward`} disabled={index === 0} onClick={() => dispatch({ type: "reorder", id: element.id, direction: 1 })}>
                <ChevronUp size={16} />
              </button>
              <button className={iconButton} aria-label={`Send ${name} back`} disabled={index === layers.length - 1} onClick={() => dispatch({ type: "reorder", id: element.id, direction: -1 })}>
                <ChevronDown size={16} />
              </button>
              <button className={iconButton} aria-label={element.hidden ? `Show ${name}` : `Hide ${name}`} onClick={() => dispatch({ type: "patch", id: element.id, patch: { hidden: !element.hidden } })}>
                {element.hidden ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </li>
          );
        })}
      </ul>
      {design.elements.length > 0 && (
        <button className="ct-btn w-full sm:hidden" onClick={clearAll}>
          Remove all designs
        </button>
      )}
    </Section>
  );
}
