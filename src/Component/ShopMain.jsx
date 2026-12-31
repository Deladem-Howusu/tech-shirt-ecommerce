import { Check, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "../home.css";
import "../my-pages.css";
import {
  catalog,
  colorOptions,
  departmentOf,
  departmentOptions,
} from "../data/catalog";
import ProductCard from "./Card";
import EmptyRail from "./EmptyRail";

const SORTS = {
  recommended: { label: "Recommended", compare: () => 0 },
  priceLow: {
    label: "Price, low to high",
    compare: (a, b) => a.price - b.price,
  },
  priceHigh: {
    label: "Price, high to low",
    compare: (a, b) => b.price - a.price,
  },
  name: { label: "Name", compare: (a, b) => a.name.localeCompare(b.name) },
};

/** Filters live in the address, so links and the Back button keep them. */
function useShopFilters() {
  const [params, setParams] = useSearchParams();
  const set = (name, value) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true },
    );
  const sort = params.get("sort");
  return {
    query: params.get("q") ?? "",
    department: departmentOptions.find(
      ({ id }) => id === params.get("department"),
    ),
    color: colorOptions.find(({ name }) => name === params.get("color")),
    sort: Object.hasOwn(SORTS, sort ?? "") ? sort : "recommended",
    set,
    clear: () => setParams({}, { replace: true }),
  };
}

/**
 * The search box keeps its own text and copies it to the address after a short
 * pause. Address updates are too slow to type against and would drop letters.
 */
function useSearchText(query, save) {
  const [text, setText] = useState(query);
  const [saved, setSaved] = useState(query);
  const [previous, setPrevious] = useState(query);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  if (query !== previous) {
    setPrevious(query);
    // Changed by a link, the Back button or "Clear filters", not by typing.
    if (query !== saved) {
      setSaved(query);
      setText(query);
    }
  }

  const change = (value) => {
    setText(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setSaved(value);
      save(value);
    }, 250);
  };
  const reset = () => {
    clearTimeout(timer.current);
    setText("");
    setSaved("");
  };
  return { text, change, reset };
}

function ShopMain() {
  const { query, department, color, sort, set, clear } = useShopFilters();
  const [showFilters, setShowFilters] = useState(false);
  const search = useSearchText(query, (value) => set("q", value));
  const words = search.text.toLowerCase().split(/\s+/).filter(Boolean);

  const shown = catalog
    .filter((product) => {
      const productDepartment = departmentOptions.find(
        ({ id }) => id === departmentOf(product),
      );
      const text =
        `${product.name} ${product.description} ${product.color} ${productDepartment.name}`.toLowerCase();
      return (
        (!department || productDepartment === department) &&
        (!color || product.color === color.name) &&
        words.every((word) => text.includes(word))
      );
    })
    .sort(SORTS[sort].compare);

  return (
    <section className="my-page">
      <div className="home-wrap">
        <header className="shop-head">
          <div>
            <h1>{department ? department.name : "The shop"}</h1>
            <p>
              {department
                ? department.line
                : "Every department, every shirt."}
            </p>
          </div>
          <label className="shop-search">
            <Search size={20} />
            <span className="sr-only">Search shirts</span>
            <input
              type="search"
              value={search.text}
              onChange={(event) => search.change(event.target.value)}
              placeholder="Search names and slogans"
            />
          </label>
        </header>

        <div className="shop-layout">
          <div className="shop-bar">
            <p aria-live="polite">
              {shown.length} {shown.length === 1 ? "shirt" : "shirts"}
            </p>
            {[
              department && ["department", department.name],
              color && ["color", color.name],
            ]
              .filter(Boolean)
              .map(([name, label]) => (
                <button
                  key={name}
                  type="button"
                  className="filter-tag"
                  aria-label={`Remove filter ${label}`}
                  onClick={() => set(name, null)}
                >
                  {label}
                  <X size={16} />
                </button>
              ))}
            <button
              type="button"
              className="filter-toggle"
              aria-expanded={showFilters}
              aria-controls="shop-filters"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>
            <label className="shop-sort">
              <span>Sort</span>
              <select
                aria-label="Sort"
                value={sort}
                onChange={(event) =>
                  set(
                    "sort",
                    event.target.value === "recommended"
                      ? null
                      : event.target.value,
                  )
                }
              >
                {Object.entries(SORTS).map(([value, { label }]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <aside
            id="shop-filters"
            className={`shop-filters ${showFilters ? "is-open" : ""}`}
            aria-label="Filters"
          >
            <h2>Department</h2>
            <ul>
              {[
                { id: null, name: "All", count: catalog.length },
                ...departmentOptions,
              ].map(({ id, name, count }) => (
                <li key={name}>
                  <button
                    type="button"
                    aria-pressed={(department?.id ?? null) === id}
                    onClick={() => {
                      set("department", id);
                      setShowFilters(false);
                    }}
                  >
                    {name}
                    <span>{count}</span>
                  </button>
                </li>
              ))}
            </ul>

            <h2>Color</h2>
            <div className="swatches">
              {colorOptions.map(({ name, hex }) => (
                <button
                  key={name}
                  type="button"
                  title={name}
                  aria-label={name}
                  aria-pressed={color?.name === name}
                  style={{ background: hex }}
                  onClick={() => {
                    set("color", color?.name === name ? null : name);
                    setShowFilters(false);
                  }}
                >
                  {color?.name === name && <Check size={18} strokeWidth={3} />}
                </button>
              ))}
            </div>
          </aside>

          {shown.length === 0 ? (
            <div>
              <EmptyRail
                title="No shirts match"
                text="Try fewer words, or another color or department."
                action="Clear filters"
                onAction={() => {
                  search.reset();
                  clear();
                }}
              />
            </div>
          ) : (
            <div className="shelf-grid">
              {shown.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ShopMain;
