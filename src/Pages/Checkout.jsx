import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ArrowLeft, Loader } from "lucide-react";

export default function Checkout() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    // state: "",
    // zipCode: "",

    paymentMethod: "mobileMoney",
    paymentNetwork: "MTN Mobile Money",
    mobileMoneyNumber: "",
    //cardName: "",
    // cardNumber: "",
    // expiryDate: "",
    // cvv: "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name required";
    if (!formData.email.trim()) newErrors.email = "Email required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone required";
    if (!formData.address.trim()) newErrors.address = "Address required";
    if (!formData.city.trim()) newErrors.city = "City required";
    if (!formData.state.trim()) newErrors.state = "State required";
    if (!formData.zipCode.trim()) newErrors.zipCode = "Zip code required";

    if (formData.paymentMethod === "mobileMoney") {
      if (!formData.mobileMoneyNumber.trim())
        newErrors.mobileMoneyNumber = "Mobile money number required";
      if (formData.mobileMoneyNumber.replace(/\D/g, "").length !== 10)
        newErrors.mobileMoneyNumber = "Enter a valid 10-digit Ghana number";
    } else {
      if (!formData.cardName.trim())
        newErrors.cardName = "Cardholder name required";
      if (formData.cardNumber.replace(/\s/g, "").length !== 16)
        newErrors.cardNumber = "Invalid card number";
      if (!formData.expiryDate.match(/^\d{2}\/\d{2}$/))
        newErrors.expiryDate = "Use MM/YY format";
      if (!formData.cvv.match(/^\d{3}$/)) newErrors.cvv = "Invalid CVV";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // if (name === "cardNumber") {
    //   formattedValue = value
    //     .replace(/\s/g, "")
    //     .replace(/(\d{4})/g, "$1 ")
    //     .trim();
    // }

    // if (name === "expiryDate") {
    //   formattedValue = value
    //     .replace(/\D/g, "")
    //     .slice(0, 4)
    //     .replace(/(\d{2})(\d{2})/, "$1/$2");
    // }

    // if (name === "cvv") {
    //   formattedValue = value.replace(/\D/g, "").slice(0, 3);
    // }

    if (name === "phone" || name === "mobileMoneyNumber") {
      formattedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: formattedValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsLoading(false);
    setOrderPlaced(true);

    // Store order data in localStorage
    const order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toLocaleDateString(),
      total: total,
      items: items,
      payment: {
        method:
          formData.paymentMethod === "mobileMoney"
            ? "Ghana Mobile Money"
            : "Card",
        network: formData.paymentNetwork,
        mobileMoneyNumber: formData.mobileMoneyNumber,
      },
      customer: {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
      },
    };

    const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    localStorage.setItem("orders", JSON.stringify([...existingOrders, order]));

    clearCart();

    // Redirect to confirmation page
    setTimeout(() => {
      navigate("/dashboard/order-confirmation", { state: { order } });
    }, 1500);
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-slate-950 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Cart Empty</h1>
          <p className="text-slate-400 mb-8">
            Add items to your cart before checking out.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
          >
            <ArrowLeft size={18} />
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard/cart")}
          className="mb-8 inline-flex items-center gap-2 text-slate-400 transition hover:text-emerald-400"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Cart</span>
        </button>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/20">
              <h1 className="text-2xl font-bold text-white mb-8">Checkout</h1>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Shipping Information */}
                <div>
                  <h2 className="text-lg font-semibold text-white mb-4">
                    Shipping Information
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { name: "firstName", label: "First Name" },
                      { name: "lastName", label: "Last Name" },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          {field.label}
                        </label>
                        <input
                          type="text"
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleInputChange}
                          className={`w-full rounded-lg border px-4 py-3 bg-slate-950/50 text-white transition focus:outline-none ${
                            errors[field.name]
                              ? "border-red-500 focus:border-red-400"
                              : "border-white/10 focus:border-emerald-500"
                          }`}
                          placeholder={field.label}
                        />
                        {errors[field.name] && (
                          <p className="text-sm text-red-400 mt-1">
                            {errors[field.name]}
                          </p>
                        )}
                      </div>
                    ))}

                    {[
                      { name: "email", label: "Email", type: "email" },
                      { name: "phone", label: "Phone Number", type: "tel" },
                    ].map((field) => (
                      <div key={field.name} className="sm:col-span-2">
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleInputChange}
                          className={`w-full rounded-lg border px-4 py-3 bg-slate-950/50 text-white transition focus:outline-none ${
                            errors[field.name]
                              ? "border-red-500 focus:border-red-400"
                              : "border-white/10 focus:border-emerald-500"
                          }`}
                          placeholder={field.label}
                        />
                        {errors[field.name] && (
                          <p className="text-sm text-red-400 mt-1">
                            {errors[field.name]}
                          </p>
                        )}
                      </div>
                    ))}

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className={`w-full rounded-lg border px-4 py-3 bg-slate-950/50 text-white transition focus:outline-none ${
                          errors.address
                            ? "border-red-500 focus:border-red-400"
                            : "border-white/10 focus:border-emerald-500"
                        }`}
                        placeholder="Street address"
                      />
                      {errors.address && (
                        <p className="text-sm text-red-400 mt-1">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    {/* {[
                      { name: "city", label: "City" },
                      { name: "state", label: "State/Region" },
                      { name: "zipCode", label: "Zip Code" },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          {field.label}
                        </label>
                        <input
                          type="text"
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleInputChange}
                          className={`w-full rounded-lg border px-4 py-3 bg-slate-950/50 text-white transition focus:outline-none ${
                            errors[field.name]
                              ? "border-red-500 focus:border-red-400"
                              : "border-white/10 focus:border-emerald-500"
                          }`}
                          placeholder={field.label}
                        />
                        {errors[field.name] && (
                          <p className="text-sm text-red-400 mt-1">
                            {errors[field.name]}
                          </p>
                        )}
                      </div>
                    ))} */}
                  </div>
                </div>

                {/* Payment Information */}
                <div className="border-t border-white/10 pt-8">
                  <h2 className="text-lg font-semibold text-white mb-4">
                    Payment Information
                  </h2>
                  <div className="space-y-4">
                    <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                      <p className="text-sm text-slate-300 mb-4">
                        Choose your Ghana mobile money network for payout.
                        Paystack integration will be added later.
                      </p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {[
                          "MTN Mobile Money",
                          "Vodafone Cash",
                          "AirtelTigo Money",
                        ].map((network) => (
                          <button
                            key={network}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                paymentMethod: "mobileMoney",
                                paymentNetwork: network,
                              }))
                            }
                            className={`rounded-2xl border px-4 py-3 text-sm font-medium text-left transition w-full ${
                              formData.paymentNetwork === network
                                ? "border-emerald-500 bg-emerald-500/10 text-white"
                                : "border-white/10 bg-slate-950/50 text-slate-300 hover:border-emerald-500/30"
                            }`}
                          >
                            {network}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Mobile Money Number
                      </label>
                      <input
                        type="tel"
                        name="mobileMoneyNumber"
                        value={formData.mobileMoneyNumber}
                        onChange={handleInputChange}
                        maxLength={10}
                        className={`w-full rounded-lg border px-4 py-3 bg-slate-950/50 text-white transition focus:outline-none ${
                          errors.mobileMoneyNumber
                            ? "border-red-500 focus:border-red-400"
                            : "border-white/10 focus:border-emerald-500"
                        }`}
                        placeholder="024XXXXXXXX"
                      />
                      {errors.mobileMoneyNumber && (
                        <p className="text-sm text-red-400 mt-1">
                          {errors.mobileMoneyNumber}
                        </p>
                      )}
                    </div>

                    <div className="rounded-3xl bg-slate-950/80 p-4 border border-white/10">
                      <p className="text-sm text-slate-300">
                        For now, this checkout simulates payout via Ghana mobile
                        money. Actual Paystack integration will be added later.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-full bg-emerald-500 px-8 py-4 text-lg font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader size={20} className="animate-spin" />
                      Processing...
                    </>
                  ) : (
                    `Place Order - GH₵ ${total.toFixed(2)}`
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20 sticky top-8">
              <h2 className="text-lg font-semibold text-white mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.color}-${item.size}`}
                    className="flex justify-between text-sm border-b border-white/5 pb-4"
                  >
                    <div>
                      <p className="text-white font-medium">{item.name}</p>
                      <p className="text-xs text-slate-400">
                        {item.color} - {item.size}
                      </p>
                      <p className="text-xs text-slate-400">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="text-emerald-300 font-semibold">
                      GH₵ {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4 space-y-3">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span>GH₵ {total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Shipping</span>
                  <span>GH₵ 0.00</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Tax</span>
                  <span>GH₵ 0.00</span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between text-white font-semibold text-lg">
                  <span>Total</span>
                  <span className="text-emerald-400">
                    GH₵ {total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-slate-950/50 border border-white/5">
                <p className="text-xs text-slate-400">
                  Secure payment powered by PayStack
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
