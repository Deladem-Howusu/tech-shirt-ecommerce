import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useState } from "react";
import {
  ArrowLeft,
  ShoppingBag,
  Palette,
  Heart,
  CheckCircle,
} from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === Number(id));

  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState("White");
  const [isFavorited, setIsFavorited] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product)
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-3xl font-semibold mb-2">Product not found</h1>
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
          >
            <ArrowLeft size={18} />
            Back to shop
          </button>
        </div>
      </div>
    );

  return (
    <section className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 text-slate-400 transition hover:text-emerald-400 fade-in-up"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back</span>
        </button>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* LEFT IMAGE */}
          <div
            className="relative fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="overflow-hidden rounded-4xl border border-white/10 bg-slate-900/80  shadow-2xl shadow-emerald-500/10 animate-scale-in-up">
              <img
                src={`/${product.image}`}
                alt={product.name}
                className="h-auto w-full max-h-[600px] object-cover transition duration-500 hover:scale-105"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -top-4 right-6 rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 shadow-lg shadow-emerald-500/30">
              In Stock
            </div>
          </div>

          {/* RIGHT DETAILS */}
          <div
            className="space-y-6 fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            {/* Category Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium   text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {product.category || "Tech & Engineering"}
            </div>

            {/* Title */}
            <div className="space-y-2">
              <h1 className="text-3xl font-adamina text-white">
                {product.name}
              </h1>
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="h-3 w-3 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500"
                      style={{
                        opacity: i < 4 ? 1 : 0.3,
                        clipPath:
                          "polygon(50% 0%, 100% 38%, 82% 100%, 50% 75%, 18% 100%, 0% 38%)",
                      }}
                    />
                  ))}
                </div>
                <span className="text-body-md text-slate-300">
                  (4.8 stars - 240 reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-6 shadow-lg shadow-emerald-500/10">
              <p className="text-caption uppercase tracking-[0.15em] text-emerald-300">
                Price
              </p>
              <p className="mt-2 text-xl font-figtree font-semibold text-emerald-400">
                GH₵ {product.price.toFixed(2)}
              </p>
            </div>

            {/* Description */}
            <p className="text-body-lg leading-relaxed text-slate-300 font-figtree">
              {product.description}
            </p>

            {/* Design Preview */}
            <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-4 font-mono text-sm text-emerald-400 shadow-lg shadow-black/20">
              <div className="flex items-center gap-2 text-slate-400 mb-3">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="text-xs">console.log("Perfect Design");</div>
            </div>

            {/* Color Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-body-md font-semibold text-white">Color</p>
                <span className="text-caption text-slate-400">
                  Selected: {color}
                </span>
              </div>
              <div className="flex gap-3">
                {["White", "Black", "Gray"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`rounded-3xl px-5 py-2 font-medium transition duration-300 ${
                      color === c
                        ? "border-2 border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-lg shadow-emerald-500/20"
                        : "border border-white/20 text-slate-300 hover:border-emerald-400/50 hover:text-white"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-body-md font-semibold text-white">Size</p>
                <span className="text-caption text-slate-400">
                  Selected: {size}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {["XS", "S", "M", "L", "XL", "XXL"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`rounded-2xl border py-3 font-semibold transition duration-300 ${
                      size === s
                        ? "border-2 border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-lg shadow-emerald-500/20"
                        : "border-white/20 text-slate-300 hover:border-emerald-400/50 hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-3">
              <p className="text-body-md font-semibold text-white">Quantity</p>
              <div className="inline-flex items-center gap-4 rounded-3xl border border-white/10 bg-slate-900/90 px-6 py-3 shadow-lg shadow-black/20">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition hover:bg-emerald-500 hover:text-white"
                >
                  −
                </button>
                <span className="w-8 text-center text-lg font-semibold">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition hover:bg-emerald-500 hover:text-white"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => {
                  addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: qty,
                    color,
                    size,
                  });
                  setAddedToCart(true);
                  setTimeout(() => setAddedToCart(false), 2000);
                }}
                className={`group flex flex-1 items-center justify-center gap-3 rounded-3xl px-8 py-4 font-semibold shadow-lg transition hover:-translate-y-0.5 active:scale-95 ${
                  addedToCart
                    ? "bg-emerald-500 text-slate-950 shadow-emerald-500/25"
                    : "bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-emerald-500/25"
                }`}
              >
                {addedToCart ? (
                  <>
                    <CheckCircle size={20} className="flex-shrink-0" />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={20} className="flex-shrink-0" />
                    Add to Cart
                  </>
                )}
              </button>
              <button
                onClick={() => setIsFavorited(!isFavorited)}
                className={`rounded-3xl px-6 py-4 font-semibold transition flex items-center justify-center duration-300 ${
                  isFavorited
                    ? "border-2 border-red-500 bg-red-500/20 text-red-300 shadow-lg shadow-red-500/20"
                    : "border border-white/20 text-slate-300 hover:border-red-500/50 hover:text-red-400"
                }`}
              >
                <Heart
                  size={20}
                  className="flex-shrink-0"
                  fill={isFavorited ? "currentColor" : "none"}
                />
              </button>
              <button
                onClick={() => navigate("/dashboard/design")}
                className="group flex flex-1 items-center justify-center gap-3 rounded-3xl border border-white/20 bg-white/5 px-8 py-4 font-semibold text-slate-200 backdrop-blur-sm transition hover:border-emerald-400/50 hover:bg-white/10 active:scale-95"
              >
                <Palette size={20} className="flex-shrink-0" />
                Customize
              </button>
            </div>

            {/* Info Cards */}
            <div className="mt-8 grid gap-3 rounded-3xl border border-white/10 bg-slate-900/50 p-6 shadow-lg shadow-black/20">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  ✓
                </div>
                <div>
                  <p className="font-semibold text-white">Premium Quality</p>
                  <p className="text-sm text-slate-400">100% organic cotton</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  ✓
                </div>
                <div>
                  <p className="font-semibold text-white">Fast Shipping</p>
                  <p className="text-sm text-slate-400">5-7 business days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  ✓
                </div>
                <div>
                  <p className="font-semibold text-white">Easy Returns</p>
                  <p className="text-sm text-slate-400">30-day return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div
          className="mt-20 space-y-10 fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="space-y-2">
            <p className="text-accent text-emerald-400">
              More From This Collection
            </p>
            <h2 className="text-3xl font-bold font-inter  text-gray-300">
              Similar {product.category || "Tech & Engineering"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((item, index) => (
              <div
                key={item.id}
                onClick={() => navigate(`/dashboard/product/${item.id}`)}
                className="group rounded-3xl border border-white/10 bg-slate-900/90 p-5 shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-2 hover:border-emerald-500/30 cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${0.35 + index * 0.08}s` }}
              >
                <div className="overflow-hidden rounded-2xl bg-slate-800">
                  <img
                    src={`/${item.image}`}
                    alt={item.name}
                    className="h-48 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="mt-4 space-y-2 font-gotesk">
                  <p className="font-semibold text-gray-300 transition group-hover:text-emerald-300 ">
                    {item.name}
                  </p>
                  <p className="text-sm font-semibold text-emerald-400">
                    GH₵ {item.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
