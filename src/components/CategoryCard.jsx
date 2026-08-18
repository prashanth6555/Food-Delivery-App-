export default function CategoryCard({ category, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-2 min-w-[84px] px-4 py-3 rounded-2xl border transition-all duration-200 ${
        active
          ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white shadow-md scale-[1.03]"
          : "bg-white border-gray-100 hover:border-[var(--color-primary)]/50 hover:shadow-sm"
      }`}
    >
      <span className="text-2xl">{category.icon}</span>
      <span className="text-xs font-semibold whitespace-nowrap">
        {category.name}
      </span>
    </button>
  );
}
