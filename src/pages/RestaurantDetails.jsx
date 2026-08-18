import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiStar, FiClock, FiTruck, FiArrowLeft, FiMapPin } from "react-icons/fi";
import FoodCard from "../components/FoodCard";
import { FoodCardSkeleton } from "../components/Skeletons";
import { restaurants, menuItems } from "../data/mockData";

export default function RestaurantDetails() {
  const { id } = useParams();
  const [activeCat, setActiveCat] = useState("All");
  const [loading, setLoading] = useState(true);

  const restaurant = restaurants.find((r) => r.id === Number(id));
  const items = menuItems[id] || [];

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [id]);

  if (!restaurant) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-xl font-bold">Restaurant not found</h2>
        <Link to="/restaurants" className="btn-primary inline-block mt-5">
          Back to Restaurants
        </Link>
      </div>
    );
  }

  const veg = items.filter((i) => i.isVeg);
  const nonVeg = items.filter((i) => !i.isVeg);
  const categoryTabs = ["All", "Veg", "Non-Veg"];
  const displayItems =
    activeCat === "Veg" ? veg : activeCat === "Non-Veg" ? nonVeg : items;

  return (
    <div>
      {/* Banner */}
      <div className="relative h-56 sm:h-72">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <Link
          to="/restaurants"
          className="absolute top-4 left-4 bg-white/90 hover:bg-white text-gray-800 w-9 h-9 flex items-center justify-center rounded-full shadow"
        >
          <FiArrowLeft />
        </Link>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            {restaurant.name}
          </h1>
          <p className="text-sm opacity-90 mt-1">{restaurant.cuisine}</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Info bar */}
        <div className="card -mt-6 relative z-10 p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center text-green-700">
              <FiStar className="fill-green-700" />
            </span>
            <div>
              <p className="font-bold text-gray-900">{restaurant.rating}</p>
              <p className="text-gray-500 text-xs">1.2k reviews</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center text-[var(--color-primary)]">
              <FiClock />
            </span>
            <div>
              <p className="font-bold text-gray-900">
                {restaurant.deliveryTime}
              </p>
              <p className="text-gray-500 text-xs">Delivery time</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <FiTruck />
            </span>
            <div>
              <p className="font-bold text-gray-900">
                ${restaurant.deliveryFee.toFixed(2)}
              </p>
              <p className="text-gray-500 text-xs">Delivery fee</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
              <FiMapPin />
            </span>
            <div>
              <p className="font-bold text-gray-900">2.4 km</p>
              <p className="text-gray-500 text-xs">Distance</p>
            </div>
          </div>
        </div>

        {/* Menu tabs */}
        <div className="mt-8">
          <h2 className="section-title mb-4">Menu</h2>
          <div className="flex gap-2 mb-6">
            {categoryTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveCat(tab)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  activeCat === tab
                    ? "bg-[var(--color-primary)] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-5 pb-12">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <FoodCardSkeleton key={i} />
              ))
            ) : displayItems.length > 0 ? (
              displayItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  restaurantId={restaurant.id}
                  restaurantName={restaurant.name}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-4xl mb-2">🍽️</p>
                <p className="text-gray-500 text-sm">
                  No items in this category
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
