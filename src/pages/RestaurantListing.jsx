import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiFilter, FiX } from "react-icons/fi";
import SearchBar from "../components/SearchBar";
import RestaurantCard from "../components/RestaurantCard";
import { RestaurantCardSkeleton } from "../components/Skeletons";
import { restaurants, categories } from "../data/mockData";

const sortOptions = [
  { id: "rating", label: "Rating: High to Low" },
  { id: "delivery", label: "Delivery Time" },
  { id: "fee", label: "Delivery Fee: Low to High" },
];

export default function RestaurantListing() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const filterChips = ["All", ...categories.map((c) => c.name)];

  const filtered = useMemo(() => {
    let result = restaurants.filter((r) => {
      const matchesSearch =
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.cuisine.toLowerCase().includes(search.toLowerCase());
      const matchesFilter =
        activeFilter === "All" ||
        r.cuisine.toLowerCase().includes(activeFilter.toLowerCase());
      return matchesSearch && matchesFilter;
    });

    if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    if (sortBy === "delivery")
      result.sort(
        (a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime)
      );
    if (sortBy === "fee") result.sort((a, b) => a.deliveryFee - b.deliveryFee);

    return result;
  }, [search, activeFilter, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
        Restaurants near you
      </h1>
      <p className="text-gray-500 mt-1">
        {filtered.length} restaurant{filtered.length !== 1 && "s"} found
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} className="flex-1" />
        <button
          onClick={() => setShowFilters((s) => !s)}
          className="btn-outline flex items-center justify-center gap-2 sm:hidden"
        >
          <FiFilter /> Filters
        </button>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-8 mt-6">
        {/* Sidebar filters */}
        <aside
          className={`${
            showFilters ? "block" : "hidden"
          } lg:block space-y-6`}
        >
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3 lg:hidden">
              <h3 className="font-bold">Filters</h3>
              <button onClick={() => setShowFilters(false)}>
                <FiX />
              </button>
            </div>
            <h4 className="text-sm font-bold text-gray-900 mb-3">Category</h4>
            <div className="flex flex-wrap lg:flex-col gap-2">
              {filterChips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => setActiveFilter(chip)}
                  className={`text-left text-sm px-3 py-2 rounded-full lg:rounded-lg transition-colors ${
                    activeFilter === chip
                      ? "bg-[var(--color-primary)] text-white font-semibold"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <div className="card p-4">
            <h4 className="text-sm font-bold text-gray-900 mb-3">Sort By</h4>
            <div className="space-y-2">
              {sortOptions.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="sort"
                    checked={sortBy === opt.id}
                    onChange={() => setSortBy(opt.id)}
                    className="accent-[var(--color-primary)]"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Results */}
        <div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <RestaurantCardSkeleton key={i} />
              ))
            ) : filtered.length > 0 ? (
              filtered.map((r) => <RestaurantCard key={r.id} restaurant={r} />)
            ) : (
              <div className="col-span-full text-center py-16">
                <p className="text-5xl mb-3">🍽️</p>
                <h3 className="font-bold text-gray-900">
                  No restaurants found
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
