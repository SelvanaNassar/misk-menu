import { dishes } from "../../data/dishes";
import { categories } from "../../data/categories";

import DishCard from "./DishCard";

export default function MenuGrid({ selectedCategory, onDishSelect, }) {
  
  const filteredDishes =
    selectedCategory === "all"
      ? dishes
      : dishes.filter(
          (dish) => dish.categoryId === selectedCategory
        );

  const selectedCategoryName =
    selectedCategory === "all"
      ? "A Taste of MISK"
      : categories.find(
          (category) => category.id === selectedCategory
        )?.name ?? "Our Menu";

  return (

    <section id="menu" className="mx-auto max-w-container px-5 pb-24 pt-16 sm:pt-20">

      <div
        className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end"
        data-scroll-reveal
        data-scroll-reveal-id="menu-heading"
      >

        <div>

          <div className="mb-4 flex items-center gap-3">

            <span className="h-px w-8 bg-gold" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-text-secondary">
              Explore our selection
            </p>

          </div>

          <h2 className="font-display text-4xl font-medium leading-none text-espresso sm:text-5xl lg:text-6xl">
            {selectedCategoryName}
          </h2>

        </div>

        <p className="text-xs tracking-wide text-text-muted">

          <span className="font-semibold text-walnut">
            {String(filteredDishes.length).padStart(2, "0")}
          </span>
          {" "}Dishes

        </p>

      </div>

      {filteredDishes.length > 0 

        ? (

          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-9 lg:gap-y-16">
            
            {filteredDishes.map((dish) => (

              <div
                key={dish.id}
                data-scroll-reveal
                data-scroll-reveal-id={`dish-${dish.id}`}
              >
                <DishCard dish={dish} onSelect={onDishSelect} />
              </div>

            ))}

          </div>

        ) 

        : (

          <div className="py-20 text-center">

            <p className="font-display text-3xl text-espresso">
              Nothing on the menu just yet.
            </p>

            <p className="mt-3 text-sm text-text-secondary">
              Please explore another category.
            </p>

          </div>

        )

      }

    </section>

  );

}

