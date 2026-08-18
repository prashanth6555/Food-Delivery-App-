import { FiStar, FiPlus, FiMinus } from "react-icons/fi";
import { useCart } from "../context/CartContext";

function VegBadge({ isVeg }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-4 h-4 border-2 rounded-sm ${
        isVeg ? "border-[var(--color-veg)]" : "border-[var(--color-nonveg)]"
      }`}
      title={isVeg ? "Vegetarian" : "Non-vegetarian"}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isVeg ? "bg-[var(--color-veg)]" : "bg-[var(--color-nonveg)]"
        }`}
      />
    </span>
  );
}

export default function FoodCard({ item, restaurantId, restaurantName }) {
  const { addToCart, increaseQty, decreaseQty, getQuantity } = useCart();
  const qty = getQuantity(item.id);

  return (
    <div className="card overflow-hidden flex flex-col sm:flex-row">
      <div className="relative sm:w-40 h-40 sm:h-auto shrink-0">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex flex-col flex-1 justify-between gap-2">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <VegBadge isVeg={item.isVeg} />
              <h4 className="font-semibold text-gray-900">{item.name}</h4>
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-amber-600">
              <FiStar className="fill-amber-500 text-amber-500" />
              {item.rating}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
            {item.description}
          </p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="font-bold text-gray-900">
            ${item.price.toFixed(2)}
          </span>
          {qty === 0 ? (
            <button
              onClick={() => addToCart(item, restaurantId, restaurantName)}
              className="btn-primary !px-4 !py-1.5 text-sm"
            >
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-[var(--color-primary)]/10 rounded-full px-2 py-1">
              <button
                onClick={() => decreaseQty(item.id)}
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-[var(--color-primary)] shadow-sm hover:bg-gray-50"
                aria-label="Decrease quantity"
              >
                <FiMinus size={12} />
              </button>
              <span className="text-sm font-bold w-4 text-center">{qty}</span>
              <button
                onClick={() => increaseQty(item.id)}
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-[var(--color-primary)] shadow-sm hover:bg-gray-50"
                aria-label="Increase quantity"
              >
                <FiPlus size={12} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
