import { useState } from "react";
import { INK_COLORS, isHex } from "../data/colors";

export function Section({ title, hint, children }) {
  return (
    <section className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        {hint && <p className="mt-0.5 text-[13px] leading-snug text-(--muted)">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

export function Slider({ label, value, display, ...props }) {
  return (
    <label className="block">
      <span className="flex justify-between text-[13px]">
        <span className="text-(--muted)">{label}</span>
        <span className="tabular-nums">{display ?? value}</span>
      </span>
      <input type="range" value={value} {...props} />
    </label>
  );
}

/** Native color picker plus a hex field that only commits complete values. */
export function CustomColor({ label, value, onChange }) {
  const [draft, setDraft] = useState(null);

  const type = (event) => {
    const raw = event.target.value.trim();
    const hex = raw.startsWith("#") ? raw : `#${raw}`;
    setDraft(raw);
    if (isHex(hex)) onChange(hex.toLowerCase());
  };

  return (
    <div className="flex items-center gap-2">
      <span className="relative h-10 w-12 shrink-0 overflow-hidden rounded-xl border border-(--line)" style={{ background: value }}>
        <input
          type="color"
          aria-label={`${label} picker`}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </span>
      <input
        className="ct-field uppercase"
        aria-label={`${label} hex code`}
        value={draft ?? value}
        maxLength={7}
        spellCheck={false}
        onChange={type}
        onBlur={() => setDraft(null)}
      />
    </div>
  );
}

export function InkPicker({ value, onChange }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-8 gap-2">
        {INK_COLORS.map((hex) => (
          <button
            key={hex}
            className="ct-swatch"
            style={{ background: hex }}
            aria-label={`Color ${hex}`}
            aria-pressed={value === hex}
            onClick={() => onChange(hex)}
          />
        ))}
      </div>
      <CustomColor label="Custom color" value={value} onChange={onChange} />
    </div>
  );
}
