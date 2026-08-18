import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { FiCheckCircle, FiClock, FiMapPin, FiHome } from "react-icons/fi";

export default function OrderConfirmation() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("lastOrder");
    if (stored) setOrder(JSON.parse(stored));
  }, []);

  if (order === null) {
    // still checking sessionStorage on first render vs truly empty
    const stored = sessionStorage.getItem("lastOrder");
    if (!stored) return <Navigate to="/" replace />;
  }

  if (!order) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-5 animate-[fadein_0.3s_ease-out]">
          <FiCheckCircle size={44} className="text-green-500" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
          Order Placed Successfully!
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          Thank you, {order.address?.name}. Your delicious food is on its way.
        </p>
      </div>

      <div className="card p-5 mt-8 space-y-4">
        <div className="flex items-center justify-between border-b border-dashed border-gray-200 pb-4">
          <div>
            <p className="text-xs text-gray-500">Order ID</p>
            <p className="font-bold text-gray-900">#{order.id}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 flex items-center gap-1 justify-end">
              <FiClock /> Estimated Delivery
            </p>
            <p className="font-bold text-gray-900">30-40 min</p>
          </div>
        </div>

        <div className="flex items-start gap-2 text-sm text-gray-600 border-b border-dashed border-gray-200 pb-4">
          <FiMapPin className="mt-0.5 text-[var(--color-primary)] shrink-0" />
          <span>
            {order.address?.address}, {order.address?.city}
          </span>
        </div>

        <div className="space-y-3">
          <p className="font-bold text-gray-900 text-sm">Ordered Items</p>
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-gray-600">
                {item.quantity} × {item.name}
              </span>
              <span className="font-medium text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-dashed border-gray-200 pt-4 flex justify-between font-bold text-gray-900">
          <span>Total Paid</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <Link
          to="/restaurants"
          className="btn-primary flex-1 text-center flex items-center justify-center gap-2"
        >
          Track Order
        </Link>
        <Link
          to="/"
          className="btn-outline flex-1 text-center flex items-center justify-center gap-2"
        >
          <FiHome /> Back to Home
        </Link>
      </div>
    </div>
  );
}
