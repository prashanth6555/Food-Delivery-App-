export function RestaurantCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="skeleton h-40 sm:h-44 rounded-none" />
      <div className="p-4 space-y-3">
        <div className="skeleton h-4 w-2/3" />
        <div className="skeleton h-3 w-1/2" />
        <div className="skeleton h-3 w-1/3" />
      </div>
    </div>
  );
}

export function FoodCardSkeleton() {
  return (
    <div className="card overflow-hidden flex flex-col sm:flex-row">
      <div className="skeleton sm:w-40 h-40 rounded-none" />
      <div className="p-4 flex-1 space-y-3">
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-2/3" />
      </div>
    </div>
  );
}
