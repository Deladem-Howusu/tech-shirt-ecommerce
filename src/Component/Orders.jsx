import React, { useEffect, useState } from "react";

const defaultOrders = [
  {
    id: "#73905828",
    date: "March 24, 2026",
    item: "Code & Coffee Tee",
    variant: "White, M",
    total: "GH₵32.98",
    status: "Pending",
    progress: "Preparing for shipment",
  },
  {
    id: "#73905829",
    date: "March 20, 2026",
    item: "React Campus Shirt",
    variant: "Navy, L",
    total: "GH₵45.50",
    status: "Shipped",
    progress: "In transit",
  },
  {
    id: "#73905830",
    date: "March 14, 2026",
    item: "Graphic Study Tee",
    variant: "Black, S",
    total: "GH₵29.80",
    status: "Delivered",
    progress: "Delivered to campus locker",
  },
  {
    id: "#73905831",
    date: "March 10, 2026",
    item: "Developer Hoodie",
    variant: "Grey, XL",
    total: "GH₵62.40",
    status: "Delivered",
    progress: "Delivered",
  },
];

const statusStyles = {
  Pending: "bg-amber-500/10 text-amber-300 border border-amber-500/20",
  Shipped: "bg-sky-500/10 text-sky-300 border border-sky-500/20",
  Delivered: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20",
};

export default function Orders() {
  const [orders, setOrders] = useState(defaultOrders);
  const [activeOrder, setActiveOrder] = useState(null);
  const [activeInvoice, setActiveInvoice] = useState(null);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    if (storedOrders.length) {
      const mappedOrders = storedOrders.map((order) => ({
        id: order.id,
        date: order.date,
        item: order.items?.[0]?.name || "Custom order",
        variant:
          order.items?.[0]?.color && order.items?.[0]?.size
            ? `${order.items[0].color}, ${order.items[0].size}`
            : "Custom",
        total: `GH₵ ${Number(order.total).toFixed(2)}`,
        status: "Pending",
        progress: "Order placed",
        paymentMethod: order.payment?.method || "Ghana Mobile Money",
        paymentNetwork: order.payment?.network || "MTN Mobile Money",
        invoiceItems: order.items,
        customer: order.customer,
      }));

      setOrders([...mappedOrders, ...defaultOrders]);
    }
  }, []);

  const statusSteps = {
    Pending: ["Order received", "Preparing for shipment", "Ready to dispatch"],
    Shipped: ["Order received", "In transit", "Out for delivery"],
    Delivered: ["Order received", "Delivered"],
  };

  const estimate = {
    Pending: "2-3 business days",
    Shipped: "1-2 business days",
    Delivered: "Delivered",
  };

  return (
    <section className="min-h-screen bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="rounded-4xl border border-white/10 bg-slate-900/20 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl animate-fade-in-up">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="text-accent text-emerald-400">My Orders</p>
              <h1 className="text-lg text-white">
                Track your latest purchases
              </h1>
            </div>
            <div className="rounded-3xl bg-slate-800/40 px-5 py-3 text-slate-300 shadow-inner shadow-slate-900/20">
              <p className="text-caption uppercase tracking-[0.10em] text-slate-400">
                Active orders
              </p>
              <p className="text-lg font-semibold text-white">
                {orders.length}
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10 shadow-lg shadow-black/10">
              <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                Pending
              </p>
              <p className="mt-3 text-3xl font-semibold text-amber-300">
                {orders.filter((order) => order.status === "Pending").length}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10 shadow-lg shadow-black/10">
              <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                Shipped
              </p>
              <p className="mt-3 text-3xl font-semibold text-sky-300">
                {orders.filter((order) => order.status === "Shipped").length}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10 shadow-lg shadow-black/10">
              <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                Delivered
              </p>
              <p className="mt-3 text-3xl font-semibold text-emerald-300">
                {orders.filter((order) => order.status === "Delivered").length}
              </p>
            </div>
          </div>
        </div>

        {activeOrder && (
          <div className="rounded-4xl border border-emerald-500/20 bg-slate-900/80 p-5 shadow-2xl shadow-black/20 animate-fade-in-up">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-400">
                  Tracking Details
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  {activeOrder.item}
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Order {activeOrder.id} • {activeOrder.date}
                </p>
              </div>
              <button
                onClick={() => setActiveOrder(null)}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-red-500/20 hover:text-white"
              >
                Hide tracking
              </button>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
                <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                  Current Status
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  {activeOrder.status}
                </p>
                <p className="text-sm text-slate-400 mt-2">
                  {activeOrder.progress}
                </p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
                <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                  Estimated Delivery
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  {estimate[activeOrder.status]}
                </p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
                <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                  Delivery Path
                </p>
                {statusSteps[activeOrder.status].map((step, index) => (
                  <div key={step} className="mt-4 flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold ${
                        index === statusSteps[activeOrder.status].length - 1
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-300"
                          : "border-white/10 text-slate-400"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <p className="text-sm text-slate-200">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeInvoice && (
          <div className="rounded-4xl border border-sky-500/20 bg-slate-900/80 p-8 shadow-2xl shadow-black/20 animate-fade-in-up">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-sky-400">
                  Invoice
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  Order {activeInvoice.id}
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  {activeInvoice.date}
                </p>
              </div>
              <button
                onClick={() => setActiveInvoice(null)}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white"
              >
                Close invoice
              </button>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
                <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                  Payment
                </p>
                <p className="mt-3 font-semibold text-white">
                  {activeInvoice.paymentNetwork}
                </p>
                <p className="text-sm text-slate-400 mt-2">
                  {activeInvoice.paymentMethod}
                </p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
                <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                  Customer
                </p>
                <p className="mt-3 font-semibold text-white">
                  {activeInvoice.customer?.name || "Guest"}
                </p>
                <p className="text-sm text-slate-400 mt-2">
                  {activeInvoice.customer?.email || "No email provided"}
                </p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
                <p className="text-caption uppercase tracking-[0.18em] text-slate-400">
                  Total Paid
                </p>
                <p className="mt-3 text-3xl font-semibold text-emerald-300">
                  {activeInvoice.total}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-3xl bg-slate-950/80 p-6 border border-white/10">
              <h3 className="text-sm uppercase tracking-[0.18em] text-slate-400">
                Invoice details
              </h3>
              <div className="mt-4 space-y-4">
                {activeInvoice.invoiceItems?.length ? (
                  activeInvoice.invoiceItems.map((item, index) => (
                    <div
                      key={`${item.id}-${index}`}
                      className="grid gap-2 sm:grid-cols-2"
                    >
                      <div>
                        <p className="font-semibold text-white">{item.name}</p>
                        <p className="text-sm text-slate-400">
                          {item.color} - {item.size}
                        </p>
                        <p className="text-sm text-slate-500">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="text-right font-semibold text-emerald-300">
                        GH₵ {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="text-slate-400">
                    No line items available for this order.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {orders.map((order, index) => (
            <div
              key={order.id}
              className="group rounded-3xl border border-white/10 bg-slate-900/50 p-6 shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/30 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-caption text-slate-400">Order ID</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">
                    {order.id}
                  </h2>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status]}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-950/80 p-4 border border-white/5">
                    <p className="text-caption text-slate-400">Placed</p>
                    <p className="mt-2 font-medium text-slate-200">
                      {order.date}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-4 border border-white/5">
                    <p className="text-caption text-slate-400">Order total</p>
                    <p className="mt-2 font-medium text-slate-200">
                      {order.total}
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl bg-slate-950/80 p-4 border border-white/5">
                  <p className="text-caption text-slate-400">Item</p>
                  <p className="mt-2 font-medium text-white">{order.item}</p>
                  <p className="text-sm text-slate-500 mt-1">{order.variant}</p>
                </div>

                <div className="rounded-3xl bg-slate-950/80 p-4 border border-white/5">
                  <p className="text-caption text-slate-400">Fulfillment</p>
                  <p className="mt-2 font-medium text-slate-200">
                    {order.progress}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setActiveOrder(order)}
                  className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 hover:-translate-y-0.5"
                >
                  Track order
                </button>
                <button
                  onClick={() => setActiveInvoice(order)}
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-emerald-500/40 hover:text-white"
                >
                  View invoice
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
