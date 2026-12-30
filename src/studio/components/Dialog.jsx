import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/** Modal built on the native <dialog>, which handles focus and Escape. */
export default function Dialog({ title, onClose, width = "32rem", children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector("[data-autofocus]")?.focus();
  }, []);

  return (
    <dialog
      ref={ref}
      className="ct-dialog ct-scroll"
      style={{ "--dialog-width": width }}
      aria-label={title}
      onClose={onClose}
      onPointerDown={(event) => event.target === ref.current && onClose()}
    >
      <div className="p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="ct-title text-base font-semibold sm:text-lg">{title}</h2>
          <button className="ct-btn ct-btn-icon" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
