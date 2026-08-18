import { FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { increaseQty, decreaseQty, removeItem } = useCart();

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-b-0">
      <img
        src={item.image}
        alt={item.name}
        className="w-16 h-16 rounded-xl object-cover shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 truncate">{item.name}</h4>
        <p className="text-xs text-gray-500 truncate">
          {item.restaurantName}
        </p>
        <span className="text-sm font-bold text-gray-900">
          ${item.price.toFixed(2)}
        </span>
      </div>
      <div className="flex items-center gap-2 bg-gray-50 rounded-full px-2 py-1 shrink-0">
        <button
          onClick={() => decreaseQty(item.id)}
          className="w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-sm text-gray-700 hover:text-[var(--color-primary)]"
          aria-label="Decrease quantity"
        >
          <FiMinus size={13} />
        </button>
        <span className="text-sm font-bold w-5 text-center">
          {item.quantity}
        </span>
        <button
          onClick={() => increaseQty(item.id)}
          className="w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-sm text-gray-700 hover:text-[var(--color-primary)]"
          aria-label="Increase quantity"
        >
          <FiPlus size={13} />
        </button>
      </div>
      <div className="text-right w-16 shrink-0">
        <p className="font-bold text-gray-900 text-sm">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
      <button
        onClick={() => removeItem(item.id)}
        className="text-gray-400 hover:text-[var(--color-nonveg)] transition-colors shrink-0"
        aria-label="Remove item"
      >
        <FiTrash2 />
      </button>
    </div>
  );
}
