const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export default function SizeFilter({
  selectedSizes = ["S", "M", "L"],
  toggleSize = () => {},
  resetSizes = () => {},
}) {
  return (
    <div className="rounded-3xl bg-[#161616] border border-white/10 px-4 py-4 shadow-lg shadow-black/30">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-100">Shirt Size</h3>
        <button
          onClick={resetSizes}
          className="text-xs uppercase tracking-[0.25em] text-emerald-300 transition hover:text-emerald-200"
        >
          Reset
        </button>
      </div>

      <div className="space-y-3">
        {SIZES.map((size) => {
          const checked = selectedSizes.includes(size);
          return (
            <button
              type="button"
              key={size}
              onClick={() => toggleSize(size)}
              className={`flex w-full items-center justify-between rounded-2xl border px-3 py-3 text-sm transition ${
                checked
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-200"
                  : "border-white/10 bg-slate-950 text-slate-300 hover:border-white/20"
              }`}
            >
              <span className="font-medium">{size}</span>
              <span className="text-[11px] text-slate-400">
                {checked ? "Selected" : "Tap to select"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
