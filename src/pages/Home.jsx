import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiStar } from "react-icons/fi";
import SearchBar from "../components/SearchBar";
import CategoryCard from "../components/CategoryCard";
import RestaurantCard from "../components/RestaurantCard";
import { RestaurantCardSkeleton, FoodCardSkeleton } from "../components/Skeletons";
import { categories, restaurants, recommendedDishes } from "../data/mockData";
import { useCart } from "../context/CartContext";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { addToCart, getQuantity, increaseQty, decreaseQty } = useCart();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/restaurants?search=${encodeURIComponent(search)}`);
  };

  const popular = [...restaurants].sort((a, b) => b.rating - a.rating);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              Craving something delicious? <br />
              <span className="text-[var(--color-primary)]">
                We'll deliver it.
              </span>
            </h1>
            <p className="text-gray-600 mt-4 text-base sm:text-lg">
              Order food from your favorite restaurants, delivered fresh and
              fast to your door.
            </p>
            <form onSubmit={handleSearchSubmit} className="mt-6 max-w-md">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search restaurants, cuisines, dishes..."
              />
            </form>
            <div className="flex gap-6 mt-8 text-sm text-gray-600">
              <div>
                <p className="text-2xl font-extrabold text-gray-900">500+</p>
                <p>Restaurants</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-gray-900">50k+</p>
                <p>Happy Users</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-gray-900">4.8★</p>
                <p>Avg Rating</p>
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80"
              alt="Delicious food spread"
              className="rounded-3xl shadow-xl w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="section-title mb-5">Food Categories</h2>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              active={activeCategory === cat.id}
              onClick={() =>
                setActiveCategory(activeCategory === cat.id ? null : cat.id)
              }
            />
          ))}
        </div>
      </section>

      {/* Promo banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-gradient-to-r from-[var(--color-primary)] to-orange-400 rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-white overflow-hidden relative">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide opacity-90">
              Limited Time Offer
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Get 50% OFF on your first order
            </h3>
            <p className="mt-2 opacity-90 text-sm sm:text-base">
              Use code{" "}
              <span className="font-bold bg-white/20 px-2 py-0.5 rounded">
                WELCOME50
              </span>{" "}
              at checkout
            </p>
            <Link
              to="/restaurants"
              className="inline-flex items-center gap-2 bg-white text-[var(--color-primary)] font-bold px-5 py-2.5 rounded-full mt-5 hover:bg-gray-50 transition"
            >
              Order Now <FiArrowRight />
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80"
            alt="Promo food"
            className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl object-cover shadow-lg shrink-0"
          />
        </div>
      </section>

      {/* Popular restaurants */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="section-title">Popular Restaurants</h2>
          <Link
            to="/restaurants"
            className="text-sm font-semibold text-[var(--color-primary)] flex items-center gap-1 hover:gap-2 transition-all"
          >
            View All <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <RestaurantCardSkeleton key={i} />
              ))
            : popular
                .slice(0, 3)
                .map((r) => <RestaurantCard key={r.id} restaurant={r} />)}
        </div>
      </section>

      {/* Recommended dishes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="section-title mb-5">Recommended Dishes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <FoodCardSkeleton key={i} />
              ))
            : recommendedDishes.slice(0, 8).map((dish) => {
                const qty = getQuantity(dish.id);
                return (
                  <div key={dish.id} className="card overflow-hidden">
                    <div className="relative h-32">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 right-2 bg-white/95 text-amber-600 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <FiStar className="fill-amber-500 text-amber-500" size={10} />
                        {dish.rating}
                      </span>
                    </div>
                    <div className="p-3">
                      <h4 className="font-semibold text-sm text-gray-900 truncate">
                        {dish.name}
                      </h4>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-gray-900 text-sm">
                          ${dish.price.toFixed(2)}
                        </span>
                        {qty === 0 ? (
                          <button
                            onClick={() => addToCart(dish, null, "TastyGo")}
                            className="text-xs font-bold text-[var(--color-primary)] border border-[var(--color-primary)] px-3 py-1 rounded-full hover:bg-[var(--color-primary)] hover:text-white transition"
                          >
                            ADD
                          </button>
                        ) : (
                          <div className="flex items-center gap-2 bg-[var(--color-primary)]/10 rounded-full px-1.5 py-0.5">
                            <button
                              onClick={() => decreaseQty(dish.id)}
                              className="w-5 h-5 text-xs bg-white rounded-full shadow-sm text-[var(--color-primary)]"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold">{qty}</span>
                            <button
                              onClick={() => increaseQty(dish.id)}
                              className="w-5 h-5 text-xs bg-white rounded-full shadow-sm text-[var(--color-primary)]"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>
      </section>
    </div>
  );
}
