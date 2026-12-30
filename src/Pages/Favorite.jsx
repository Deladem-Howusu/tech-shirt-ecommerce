import React, { useState, useEffect } from "react";
import { Oval } from "react-loader-spinner";
import { favoritesData } from "../data/products";
import { X, ShoppingBag, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Favorite() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      setFavorites(favoritesData);
      setLoading(false);
    }, 500);
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter((item) => item.id !== id);
    setFavorites(updated);
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900/80 p-10 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <Oval height={40} width={40} color="#34d399" ariaLabel="loading" />
        </div>
      </div>
    );

  return (
    <section className="min-h-screen bg-slate-950 px-4 py-10 sm:px-6 lg:px-8 text-slate-200">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="rounded-4xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl animate-fade-in-up">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-accent text-emerald-400">Favorites</p>
              <h1 className="text-2xl  pt-3    text-white">
                Your top picks in one place
              </h1>
            </div>
            <div className="rounded-3xl bg-slate-800/80 px-5 py-3 text-slate-300 shadow-inner shadow-slate-900/20">
              <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                Saved items
              </p>
              <p className="mt-2 text-2xl font-semibold text-white">
                {favorites.length}
              </p>
            </div>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="rounded-4xl border border-white/10 bg-slate-900/80 p-12 text-center shadow-2xl shadow-black/20 animate-fade-in-up">
            <p className="text-slate-400 text-body-lg">
              No favorites yet. Save your favorite tees to find them faster
              later.
            </p>
            <button
              onClick={() => navigate("/dashboard")}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <ShoppingBag size={18} />
              Browse shop
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {favorites.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 p-4 shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/30 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <button
                  onClick={() => removeFavorite(item.id)}
                  className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/90 text-slate-300 transition hover:bg-emerald-500 hover:text-white"
                  aria-label="Remove favorite"
                >
                  <X size={18} />
                </button>

                <div className="rounded-3xl bg-[#959384] p-4">
                  <img
                    src={`/${item.image}`}
                    alt={item.name}
                    className="h-56 w-full object-contain rounded-3xl"
                  />
                </div>

                <div className="mt-5 space-y-3">
                  <div className="space-y-1">
                    <h2 className="text-lg font-semibold text-white">
                      {item.name}
                    </h2>
                    <p className="text-caption text-slate-400 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <p className="rounded-full bg-emerald-500/10 px-3 py-2 text-sm font-semibold text-emerald-300">
                      GH₵ {item.price.toFixed(2)}
                    </p>
                    <button
                      onClick={() => navigate("/dashboard/cart")}
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                    >
                      <ArrowRight size={16} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
