import { Link, useNavigate } from "react-router-dom";
import { FiShoppingBag, FiArrowLeft } from "react-icons/fi";
import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, subtotal, deliveryFee, tax, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-6">
          <FiShoppingBag size={40} className="text-[var(--color-primary)]" />
        </div>
        <h2 className="text-xl font-bold text-gray-900">
          Your cart is empty
        </h2>
        <p className="text-gray-500 mt-2 text-sm">
          Looks like you haven't added anything yet. Start exploring!
        </p>
        <Link to="/restaurants" className="btn-primary inline-block mt-6">
          Browse Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-4"
      >
        <FiArrowLeft /> Continue shopping
      </button>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6">
        Your Cart
      </h1>

      <div className="grid lg:grid-cols-[1fr_340px] gap-8">
        <div className="card p-5">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="space-y-4">
          <OrderSummary
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            tax={tax}
            total={total}
          />
          <button
            onClick={() => navigate("/checkout")}
            className="btn-primary w-full text-center"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
