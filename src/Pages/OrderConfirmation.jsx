import { Link, useLocation } from "react-router-dom";
import "../home.css";
import "../my-pages.css";
import EmptyRail from "../Component/EmptyRail";
import OrderSummary from "../Component/OrderSummary";
import SummaryItems from "../Component/SummaryItems";

export default function OrderConfirmation() {
  const order = useLocation().state?.order;

  return (
    <section className="my-page">
      <div className="home-wrap">
        {order ? (
          <div className="cart-layout">
            <div className="confirmed">
              <h1>Order placed</h1>
              <p>
                Thank you, {order.customer.name}. We're getting your order
                ready.
              </p>
              <dl>
                <dt>Order number</dt>
                <dd>{order.id}</dd>
                <dt>Date</dt>
                <dd>{order.date}</dd>
                <dt>Deliver to</dt>
                <dd>{order.customer.address}</dd>
                <dt>Email</dt>
                <dd>{order.customer.email}</dd>
                <dt>Payment</dt>
                <dd>{order.payment.network}</dd>
              </dl>
              <div className="hero-actions">
                <Link to="/dashboard/orders" className="home-button is-ink">
                  View your orders
                </Link>
                <Link to="/dashboard" className="home-button is-line">
                  Keep shopping
                </Link>
              </div>
            </div>
            <OrderSummary
              total={order.total}
              before={<SummaryItems items={order.items} />}
            />
          </div>
        ) : (
          <EmptyRail
            title="No order here"
            text="Placed one already? You'll find it in your orders."
            action="View your orders"
            to="/dashboard/orders"
          />
        )}
      </div>
    </section>
  );
}
