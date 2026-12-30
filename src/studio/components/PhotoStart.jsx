import { useEffect, useRef, useState } from "react";
import { ArrowRight, Camera, Check, LoaderCircle } from "lucide-react";
import { GARMENTS, getGarment } from "../data/garments";
import { reconstructGarment, RECONSTRUCTION_STEPS } from "../services/garmentReconstruction";
import { ACCEPTED_IMAGES, readImageFile } from "../services/imageUpload";
import Dialog from "./Dialog";
import SnapshotImage from "./SnapshotImage";

function Steps({ step }) {
  const progress = Math.round(((step + 1) / (RECONSTRUCTION_STEPS.length + 1)) * 100);
  return (
    <div className="space-y-4" role="status">
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full origin-left bg-(--brand)" style={{ transform: `scaleX(${progress / 100})`, transitionDuration: "0.9s" }} />
      </div>
      <ol className="space-y-2.5 text-sm">
        {RECONSTRUCTION_STEPS.map((label, i) => (
          <li key={label} className={`flex items-center gap-2.5 ${i > step ? "opacity-40" : ""}`}>
            {i < step ? <Check size={17} className="text-(--brand-bright)" /> : <LoaderCircle size={17} className={i === step ? "ct-spin" : ""} />}
            {label}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function PhotoStart({ onClose, onReady }) {
  const input = useRef(null);
  const job = useRef(null);
  const [photo, setPhoto] = useState(null);
  const [garmentId, setGarmentId] = useState("tee");
  const [step, setStep] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => () => job.current?.abort(), []);

  const choose = async (file) => {
    if (!file) return;
    setError(null);
    try {
      const { canvas } = await readImageFile(file, 700);
      setPhoto({ file, preview: canvas.toDataURL("image/webp", 0.85) });
      setResult(null);
    } catch (problem) {
      setError(problem.message);
    }
  };

  const build = async () => {
    job.current = new AbortController();
    const { signal } = job.current;
    setError(null);
    try {
      setResult(await reconstructGarment(photo.file, { garmentId, onStep: setStep, signal }));
    } catch (problem) {
      if (!signal.aborted) setError(problem.message);
    } finally {
      if (!signal.aborted) setStep(null);
    }
  };

  const working = step !== null;

  return (
    <Dialog title="Start from a photo" onClose={onClose} width="44rem">
      <p className="mb-5 rounded-xl border border-amber-300/25 bg-amber-300/10 px-4 py-3 text-[13px] leading-snug text-amber-100">
        This is a simulated preview of our AI feature. We read the color from your photo and apply it to a
        template garment. Your photo stays on this device.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <button
          className="ct-stage relative grid aspect-[6/7] place-items-center overflow-hidden rounded-2xl text-(--ink)"
          disabled={working}
          style={{ opacity: 1 }}
          onClick={() => input.current.click()}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            choose(event.dataTransfer.files[0]);
          }}
        >
          {photo ? (
            <img src={photo.preview} alt="Your garment" className="h-full w-full object-contain" />
          ) : (
            <span className="px-6 text-center">
              <Camera size={32} className="mx-auto mb-3" />
              <span className="block font-semibold">Add a garment photo</span>
              <span className="mt-1 block text-sm opacity-70">Lay it flat in good light, filling the frame</span>
            </span>
          )}
          {working && <span className="ct-scan" />}
        </button>
        <input ref={input} type="file" accept={ACCEPTED_IMAGES} className="hidden" data-testid="photo-input" onChange={(event) => { choose(event.target.files[0]); event.target.value = ""; }} />

        <div className="flex flex-col justify-center gap-5">
          {working ? (
            <Steps step={step} />
          ) : result ? (
            <div className="ct-enter space-y-4">
              <SnapshotImage garmentId={result.garmentId} color={result.color.hex} width={420} alt="Matched garment" className="mx-auto h-60 rounded-2xl bg-(--stage) p-3" />
              <p className="flex items-center gap-2 text-sm">
                <span className="h-5 w-5 rounded-full border border-white/25" style={{ background: result.color.hex }} />
                {getGarment(result.garmentId).name} in the color from your photo
              </p>
              <button className="ct-btn ct-btn-primary w-full" onClick={() => onReady(result)}>
                Open in studio <ArrowRight size={17} />
              </button>
              <button className="ct-btn w-full" onClick={() => setResult(null)}>Change garment type</button>
            </div>
          ) : (
            <>
              <fieldset className="space-y-2">
                <legend className="mb-2 text-sm font-semibold">What kind of garment is it?</legend>
                {GARMENTS.map((garment) => (
                  <button key={garment.id} className="ct-tile block w-full px-4 py-2.5 text-left text-sm font-medium" aria-pressed={garmentId === garment.id} onClick={() => setGarmentId(garment.id)}>
                    {garment.name}
                  </button>
                ))}
              </fieldset>
              <button className="ct-btn ct-btn-primary" disabled={!photo} onClick={build}>
                Build my garment
              </button>
            </>
          )}
          {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        </div>
      </div>
    </Dialog>
  );
}
