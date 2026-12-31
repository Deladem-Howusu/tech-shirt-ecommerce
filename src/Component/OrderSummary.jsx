import { money } from "../utils/shop";

/** Dark totals panel shared by the cart, checkout and confirmation pages. */
function OrderSummary({ total, before, children }) {
  return (
    <aside className="cart-summary" aria-label="Order summary">
      {before}
      <dl>
        <div>
          <dt>Subtotal</dt>
          <dd>{money(total)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>Free</dd>
        </div>
        <div className="is-total">
          <dt>Total</dt>
          <dd>{money(total)}</dd>
        </div>
      </dl>
      {children}
    </aside>
  );
}

export default OrderSummary;
