import { useState } from "react";
import { ArrowLeft, ArrowRight, Camera, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { GARMENT_COLORS } from "../data/colors";
import { GARMENT_CREDITS, GARMENTS, garmentImages, getGarment } from "../data/garments";
import { deleteDesign, listDesigns, readDraft } from "../services/designStorage";
import { emptyDesign } from "../state/studioReducer";
import PhotoStart from "./PhotoStart";

function DesignCard({ design, onOpen, onDelete }) {
  return (
    <li className="ct-tile relative p-2">
      <button className="block w-full text-left" onClick={() => onOpen(design)}>
        <img src={design.thumbnail} alt="" className="aspect-[6/7] w-full rounded-lg bg-(--stage) object-contain p-2" />
        <span className="mt-2 block truncate px-1 text-sm font-semibold">{design.name}</span>
        <span className="block px-1 pb-1 text-xs text-(--muted)">{getGarment(design.garmentId).name}</span>
      </button>
      <button className="ct-btn ct-btn-icon absolute right-3 top-3" aria-label={`Delete ${design.name}`} onClick={() => onDelete(design)}>
        <Trash2 size={16} />
      </button>
    </li>
  );
}

export default function StartScreen({ onOpen }) {
  const [designs, setDesigns] = useState(listDesigns);
  const [draft] = useState(readDraft);
  const [photoOpen, setPhotoOpen] = useState(false);

  const remove = async (design) => {
    if (!window.confirm(`Delete "${design.name}"? This can't be undone.`)) return;
    try {
      setDesigns(await deleteDesign(design.id));
      toast("Design deleted");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="ct ct-scroll h-dvh overflow-y-auto">
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-8">
        <header className="flex h-18 items-center justify-between">
          <Link to="/dashboard" className="ct-title text-base font-semibold">
            Campus<span className="text-(--brand-bright)">Tees</span>
          </Link>
          <Link to="/dashboard" className="flex items-center gap-2 text-sm text-(--muted) hover:text-white">
            <ArrowLeft size={16} /> Back to shop
          </Link>
        </header>

        <div className="flex flex-col gap-6 pb-8 pt-6 lg:flex-row lg:items-end lg:justify-between lg:pt-10">
          <div className="max-w-2xl">
            <h1 className="ct-title text-3xl font-semibold leading-tight sm:text-5xl">
              Pick a blank.
              <br />
              Make it yours.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-(--muted)">
              Choose a garment to start designing, or bring a photo of one you already love.
            </p>
          </div>
          {draft?.elements?.length > 0 && (
            <button className="ct-btn h-12 self-start lg:self-auto" onClick={() => onOpen(draft)}>
              Continue where you left off <ArrowRight size={17} />
            </button>
          )}
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
          {GARMENTS.map((garment, index) => (
            <li key={garment.id} className={`ct-enter ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`} style={{ animationDelay: `${index * 60}ms` }}>
              <button
                className="ct-stage block w-full overflow-hidden rounded-3xl text-left text-(--ink) hover:shadow-[0_0_0_3px_var(--brand)]"
                onClick={() => onOpen(emptyDesign(garment.id, GARMENT_COLORS[0]))}
              >
                <img src={garmentImages(garment.id, "front").shade} alt="" className="mx-auto h-48 object-contain pt-3 brightness-107 sm:h-72" />
                <span className="flex items-end justify-between gap-2 p-4 sm:p-5">
                  <span>
                    <span className="block text-[15px] font-bold leading-tight sm:text-lg">{garment.name}</span>
                    <span className="mt-1 hidden text-sm opacity-70 sm:block">{garment.blurb}</span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold">GH₵ {garment.price.toFixed(2)}</span>
                </span>
              </button>
            </li>
          ))}
          <li className="lg:col-span-6">
            <button className="ct-tile flex h-full w-full flex-col items-start justify-between gap-4 rounded-3xl! p-5 text-left sm:flex-row sm:items-center sm:p-7" onClick={() => setPhotoOpen(true)}>
              <span className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-(--pink)/20 text-(--pink)">
                  <Camera size={24} />
                </span>
                <span>
                  <span className="block text-[15px] font-bold sm:text-lg">Start from a photo</span>
                  <span className="mt-1 block text-sm text-(--muted)">
                    We match its color to a studio garment. AI preview, simulated for now.
                  </span>
                </span>
              </span>
              <ArrowRight size={20} className="hidden sm:block" />
            </button>
          </li>
        </ul>

        <section className="mt-12">
          <h2 className="ct-title mb-4 text-lg font-semibold">Saved designs</h2>
          {designs.length ? (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {designs.map((design) => (
                <DesignCard key={design.id} design={design} onOpen={onOpen} onDelete={remove} />
              ))}
            </ul>
          ) : (
            <p className="text-sm text-(--muted)">Nothing saved yet. Designs you save in the studio appear here.</p>
          )}
        </section>

        <details className="mt-12 text-[13px] text-(--muted)">
          <summary className="cursor-pointer">Garment image credits</summary>
          <p className="mt-3">
            Mockups are rendered from these 3D garments, recolored and with original graphics removed. Licensed under{" "}
            <a className="underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>.
          </p>
          <ul className="mt-2 space-y-1">
            {GARMENT_CREDITS.map((credit) => (
              <li key={credit.garment}>
                {credit.garment}: <a className="underline" href={credit.url} target="_blank" rel="noreferrer">{credit.title}</a> by {credit.author}
              </li>
            ))}
          </ul>
        </details>
      </div>
      {photoOpen && (
        <PhotoStart
          onClose={() => setPhotoOpen(false)}
          onReady={({ garmentId, color }) => onOpen(emptyDesign(garmentId, color))}
        />
      )}
    </div>
  );
}
