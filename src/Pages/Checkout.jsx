import { ArrowLeft, Loader } from "lucide-react";
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../home.css";
import "../my-pages.css";
import EmptyRail from "../Component/EmptyRail";
import OrderSummary from "../Component/OrderSummary";
import SummaryItems from "../Component/SummaryItems";
import { useCart } from "../context/CartContext";
import { money } from "../utils/shop";

const NETWORKS = ["MTN Mobile Money", "Vodafone Cash", "AirtelTigo Money"];

const isPhone = (value) => value.length === 10;

const FIELDS = {
  firstName: {
    label: "First name",
    autoComplete: "given-name",
    half: true,
    error: "Enter your first name",
  },
  lastName: {
    label: "Last name",
    autoComplete: "family-name",
    half: true,
    error: "Enter your last name",
  },
  email: {
    label: "Email",
    type: "email",
    autoComplete: "email",
    valid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    error: "Enter an email like name@example.com",
  },
  phone: {
    label: "Phone number",
    type: "tel",
    autoComplete: "tel-national",
    placeholder: "0241234567",
    valid: isPhone,
    error: "Enter a 10-digit phone number",
  },
  address: {
    label: "Hall or street address",
    autoComplete: "street-address",
    error: "Enter where we should deliver",
  },
  city: {
    label: "City or town",
    autoComplete: "address-level2",
    error: "Enter your city or town",
  },
  mobileMoneyNumber: {
    label: "Mobile money number",
    type: "tel",
    placeholder: "0241234567",
    valid: isPhone,
    error: "Enter a 10-digit mobile money number",
  },
};

const DELIVERY = Object.keys(FIELDS).filter(
  (name) => name !== "mobileMoneyNumber",
);

const EMPTY = Object.fromEntries(Object.keys(FIELDS).map((name) => [name, ""]));

function findErrors(values) {
  return Object.fromEntries(
    Object.entries(FIELDS)
      .filter(([name, { valid = Boolean }]) => !valid(values[name].trim()))
      .map(([name, { error }]) => [name, error]),
  );
}

function Field({ name, value, error, onChange }) {
  const { label, half, type = "text", autoComplete, placeholder } = FIELDS[name];
  return (
    <div className={half ? "field is-half" : "field"}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        onChange={(event) =>
          onChange(
            name,
            type === "tel"
              ? event.target.value.replace(/\D/g, "").slice(0, 10)
              : event.target.value,
          )
        }
      />
      {error && <p id={`${name}-error`}>{error}</p>}
    </div>
  );
}

export default function Checkout() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const formRef = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [network, setNetwork] = useState(NETWORKS[0]);
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [failed, setFailed] = useState(false);

  const change = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const placeOrder = async (event) => {
    event.preventDefault();
    const found = findErrors(values);
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      formRef.current.elements[first].focus();
      return;
    }

    setPlacing(true);
    setFailed(false);
    // Stands in for the payment request until there is a back end.
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const order = {
      id: Math.random().toString(36).slice(2, 11).toUpperCase(),
      date: new Date().toLocaleDateString("en-GB", { dateStyle: "long" }),
      total,
      items,
      payment: {
        method: "Ghana Mobile Money",
        network,
        mobileMoneyNumber: values.mobileMoneyNumber,
      },
      customer: {
        name: `${values.firstName.trim()} ${values.lastName.trim()}`,
        email: values.email.trim(),
        phone: values.phone,
        address: `${values.address.trim()}, ${values.city.trim()}`,
      },
    };

    try {
      const saved = JSON.parse(localStorage.getItem("orders") || "[]");
      localStorage.setItem("orders", JSON.stringify([...saved, order]));
    } catch {
      setPlacing(false);
      setFailed(true);
      return;
    }
    navigate("/dashboard/order-confirmation", {
      state: { order },
      replace: true,
    });
    clearCart();
  };

  const field = (name) => (
    <Field
      key={name}
      name={name}
      value={values[name]}
      error={errors[name]}
      onChange={change}
    />
  );

  return (
    <section className="my-page">
      <div className="home-wrap">
        <Link to="/dashboard/cart" className="back-link">
          <ArrowLeft size={18} />
          Cart
        </Link>
        <header className="my-head">
          <h1>Checkout</h1>
        </header>

        {items.length === 0 && !placing ? (
          <EmptyRail
            title="Nothing to check out"
            text="Add a shirt to your cart first."
          />
        ) : (
          <div className="cart-layout">
            <form
              ref={formRef}
              onSubmit={placeOrder}
              noValidate
              className="checkout-form"
            >
              <h2>Delivery</h2>
              <div className="fields">{DELIVERY.map(field)}</div>

              <h2>Payment</h2>
              <fieldset className="networks">
                <legend>Mobile money network</legend>
                {NETWORKS.map((name) => (
                  <label key={name}>
                    <input
                      type="radio"
                      name="network"
                      checked={network === name}
                      onChange={() => setNetwork(name)}
                    />
                    <span>{name}</span>
                  </label>
                ))}
              </fieldset>
              <div className="fields">{field("mobileMoneyNumber")}</div>
              <p className="sample-note">
                This is a test checkout. No money will be taken from your
                account.
              </p>

              {failed && (
                <p role="alert" className="form-error">
                  We couldn't save your order because this browser's storage is
                  full or blocked. Your cart is unchanged.
                </p>
              )}
              <button
                type="submit"
                disabled={placing}
                className="home-button is-ink"
              >
                {placing ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    Placing order
                  </>
                ) : (
                  `Place order, ${money(total)}`
                )}
              </button>
            </form>

            <OrderSummary
              total={total}
              before={<SummaryItems items={items} />}
            />
          </div>
        )}
      </div>
    </section>
  );
}
