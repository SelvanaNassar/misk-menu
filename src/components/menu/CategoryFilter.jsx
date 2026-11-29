
import { categories } from "../../data/categories";

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}) {
  const filters = [
    { id: "all", name: "All Dishes" },
    ...categories.map((category) => ({
      id: category.id,
      name: category.name,
    })),
  ];

  return (
    <nav
      aria-label="Menu categories"
      className="border-y border-border bg-ivory"
    >
      <div className="mx-auto max-w-container px-5">
        <div className="flex items-center gap-8 overflow-x-auto py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filters.map((filter) => {
            const isActive = selectedCategory === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => onCategoryChange(filter.id)}
                aria-pressed={isActive}
                className={`relative shrink-0 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300
                  ${
                    isActive
                      ? "text-espresso"
                      : "text-text-muted hover:text-walnut"
                  }`}
              >
                {filter.name}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-gold transition-all duration-300
                    ${isActive ? "w-full" : "w-0"}`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
