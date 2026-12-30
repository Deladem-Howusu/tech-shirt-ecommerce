import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Trash2 } from "lucide-react";

export default function CartSection() {
  const navigate = useNavigate();
  const { items, total, removeFromCart, updateQuantity } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 px-4 py-16 sm:px-6 lg:px-8 text-center text-slate-300">
        <div className="mx-auto max-w-xl rounded-3xl bg-slate-900/80 border border-white/10 p-10 shadow-2xl shadow-black/20 animate-fade-in-up">
          <img
            src="/empty-cart.png"
            alt="Empty cart"
            className="mx-auto w-64 opacity-80"
          />
          <h2 className="mt-8 text-3xl font-semibold text-white">
            Your cart is empty
          </h2>
          <p className="mt-4 text-body-md text-slate-400">
            Browse the shop and add your favorite t-shirts to your cart.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-emerald-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 hover:-translate-y-0.5"
          >
            Continue shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="rounded-4xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl animate-fade-in-up">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-accent text-emerald-400 mb-2">Shopping Cart</p>
              <h1 className="text-xl text-white">
                Review items before checkout
              </h1>
            </div>
            <div className="rounded-3xl bg-slate-800/80 px-5 py-3 text-slate-300 shadow-inner shadow-slate-900/20">
              <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                Items in cart
              </p>
              <p className="mt-2 text-2xl font-semibold text-white">
                {items.length}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <div className="space-y-6">
            {items.map((item, index) => (
              <div
                key={`${item.id}-${item.color}-${item.size}`}
                className="group rounded-3xl border border-white/10 bg-slate-900/90 p-5 shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="flex gap-4 sm:gap-6">
                  <img
                    src={
                      item.image.startsWith("data:")
                        ? item.image
                        : `/${item.image}`
                    }
                    alt={item.name}
                    className="h-28 w-28 rounded-3xl object-cover bg-slate-800"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-white">
                        {item.name}
                      </h2>
                      <p className="text-caption text-slate-400 mt-1">
                        {item.color} - {item.size}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2 rounded-3xl bg-slate-950/80 px-3 py-2 text-sm text-slate-300">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="rounded-full bg-white/10 px-3 py-1 transition hover:bg-white/20"
                        >
                          -
                        </button>
                        <span className="min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="rounded-full bg-white/10 px-3 py-1 transition hover:bg-white/20"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="inline-flex items-center gap-2 text-caption text-slate-400 transition hover:text-red-400"
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between text-right">
                    <p className="text-sm font-medium text-emerald-300">
                      GH₵ {(item.price * item.quantity).toFixed(2)}
                    </p>
                    <span className="rounded-full bg-slate-950/80 px-3 py-1 text-xs uppercase tracking-[0.15em] text-slate-400">
                      {item.quantity} pcs
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="space-y-6 rounded-4xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20 animate-slide-in-right h-fit sticky top-8">
            <div className="rounded-3xl bg-slate-950/80 p-6 border border-white/10">
              <h2 className="text-lg font-semibold text-white">
                Order Summary
              </h2>
              <div className="mt-6 space-y-4 text-slate-300">
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Subtotal</span>
                  <span>GH₵ {total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Shipping</span>
                  <span>GH₵ 0.00</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Discount</span>
                  <span>- GH₵ 0.00</span>
                </div>
                <div className="h-px bg-white/5" />
                <div className="flex justify-between text-base font-semibold text-white">
                  <span>Total</span>
                  <span>GH₵ {total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate("/dashboard/checkout")}
              className="w-full rounded-3xl bg-emerald-500 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 hover:-translate-y-0.5 active:scale-95"
            >
              Proceed to Checkout
            </button>

            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-slate-400">
              <p className="font-medium text-slate-200">Free shipping</p>
              <p className="mt-2 text-sm leading-6">
                Orders above GH₵ 100 qualify for free expedited shipping.
              </p>
            </div>

            <button
              onClick={() => navigate("/dashboard")}
              className="w-full rounded-3xl border border-white/20 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-white/40 hover:text-white"
            >
              Continue Shopping
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
