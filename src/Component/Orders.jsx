import { Check, ChevronDown, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../home.css";
import "../my-pages.css";
import { useCart } from "../context/CartContext";
import { sampleOrders } from "../data/sampleOrders";
import { imageUrl, money } from "../utils/shop";
import EmptyRail from "./EmptyRail";

const STEPS = ["Placed", "Shipped", "Delivered"];

const STATUS = {
  Pending: { step: 0, note: "We're getting it ready. Usually 2 to 3 business days." },
  Shipped: { step: 1, note: "On its way. Usually 1 to 2 business days." },
  Delivered: { step: 2, note: "Delivered." },
};

const FILTERS = ["All", "Pending", "Shipped", "Delivered"];

function loadOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem("orders"));
    if (Array.isArray(saved) && saved.length > 0) {
      return saved
        .map((order) => ({ ...order, status: order.status ?? "Pending" }))
        .reverse();
    }
  } catch {
    // Unreadable data is treated as no orders.
  }
  return sampleOrders;
}

function Progress({ step }) {
  return (
    <ol className="progress">
      {STEPS.map((name, index) => (
        <li
          key={name}
          className={index <= step ? "is-done" : ""}
          aria-current={index === step ? "step" : undefined}
        >
          <span>{index <= step && <Check size={13} strokeWidth={3.5} />}</span>
          {name}
        </li>
      ))}
    </ol>
  );
}

function OrderCard({ order }) {
  const [open, setOpen] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { step, note } = STATUS[order.status];
  const pieces = order.items.reduce((sum, item) => sum + item.quantity, 0);

  const buyAgain = () => {
    order.items.forEach((item) => addToCart(item));
    navigate("/dashboard/cart");
  };

  return (
    <li className="order">
      <div className="order-main">
        <div className="order-thumbs">
          {order.items.slice(0, 3).map((item) => (
            <img
              key={`${item.id}-${item.color}-${item.size}`}
              src={imageUrl(item.image)}
              alt=""
              className="thumb"
            />
          ))}
        </div>
        <div className="order-info">
          <h2>{order.items.map((item) => item.name).join(", ")}</h2>
          <p>
            {order.date}, order {order.id}
          </p>
          <p>
            {pieces} {pieces === 1 ? "piece" : "pieces"},{" "}
            <strong>{money(order.total)}</strong>
          </p>
        </div>
        <div className="order-status">
          <Progress step={step} />
          <p>{note}</p>
        </div>
      </div>

      <div className="order-actions">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Hide invoice" : "View invoice"}
          <ChevronDown size={18} />
        </button>
        <button type="button" onClick={buyAgain}>
          <RotateCcw size={16} />
          Buy again
        </button>
      </div>

      {open && (
        <div className="invoice">
          <table>
            <thead className="sr-only">
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={`${item.id}-${item.color}-${item.size}`}>
                  <td>
                    {item.name}
                    <small>
                      {item.color}, size {item.size}
                    </small>
                  </td>
                  <td>× {item.quantity}</td>
                  <td>{money(item.price * item.quantity)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2}>Total</td>
                <td>{money(order.total)}</td>
              </tr>
            </tfoot>
          </table>
          {order.customer && (
            <dl>
              <dt>Deliver to</dt>
              <dd>
                {order.customer.name}
                <br />
                {order.customer.address}
              </dd>
              <dt>Payment</dt>
              <dd>{order.payment.network}</dd>
              <dt>Email</dt>
              <dd>{order.customer.email}</dd>
            </dl>
          )}
        </div>
      )}
    </li>
  );
}

export default function Orders() {
  const [orders] = useState(loadOrders);
  const [filter, setFilter] = useState("All");
  const count = (name) =>
    name === "All"
      ? orders.length
      : orders.filter((order) => order.status === name).length;
  const shown = orders.filter(
    (order) => filter === "All" || order.status === filter,
  );

  return (
    <section className="my-page">
      <div className="home-wrap">
        <header className="my-head">
          <h1>Your orders</h1>
          <div className="order-filters" role="group" aria-label="Show orders">
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name} <span>{count(name)}</span>
              </button>
            ))}
          </div>
        </header>

        {orders[0].sample && (
          <p className="sample-note">
            These are sample orders. Yours will replace them after your first
            checkout.
          </p>
        )}

        {shown.length === 0 ? (
          <EmptyRail
            title={`No ${filter.toLowerCase()} orders`}
            text="Orders move here as their status changes."
          />
        ) : (
          <ul className="orders-list">
            {shown.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
