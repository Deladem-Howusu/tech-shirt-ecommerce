import { useState } from "react";
import { ArrowRight, Check, Eye, LayoutGrid, Redo2, RotateCcw, Save, Undo2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { renderSnapshot } from "../engine/snapshot";
import { saveDesign } from "../services/designStorage";
import { useStudio } from "../state/studioContext";
import Dialog from "./Dialog";

function SaveDialog({ onClose }) {
  const { design, dispatch } = useStudio();
  const [name, setName] = useState(design.id ? design.name : "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const view = design.elements[0]?.view ?? "front";
      const thumbnail = await renderSnapshot({
        garmentId: design.garmentId, view, color: design.color.hex, elements: design.elements, width: 240,
      });
      const saved = await saveDesign({ ...design, name: name.trim() || "Untitled design" }, thumbnail);
      dispatch({ type: "saved", id: saved.id, name: saved.name });
      toast.success("Design saved on this device");
      onClose();
    } catch (problem) {
      setError(problem.message);
      setSaving(false);
    }
  };

  return (
    <Dialog title="Save design" onClose={onClose} width="26rem">
      <form onSubmit={save} className="space-y-4">
        <label className="block space-y-2 text-sm">
          <span>Design name</span>
          <input className="ct-field" data-autofocus maxLength={50} placeholder="Hall week hoodie" value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <p className="text-[13px] leading-snug text-(--muted)">
          Designs are kept in this browser only. Clearing your browser data removes them.
        </p>
        {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        <button className="ct-btn ct-btn-primary w-full" disabled={saving}>
          <Check size={17} /> {saving ? "Saving" : "Save design"}
        </button>
      </form>
    </Dialog>
  );
}

export default function Toolbar({ onExit, onPreview, onContinue }) {
  const { state, design, dispatch, clearAll } = useStudio();
  const [saving, setSaving] = useState(false);

  return (
    <header className="flex h-15 shrink-0 items-center gap-1.5 border-b border-(--line) bg-(--panel) px-3 sm:gap-2 sm:px-4">
      <Link to="/dashboard" className="ct-title mr-1 text-sm font-semibold sm:text-[15px]" aria-label="Campus Tees shop">
        Campus<span className="text-(--brand-bright)">Tees</span>
      </Link>
      <button className="ct-btn ct-btn-icon lg:w-auto lg:px-3.5" onClick={onExit} aria-label="All designs">
        <LayoutGrid size={17} /> <span className="hidden lg:inline">Designs</span>
      </button>
      <span className="hidden min-w-0 flex-1 truncate px-2 text-sm text-(--muted) md:block">{design.name}</span>
      <span className="flex-1 md:hidden" />
      <button className="ct-btn ct-btn-icon" aria-label="Undo" title="Undo (Ctrl+Z)" disabled={!state.past.length} onClick={() => dispatch({ type: "undo" })}>
        <Undo2 size={17} />
      </button>
      <button className="ct-btn ct-btn-icon" aria-label="Redo" title="Redo (Ctrl+Shift+Z)" disabled={!state.future.length} onClick={() => dispatch({ type: "redo" })}>
        <Redo2 size={17} />
      </button>
      <button className="ct-btn ct-btn-icon hidden! sm:inline-flex!" aria-label="Reset" title="Remove all designs" disabled={!design.elements.length} onClick={clearAll}>
        <RotateCcw size={17} />
      </button>
      <button className="ct-btn ct-btn-icon lg:w-auto lg:px-3.5" aria-label="Save design" onClick={() => setSaving(true)}>
        <Save size={17} /> <span className="hidden lg:inline">Save</span>
      </button>
      <button className="ct-btn ct-btn-icon lg:w-auto lg:px-3.5" aria-label="Preview" onClick={onPreview}>
        <Eye size={17} /> <span className="hidden lg:inline">Preview</span>
      </button>
      <button className="ct-btn ct-btn-primary px-3! sm:px-4!" aria-label="Continue" onClick={onContinue}>
        <span className="hidden sm:inline">Continue</span> <ArrowRight size={17} />
      </button>
      {saving && <SaveDialog onClose={() => setSaving(false)} />}
    </header>
  );
}
