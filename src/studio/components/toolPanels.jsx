import { useRef } from "react";
import { ImageUp, Plus } from "lucide-react";
import { ARTWORK } from "../data/artwork";
import { GARMENT_COLORS } from "../data/colors";
import { TEXT_PRESETS } from "../data/fonts";
import { GARMENTS, PLACEMENTS } from "../data/garments";
import { ACCEPTED_IMAGES } from "../services/imageUpload";
import { useStudio } from "../state/studioContext";
import { CustomColor, Section } from "./controls";
import SnapshotImage from "./SnapshotImage";

export function GarmentPanel() {
  const { design, dispatch } = useStudio();
  return (
    <Section title="Garment" hint="Your artwork moves with you when you switch.">
      <div className="grid grid-cols-3 gap-2 lg:grid-cols-2">
        {GARMENTS.map((garment) => (
          <button
            key={garment.id}
            className="ct-tile p-2 text-left"
            aria-pressed={design.garmentId === garment.id}
            onClick={() => dispatch({ type: "garment", garmentId: garment.id })}
          >
            <SnapshotImage
              garmentId={garment.id}
              color={design.color.hex}
              className="rounded-lg bg-(--stage) p-1.5"
            />
            <span className="mt-2 block text-[13px] font-semibold leading-tight">{garment.name}</span>
            <span className="text-xs text-(--muted)">GH₵ {garment.price.toFixed(2)}</span>
          </button>
        ))}
      </div>
    </Section>
  );
}

export function ColorPanel() {
  const { design, dispatch } = useStudio();
  return (
    <div className="space-y-6">
      <Section title="Garment color" hint={design.color.name}>
        <div className="grid grid-cols-8 gap-3 lg:grid-cols-4">
          {GARMENT_COLORS.map((color) => (
            <button
              key={color.name}
              className="ct-swatch"
              style={{ background: color.hex }}
              title={color.name}
              aria-label={color.name}
              aria-pressed={design.color.hex === color.hex}
              onClick={() => dispatch({ type: "color", color })}
            />
          ))}
        </div>
      </Section>
      <Section title="Custom color">
        <CustomColor
          label="Garment color"
          value={design.color.hex}
          onChange={(hex) =>
            dispatch({ type: "color", color: { name: "Custom", hex }, tag: "garment-color" })
          }
        />
        <p className="text-[13px] leading-snug text-(--muted)">
          Screens vary, so the dyed fabric may look slightly different.
        </p>
      </Section>
    </div>
  );
}

export function TextPanel() {
  const { addText } = useStudio();
  return (
    <Section title="Text" hint="Pick a starting point, then make it yours.">
      <button className="ct-btn ct-btn-primary w-full" onClick={() => addText()}>
        <Plus size={18} /> Add text
      </button>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
        {TEXT_PRESETS.map((preset) => (
          <button
            key={preset.label}
            className="ct-tile grid min-h-20 place-items-center overflow-hidden px-3 py-3"
            aria-label={`Add ${preset.label} text`}
            onClick={() => addText(preset)}
          >
            <span
              className="whitespace-pre-line text-center text-2xl leading-tight"
              style={{ fontFamily: `"${preset.font}"` }}
            >
              {preset.text}
            </span>
          </button>
        ))}
      </div>
    </Section>
  );
}

export function UploadPanel() {
  const { addFile } = useStudio();
  const input = useRef(null);
  return (
    <Section title="Upload artwork" hint="Logos, photos or drawings.">
      <button
        className="grid w-full place-items-center gap-1 rounded-2xl border-2 border-dashed border-white/20 px-4 py-8 text-center hover:border-(--brand) hover:bg-(--brand)/10"
        onClick={() => input.current.click()}
      >
        <ImageUp size={28} className="mb-1 text-(--brand-bright)" />
        <span className="text-sm font-semibold">Choose an image</span>
        <span className="text-[13px] text-(--muted)">or drop it straight onto the garment</span>
      </button>
      <input
        ref={input}
        type="file"
        accept={ACCEPTED_IMAGES}
        className="hidden"
        data-testid="artwork-input"
        onChange={(event) => {
          addFile(event.target.files[0]);
          event.target.value = "";
        }}
      />
      <p className="text-[13px] leading-snug text-(--muted)">
        PNG, JPG, WebP or SVG up to 10 MB. A PNG with a transparent background looks best.
      </p>
    </Section>
  );
}

export function ArtworkPanel() {
  const { addArtwork } = useStudio();
  return (
    <Section title="Campus graphics" hint="Tap to add, or drag one onto the garment.">
      <div className="grid grid-cols-5 gap-2 lg:grid-cols-3">
        {ARTWORK.map((art) => (
          <button
            key={art.id}
            className="ct-tile grid aspect-square place-items-center p-3"
            aria-label={`Add ${art.name}`}
            title={art.name}
            draggable
            onDragStart={(event) =>
              event.dataTransfer.setData("application/x-campus-artwork", art.id)
            }
            onClick={() => addArtwork(art.id)}
          >
            <img src={art.src("#f2f3ef")} alt="" draggable={false} className="max-h-full" />
          </button>
        ))}
      </div>
    </Section>
  );
}

export function PlacementPanel() {
  const { state, design, view, selected, dispatch, place } = useStudio();
  return (
    <Section
      title="Placement"
      hint={
        selected
          ? "Choose a spot and the selected design moves there."
          : "Choose where your next design goes."
      }
    >
      <div className="grid grid-cols-3 gap-2 lg:grid-cols-2">
        {PLACEMENTS.map((placement) => (
          <button
            key={placement.id}
            className="ct-tile px-3 py-3 text-left text-[13px] font-semibold"
            aria-pressed={state.placement === placement.id && view === placement.view}
            onClick={() =>
              selected
                ? place(selected, placement.id)
                : dispatch({ type: "view", view: placement.view, placement: placement.id })
            }
          >
            {placement.label}
            <span className="block text-xs font-normal text-(--muted)">
              {design.elements.filter((el) => el.view === placement.view).length
                ? `On ${placement.view} view`
                : "Empty"}
            </span>
          </button>
        ))}
      </div>
      <p className="text-[13px] leading-snug text-(--muted)">
        Left and right are from the wearer's point of view.
      </p>
    </Section>
  );
}
