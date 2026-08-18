import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import {
  FiMapPin,
  FiUser,
  FiPhone,
  FiCreditCard,
  FiDollarSign,
  FiTag,
} from "react-icons/fi";
import OrderSummary from "../components/OrderSummary";
import { useCart } from "../context/CartContext";

const paymentMethods = [
  { id: "card", label: "Credit / Debit Card", icon: FiCreditCard },
  { id: "cash", label: "Cash on Delivery", icon: FiDollarSign },
];

export default function Checkout() {
  const { items, subtotal, deliveryFee, tax, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
  });
  const [payment, setPayment] = useState("card");
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(0);
  const [promoMsg, setPromoMsg] = useState("");

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === "WELCOME50") {
      setAppliedPromo(subtotal * 0.5);
      setPromoMsg("Promo applied! 50% off subtotal 🎉");
    } else {
      setAppliedPromo(0);
      setPromoMsg("Invalid promo code");
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const orderId = `TG${Math.floor(100000 + Math.random() * 900000)}`;
    const order = {
      id: orderId,
      items,
      total: total - appliedPromo,
      address: form,
      payment,
      placedAt: new Date().toISOString(),
    };
    sessionStorage.setItem("lastOrder", JSON.stringify(order));
    clearCart();
    navigate("/order-confirmation");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6">
        Checkout
      </h1>

      <form
        onSubmit={handlePlaceOrder}
        className="grid lg:grid-cols-[1fr_340px] gap-8"
      >
        <div className="space-y-6">
          {/* Delivery Address */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiMapPin className="text-[var(--color-primary)]" /> Delivery
              Address
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full name"
                  className="input-field !rounded-xl pl-9"
                />
              </div>
              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                  className="input-field !rounded-xl pl-9"
                />
              </div>
              <input
                required
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Street address"
                className="input-field !rounded-xl sm:col-span-2"
              />
              <input
                required
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="City"
                className="input-field !rounded-xl"
              />
            </div>
          </div>

          {/* Payment method */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiCreditCard className="text-[var(--color-primary)]" />{" "}
              Payment Method
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {paymentMethods.map((pm) => {
                const Icon = pm.icon;
                return (
                  <button
                    type="button"
                    key={pm.id}
                    onClick={() => setPayment(pm.id)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-colors ${
                      payment === pm.id
                        ? "border-[var(--color-primary)] bg-orange-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Icon
                      className={
                        payment === pm.id
                          ? "text-[var(--color-primary)]"
                          : "text-gray-400"
                      }
                    />
                    <span className="text-sm font-medium text-gray-800">
                      {pm.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Promo code */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiTag className="text-[var(--color-primary)]" /> Promo Code
            </h3>
            <div className="flex gap-3">
              <input
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Enter code e.g. WELCOME50"
                className="input-field !rounded-xl flex-1"
              />
              <button
                type="button"
                onClick={applyPromo}
                className="btn-outline shrink-0"
              >
                Apply
              </button>
            </div>
            {promoMsg && (
              <p
                className={`text-xs mt-2 font-medium ${
                  appliedPromo > 0 ? "text-green-600" : "text-red-500"
                }`}
              >
                {promoMsg}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <OrderSummary
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            tax={tax}
            total={total}
            promoDiscount={appliedPromo}
          />
          <button type="submit" className="btn-primary w-full text-center">
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
}
