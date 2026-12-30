import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function OrderConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-3xl font-bold mb-4">Order Not Found</h1>
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        {/* Success Animation */}
        <div className="text-center mb-8 animate-fade-in-down">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl" />
              <CheckCircle
                size={80}
                className="text-emerald-400 relative animate-scale-in-up"
              />
            </div>
          </div>

          <h1 className="text-4xl font-bold text-white mb-2">
            Order Confirmed!
          </h1>
          <p className="text-slate-400 mb-8">
            Thank you for your purchase. Your order has been received.
          </p>
        </div>

        {/* Order Details */}
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/20 mb-8 animate-fade-in-up">
          <div className="grid gap-6 sm:grid-cols-2 mb-8">
            <div>
              <p className="text-slate-400 text-sm mb-2">Order Number</p>
              <p className="text-2xl font-bold text-emerald-400 font-mono">
                {order.id}
              </p>
            </div>
            <div>
              <p className="text-slate-400 text-sm mb-2">Order Date</p>
              <p className="text-2xl font-bold text-white">{order.date}</p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <h2 className="text-lg font-semibold text-white mb-4">
              Customer Information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 text-slate-300">
              <div>
                <p className="text-sm text-slate-400 mb-1">Name</p>
                <p className="font-medium">{order.customer.name}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Email</p>
                <p className="font-medium">{order.customer.email}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-sm text-slate-400 mb-1">Shipping Address</p>
                <p className="font-medium">{order.customer.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/20 mb-8 animate-fade-in-up">
          <h2 className="text-lg font-semibold text-white mb-4">Order Items</h2>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div
                key={`${item.id}-${item.color}-${item.size}`}
                className="flex justify-between items-center pb-3 border-b border-white/5 last:border-b-0"
              >
                <div>
                  <p className="text-white font-medium">{item.name}</p>
                  <p className="text-sm text-slate-400">
                    {item.color} - {item.size} qty:{item.quantity}
                  </p>
                </div>
                <p className="text-emerald-300 font-semibold">
                  GH₵ {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 mt-6 pt-4 flex justify-between items-center">
            <span className="font-semibold text-white">Total</span>
            <span className="text-2xl font-bold text-emerald-400">
              GH₵ {order.total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Info Message */}
        <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-6 mb-8 animate-fade-in-up">
          <p className="text-emerald-300">
            ✓ A confirmation email has been sent to{" "}
            <strong>{order.customer.email}</strong>
          </p>
          <p className="text-slate-400 text-sm mt-2">
            Track your order status in your account dashboard.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => navigate("/dashboard/orders")}
            className="flex-1 flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-4 font-semibold text-slate-950 transition hover:bg-emerald-400 hover:-translate-y-1"
          >
            View Orders
            <ArrowRight size={20} />
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            className="flex-1 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-400"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
