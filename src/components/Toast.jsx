import { FiCheckCircle } from "react-icons/fi";
import { useCart } from "../context/CartContext";

export default function Toast() {
  const { toast } = useCart();
  if (!toast) return null;

  return (
    <div
      key={toast.id}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-full shadow-lg flex items-center gap-2 animate-[fadein_0.2s_ease-out]"
    >
      <FiCheckCircle className="text-green-400" />
      {toast.message}
    </div>
  );
}
