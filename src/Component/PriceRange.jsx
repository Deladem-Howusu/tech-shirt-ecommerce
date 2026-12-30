export default function PriceRange({
  minPrice = 0,
  maxPrice = 1500,
  onMinChange = () => {},
  onMaxChange = () => {},
  onReset = () => {},
  min = 0,
  max = 1500,
}) {
  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxPrice - 50);
    onMinChange(value);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minPrice + 50);
    onMaxChange(value);
  };

  const minPercent = ((minPrice - min) / (max - min)) * 100;
  const maxPercent = ((maxPrice - min) / (max - min)) * 100;

  return (
    <div className="w-full rounded-3xl bg-[#161616] border border-white/10 px-4 py-4 shadow-lg shadow-black/30">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-semibold text-sm text-slate-100">Price Range</h3>
          <p className="text-xs text-slate-500">Adjust your preferred budget</p>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-emerald-300 transition hover:text-emerald-200"
        >
          Reset
        </button>
      </div>

      <div className="relative h-10">
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-slate-800" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-emerald-500"
          style={{
            left: `${minPercent}%`,
            width: `${Math.max(maxPercent - minPercent, 0)}%`,
          }}
        />

        <input
          type="range"
          min={min}
          max={max}
          value={minPrice}
          onChange={handleMinChange}
          className="absolute inset-0 w-full h-full appearance-none bg-transparent pointer-events-auto"
          aria-label="Minimum price"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={maxPrice}
          onChange={handleMaxChange}
          className="absolute inset-0 w-full h-full appearance-none bg-transparent pointer-events-auto"
          aria-label="Maximum price"
        />

        <div
          className="absolute -top-7 left-0 -translate-x-1/2 rounded-full bg-slate-800 px-2 py-1 text-[11px] text-slate-200 shadow-lg shadow-black/30"
          style={{ left: `${minPercent}%` }}
        >
          ${minPrice}
        </div>
        <div
          className="absolute -top-7 right-0 -translate-x-1/2 rounded-full bg-slate-800 px-2 py-1 text-[11px] text-slate-200 shadow-lg shadow-black/30"
          style={{ left: `${maxPercent}%` }}
        >
          ${maxPrice}
        </div>
      </div>
    </div>
  );
}
