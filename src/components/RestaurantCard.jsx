import { Link } from "react-router-dom";
import { FiStar, FiClock, FiTruck } from "react-icons/fi";

export default function RestaurantCard({ restaurant }) {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className="card overflow-hidden group block"
    >
      <div className="relative h-40 sm:h-44 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {restaurant.promoted && (
          <span className="absolute top-3 left-3 bg-white/95 text-[var(--color-primary)] text-xs font-bold px-2.5 py-1 rounded-full shadow">
            Promoted
          </span>
        )}
        <span className="absolute top-3 right-3 bg-black/70 text-white text-xs font-semibold px-2 py-1 rounded-full">
          {restaurant.priceRange}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-gray-900 leading-tight group-hover:text-[var(--color-primary)] transition-colors">
            {restaurant.name}
          </h3>
          <span className="flex items-center gap-1 bg-green-50 text-green-700 text-xs font-bold px-2 py-1 rounded-md shrink-0">
            <FiStar className="fill-green-700" />
            {restaurant.rating}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1 line-clamp-1">
          {restaurant.cuisine}
        </p>
        <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <FiClock /> {restaurant.deliveryTime}
          </span>
          <span className="flex items-center gap-1">
            <FiTruck /> ${restaurant.deliveryFee.toFixed(2)}
          </span>
        </div>
      </div>
    </Link>
  );
}
