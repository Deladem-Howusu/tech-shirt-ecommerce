import { useState } from "react";
import { Download } from "lucide-react";
import { getGarment, VIEWS } from "../data/garments";
import { renderSnapshot } from "../engine/snapshot";
import { useStudio } from "../state/studioContext";
import Dialog from "./Dialog";
import SnapshotImage from "./SnapshotImage";

export default function PreviewDialog({ onClose }) {
  const { design, view: initialView } = useStudio();
  const [view, setView] = useState(initialView);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const shared = { garmentId: design.garmentId, color: design.color.hex, elements: design.elements };

  const download = async () => {
    setBusy(true);
    try {
      const link = document.createElement("a");
      link.href = await renderSnapshot({ ...shared, view, width: 1200, type: "image/png" });
      link.download = `campus-tees-${design.garmentId}-${view}.png`;
      link.click();
    } catch (problem) {
      setError(problem.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog title={`${design.color.name} ${getGarment(design.garmentId).name.toLowerCase()}`} onClose={onClose} width="54rem">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-[minmax(0,1fr)_7rem]">
        <div className="ct-stage flex justify-center overflow-hidden rounded-2xl p-3">
          <SnapshotImage key={view} {...shared} view={view} width={1000} alt={`${view} view of your design`} className="h-[min(48dvh,40rem)] max-w-full sm:h-[min(62dvh,40rem)]" />
        </div>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-1">
          {VIEWS.map(({ id, label }) => (
            <button key={id} className="ct-tile p-1.5 text-xs font-semibold" aria-pressed={view === id} onClick={() => setView(id)}>
              <SnapshotImage {...shared} view={id} width={180} className="mb-1 rounded-lg bg-(--stage) p-1" />
              {label.replace(" side", "")}
            </button>
          ))}
        </div>
      </div>
      {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-md text-[13px] leading-snug text-(--muted)">
          Digital mockup. Folds, color and print position can differ slightly on the finished garment.
        </p>
        <button className="ct-btn" disabled={busy} onClick={download}>
          <Download size={17} /> Download PNG
        </button>
      </div>
    </Dialog>
  );
}
