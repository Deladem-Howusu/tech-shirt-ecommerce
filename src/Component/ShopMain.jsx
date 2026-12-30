import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import ProductCard from "./Card";
import PriceRange from "./PriceRange";
import SizeFilter from "./SizeFilter";
import { SlidersHorizontal, X } from "lucide-react";

const categories = [
  "All",
  "Technology and Engineering",
  "Arts and Humanities",
  "Science and Health",
  "Business and Economics",
  "Education",
  "Law and Public Policy",
  "Lifestyle",
];

const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "priceLow", label: "Price: Low to High" },
  { value: "priceHigh", label: "Price: High to Low" },
];

function ShopMain({ shirts }) {
  const { searchQuery = "", setSearchQuery = () => {} } =
    useOutletContext() ?? {};
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1500);
  const [selectedSizes, setSelectedSizes] = useState(["S", "M", "L"]);
  const [sortBy, setSortBy] = useState("recommended");

  const filteredShirts = shirts
    .filter((shirt) => {
      const category = shirt.category ?? "Technology and Engineering";
      const matchesCategory =
        selectedCategory === "All" || category === selectedCategory;
      const text =
        `${shirt.name} ${shirt.description} ${category}`.toLowerCase();
      const matchesSearch = text.includes(searchQuery.toLowerCase());
      const matchesPrice = shirt.price >= minPrice && shirt.price <= maxPrice;
      const matchesSize =
        selectedSizes.length === 0 ||
        shirt.sizes.some((size) => selectedSizes.includes(size));
      return matchesCategory && matchesSearch && matchesPrice && matchesSize;
    })
    .sort((a, b) => {
      if (sortBy === "priceLow") return a.price - b.price;
      if (sortBy === "priceHigh") return b.price - a.price;
      return a.id - b.id;
    });

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size)
        ? prev.filter((current) => current !== size)
        : [...prev, size],
    );
  };

  const resetFilters = () => {
    setSelectedCategory("All");
    setMinPrice(0);
    setMaxPrice(1500);
    setSelectedSizes(["S", "M", "L"]);
    setSortBy("recommended");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen shop bg-[#0f0f0f] text-slate-100">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="rounded-4xl border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-400">
                Shop the drop
              </p>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">
                Find your next campus statement tee.
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-slate-400">
                Search, browse, and filter the latest student apparel in one
                place. Use sorting, price range, and size selection to narrow
                down your perfect fit.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 shadow-xl shadow-black/20">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Search products
              </label>
              <div className="flex items-center gap-2 rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 shadow-inner shadow-black/20">
                <SlidersHorizontal className="h-5 w-5 text-emerald-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search for names, slogans, or styles"
                  className="w-full bg-transparent text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="rounded-full bg-emerald-500/15 px-3 py-2 text-xs text-emerald-300 transition hover:bg-emerald-500/25"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-4xl border border-white/10 bg-slate-950/80 shadow-2xl shadow-black/30">
          <div className="space-y-4 border-b border-white/10 bg-slate-900/90 px-4 py-4 flex flex-col sm:items-center sm:justify-between sm:gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                        : "bg-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="text-sm text-slate-400">
                {filteredShirts.length} product
                {filteredShirts.length === 1 ? "" : "s"} found
              </div>
              <div className="flex items-center gap-2 rounded-3xl border border-white/10 bg-slate-950/80 px-3 py-2 text-sm text-slate-200 shadow-inner shadow-black/20">
                <label htmlFor="sort" className="text-slate-400">
                  Sort by
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="rounded-2xl bg-transparent px-1 py-1 text-xs text-slate-200 outline-none"
                >
                  {sortOptions.map((option) => (
                    <option
                      className="text-gray-700"
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[18rem_1fr] px-4 py-6 lg:px-6">
            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-4">
                <div className="rounded-3xl border border-white/10 bg-slate-900/85 p-5 shadow-xl shadow-black/20">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-base font-semibold text-white">
                      Filters
                    </h2>
                    <button
                      onClick={resetFilters}
                      className="text-xs uppercase tracking-[0.25em] text-slate-400 transition hover:text-white"
                    >
                      Reset
                    </button>
                  </div>
                  <PriceRange
                    minPrice={minPrice}
                    maxPrice={maxPrice}
                    onMinChange={(value) => setMinPrice(value)}
                    onMaxChange={(value) => setMaxPrice(value)}
                    onReset={() => {
                      setMinPrice(0);
                      setMaxPrice(1500);
                    }}
                  />
                  <SizeFilter
                    selectedSizes={selectedSizes}
                    toggleSize={toggleSize}
                    resetSizes={() => setSelectedSizes([])}
                  />
                </div>
              </div>
            </aside>

            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-slate-300 shadow-xl shadow-black/20 lg:hidden">
                <button
                  onClick={() => setShowFilters(true)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-400/90"
                >
                  <SlidersHorizontal size={16} />
                  Filters
                </button>
                <button
                  onClick={resetFilters}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
                >
                  Reset
                </button>
              </div>

              {filteredShirts.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/80 p-8 text-center text-slate-300 shadow-inner shadow-black/20">
                  <p className="text-xl font-semibold text-white">
                    No results found
                  </p>
                  <p className="mt-3 text-sm text-slate-400">
                    Try expanding the price range or adjusting your search
                    terms.
                  </p>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2  lg:grid-cols-3">
                  {filteredShirts.map((shirt, index) => (
                    <div
                      key={shirt.id}
                      className="animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.05}s`, opacity: 0 }}
                    >
                      <ProductCard
                        image={shirt.image}
                        title={shirt.name}
                        price={shirt.price}
                        key={shirt.id}
                        product={shirt}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showFilters && (
        <>
          <div
            onClick={() => setShowFilters(false)}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          />
          <div className="fixed inset-y-0 left-0 z-50 w-full max-w-sm bg-[#0f0f0f] p-5 shadow-2xl shadow-black/60 sm:w-[min(28rem,100%)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Filters</h2>
              <button onClick={() => setShowFilters(false)}>
                <X className="text-gray-300" />
              </button>
            </div>
            <div className="space-y-4 overflow-y-auto pr-1">
              <button
                onClick={resetFilters}
                className="w-full rounded-2xl border border-white/10 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300 transition hover:bg-emerald-500/15"
              >
                Reset all filters
              </button>
              <PriceRange
                minPrice={minPrice}
                maxPrice={maxPrice}
                onMinChange={(value) => setMinPrice(value)}
                onMaxChange={(value) => setMaxPrice(value)}
                onReset={() => {
                  setMinPrice(0);
                  setMaxPrice(1500);
                }}
              />
              <SizeFilter
                selectedSizes={selectedSizes}
                toggleSize={toggleSize}
                resetSizes={() => setSelectedSizes([])}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ShopMain;
