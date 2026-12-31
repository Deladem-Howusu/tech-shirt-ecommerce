import { ArrowRight, Truck, X } from "lucide-react";
import { Link } from "react-router-dom";
import "../home.css";
import "../my-pages.css";
import { useCart } from "../context/CartContext";
import { imageUrl, money } from "../utils/shop";
import EmptyRail from "./EmptyRail";
import OrderSummary from "./OrderSummary";
import Stepper from "./Stepper";

function CartLine({ item }) {
  const { removeFromCart, updateQuantity } = useCart();
  const label = `${item.name}, ${item.color}, ${item.size}`;
  const custom = Boolean(item.customDesign);

  return (
    <li className="cart-line">
      <img src={imageUrl(item.image)} alt="" className="thumb" />
      <div className="cart-line-info">
        <h2>
          {custom ? (
            item.name
          ) : (
            <Link to={`/dashboard/product/${item.id}`}>{item.name}</Link>
          )}
        </h2>
        <p>
          {item.color}, size {item.size}
        </p>
        {item.quantity > 1 && <p>{money(item.price)} each</p>}
      </div>
      <Stepper
        value={item.quantity}
        onChange={(quantity) => updateQuantity(item, quantity)}
        label={`Quantity of ${label}`}
      />
      <p className="cart-line-price">{money(item.price * item.quantity)}</p>
      <button
        type="button"
        className="icon-button"
        aria-label={`Remove ${label}`}
        onClick={() => removeFromCart(item)}
      >
        <X size={18} />
      </button>
    </li>
  );
}

export default function CartSection() {
  const { items, total } = useCart();
  const pieces = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="my-page">
      <div className="home-wrap">
        <header className="my-head">
          <h1>Your cart</h1>
          {pieces > 0 && (
            <p>
              {pieces} {pieces === 1 ? "piece" : "pieces"}
            </p>
          )}
        </header>

        {items.length === 0 ? (
          <EmptyRail
            title="Nothing in here yet"
            text="Pick a shirt from your department, or design your own."
          />
        ) : (
          <div className="cart-layout">
            <ul>
              {items.map((item) => (
                <CartLine
                  key={`${item.id}-${item.color}-${item.size}`}
                  item={item}
                />
              ))}
            </ul>

            <OrderSummary total={total}>
              <Link to="/dashboard/checkout" className="home-button is-gold">
                Check out
                <ArrowRight size={18} />
              </Link>
              <Link to="/dashboard" className="cart-back">
                Keep shopping
              </Link>
              <p>
                <Truck size={18} />
                Free delivery on UCC campus
              </p>
            </OrderSummary>
          </div>
        )}
      </div>
    </section>
  );
}
