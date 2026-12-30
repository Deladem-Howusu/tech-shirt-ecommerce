import {
  AlignCenter, AlignLeft, AlignRight, Bold, Copy, Crosshair, Italic, MousePointerClick, Trash2,
} from "lucide-react";
import { FONTS } from "../data/fonts";
import { getGarment } from "../data/garments";
import { elementSize } from "../engine/artwork";
import { scaled } from "../state/elements";
import { useStudio } from "../state/studioContext";
import { InkPicker, Section, Slider } from "./controls";
import Layers from "./Layers";

const ALIGNMENTS = [
  ["left", AlignLeft],
  ["center", AlignCenter],
  ["right", AlignRight],
];

function TextControls({ element, patch }) {
  return (
    <Section title="Text">
      <textarea
        className="ct-field resize-none"
        aria-label="Text content"
        rows={2}
        maxLength={120}
        value={element.text}
        onChange={(event) => patch({ text: event.target.value }, "text")}
      />
      <select
        className="ct-field"
        aria-label="Font family"
        value={element.font}
        style={{ fontFamily: `"${element.font}"` }}
        onChange={(event) => patch({ font: event.target.value })}
      >
        {FONTS.map(({ family, label }) => (
          <option key={family} value={family} style={{ fontFamily: `"${family}"` }}>
            {label}
          </option>
        ))}
      </select>
      <div className="flex gap-1.5">
        <button className="ct-tile grid h-10 flex-1 place-items-center" aria-label="Bold" aria-pressed={element.bold} onClick={() => patch({ bold: !element.bold })}>
          <Bold size={17} />
        </button>
        <button className="ct-tile grid h-10 flex-1 place-items-center" aria-label="Italic" aria-pressed={element.italic} onClick={() => patch({ italic: !element.italic })}>
          <Italic size={17} />
        </button>
        <span className="w-1" />
        {ALIGNMENTS.map(([align, icon]) => {
          const Icon = icon;
          return (
          <button key={align} className="ct-tile grid h-10 flex-1 place-items-center" aria-label={`Align ${align}`} aria-pressed={element.align === align} onClick={() => patch({ align })}>
            <Icon size={17} />
          </button>
          );
        })}
      </div>
      <Slider
        label="Font size"
        min={12}
        max={240}
        value={Math.round(element.size)}
        onChange={(event) => patch({ size: Number(event.target.value) }, "size")}
      />
    </Section>
  );
}

function ElementControls({ element }) {
  const { design, dispatch, duplicate } = useStudio();
  const { cmPerPx, spots } = getGarment(design.garmentId);
  const { width, height } = elementSize(element);
  const centerX = { front: spots.center.x, back: spots.back.x }[element.view] ??
    (element.view === "left" ? spots.leftSleeve.x : spots.rightSleeve.x);
  const patch = (changes, tag) =>
    dispatch({ type: "patch", id: element.id, patch: changes, tag: tag && `${tag}-${element.id}` });
  const isText = element.type === "text";

  return (
    <div className="ct-enter space-y-6" key={element.id}>
      {isText && <TextControls element={element} patch={patch} />}
      {(isText || element.assetId) && (
        <Section title="Color">
          <InkPicker value={element.color} onChange={(color) => patch({ color }, "ink")} />
        </Section>
      )}
      <Section title="Size and position">
        <p className="text-[13px] text-(--muted)">
          Prints about{" "}
          <span className="font-semibold text-(--text)" data-testid="print-size">
            {(width * cmPerPx).toFixed(1)} × {(height * cmPerPx).toFixed(1)} cm
          </span>{" "}
          on size M
        </p>
        {!isText && (
          <Slider
            label="Width"
            min={24}
            max={800}
            value={Math.round(width)}
            display={`${(width * cmPerPx).toFixed(1)} cm`}
            onChange={(event) => patch(scaled(element, Number(event.target.value) / width), "size")}
          />
        )}
        <Slider label="Left to right" min={0} max={1200} value={Math.round(element.x)} onChange={(event) => patch({ x: Number(event.target.value) }, "x")} />
        <Slider label="Top to bottom" min={0} max={1400} value={Math.round(element.y)} onChange={(event) => patch({ y: Number(event.target.value) }, "y")} />
        <Slider label="Rotation" min={-180} max={180} value={element.rotation} display={`${element.rotation}°`} onChange={(event) => patch({ rotation: Number(event.target.value) }, "rotation")} />
        <Slider label="Opacity" min={10} max={100} value={Math.round(element.opacity * 100)} display={`${Math.round(element.opacity * 100)}%`} onChange={(event) => patch({ opacity: Number(event.target.value) / 100 }, "opacity")} />
      </Section>
      <div className="grid grid-cols-3 gap-2">
        <button className="ct-btn px-0!" onClick={() => patch({ x: centerX })}>
          <Crosshair size={16} /> Center
        </button>
        <button className="ct-btn px-0!" onClick={() => duplicate(element)}>
          <Copy size={16} /> Copy
        </button>
        <button className="ct-btn px-0! text-rose-300" onClick={() => dispatch({ type: "remove", id: element.id })}>
          <Trash2 size={16} /> Delete
        </button>
      </div>
    </div>
  );
}

export default function Inspector() {
  const { selected } = useStudio();
  return (
    <div className="space-y-7">
      {selected ? (
        <ElementControls element={selected} />
      ) : (
        <div className="rounded-2xl border border-dashed border-white/15 px-5 py-8 text-center">
          <MousePointerClick className="mx-auto mb-3 text-(--muted)" size={26} />
          <p className="text-sm font-semibold">Nothing selected</p>
          <p className="mt-1 text-[13px] leading-snug text-(--muted)">
            Tap a design on the garment to change its size, color or position.
          </p>
        </div>
      )}
      <Layers />
    </div>
  );
}
