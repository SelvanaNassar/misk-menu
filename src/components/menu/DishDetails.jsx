
import { useEffect, useState } from "react";

export default function DishDetails({
  dish,
  onClose,
  onAddToOrder,
}) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [dish]);

  useEffect(() => {
    if (!dish) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [dish, onClose]);

  if (!dish) return null;

  const handleAddToOrder = () => {
    onAddToOrder?.(dish, quantity);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-espresso/70 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-details-title"
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl bg-[#F6F0E6] shadow-[0_25px_80px_rgba(33,24,17,0.25)] sm:max-h-[88vh] sm:flex-row sm:rounded-xl"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/95 text-espresso shadow-md transition-colors duration-300 hover:bg-gold"
        >
          <span className="text-2xl font-light">×</span>
        </button>

        {/* Image Side */}
        <div className="relative h-56 shrink-0 overflow-hidden bg-beige sm:h-auto sm:w-[46%]">
          <img
            src={dish.image}
            alt={dish.name}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />

          <span className="absolute bottom-6 left-6 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/90">
            MISK · A Modern Dining Experience
          </span>
        </div>

        {/* Details Side */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#F6F0E6]">
          <div className="p-6 sm:p-10 lg:p-12">

            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-text-secondary">
                A taste to remember
              </span>
            </div>

            {/* Title */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h2
                id="dish-details-title"
                className="max-w-md font-display text-4xl font-medium leading-[1.05] text-espresso sm:text-5xl"
              >
                {dish.name}
              </h2>

              <span className="pt-1 font-display text-2xl font-semibold text-gold">
                ${dish.price.toFixed(2)}
              </span>
            </div>

            {/* Description */}
            <p className="mt-5 max-w-lg text-[14px] leading-7 text-[#59483A]">
              {dish.description}
            </p>

            {/* Decorative Divider */}
            <div className="my-8 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs text-gold">✦</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            {/* Dish Information */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  Preparation
                </span>
                <p className="mt-2 font-display text-xl text-espresso">
                  {dish.prepTime} minutes
                </p>
              </div>

              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  Availability
                </span>
                <p className="mt-2 font-display text-xl text-espresso">
                  {dish.isAvailable ? "Available" : "Unavailable"}
                </p>
              </div>
            </div>

            {/* Tags */}
            {dish.tags?.length > 0 && (
              <div className="mt-8">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
                  Highlights
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {dish.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-sandstone px-3 py-1.5 text-xs text-walnut"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Allergens */}
            {dish.allergens?.length > 0 && (
              <div className="mt-7">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
                  Allergen Information
                </h3>

                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  Contains: {dish.allergens.join(", ")}
                </p>
              </div>
            )}

            {dish.allergens?.length === 0 && (
              <div className="mt-7">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
                  Allergen Information
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  No allergen information listed.
                </p>
              </div>
            )}
          </div>

          {/* Order Footer */}
          <div className="mt-auto border-t border-border bg-beige/50 p-6 sm:px-10 sm:py-7 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-5">

              {/* Quantity */}
              <div>
                <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  Quantity
                </span>

                <div className="flex h-11 items-center border border-sandstone">
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="h-full w-10 text-lg text-espresso transition-colors hover:bg-sandstone disabled:opacity-30"
                  >
                    −
                  </button>

                  <span className="w-9 text-center text-sm font-semibold text-espresso">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQuantity((current) => current + 1)}
                    aria-label="Increase quantity"
                    className="h-full w-10 text-lg text-espresso transition-colors hover:bg-sandstone"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add To Order */}
              <button
                type="button"
                disabled={!dish.isAvailable || !onAddToOrder}
                onClick={handleAddToOrder}
                className="flex min-h-12 flex-1 items-center justify-between gap-4 bg-espresso px-5 py-3 text-ivory transition-colors duration-300 hover:bg-walnut disabled:cursor-not-allowed disabled:opacity-40 sm:max-w-[250px]"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.15em]">
                  Add to order
                </span>

                <span className="font-body text-sm font-semibold text-champagne">
                  ${(dish.price * quantity).toFixed(2)}
                </span>
              </button>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
