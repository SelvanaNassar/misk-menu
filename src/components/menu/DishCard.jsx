import DishImage from "./DishImage";

export default function DishCard({ dish, onSelect }) {

  return (

    <button type="button"
            onClick={() => onSelect(dish)}
            className="group block w-full text-left transition-opacity active:opacity-90"
    >

      <div className="relative aspect-[8/8] overflow-hidden rounded-lg bg-beige">
        
        <DishImage
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          sizes="(min-width: 1240px) 372px, (min-width: 1024px) calc((100vw - 80px) / 3), (min-width: 640px) calc((100vw - 60px) / 2), calc(100vw - 40px)"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent" />

        {dish.isPopular && (
          <span className="absolute left-4 top-4 bg-ivory/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso backdrop-blur-sm">
            Popular
          </span>
        )}

        {dish.isFeatured && (
          <span className="absolute right-4 top-4 bg-champagne px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso">
            Chef's Pick
          </span>
        )}

        {!dish.isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-espresso/60">
            <span className="border border-white/50 px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-white">
              Currently Unavailable
            </span>
          </div>
        )}

        <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-ivory text-espresso opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="text-xl">↗</span>
        </span>

      </div>

      <div className="px-1 pt-5">

        <div className="flex items-start justify-between gap-3">
          
          <h3 className="font-display text-2xl font-medium leading-tight text-espresso transition-colors duration-300 group-hover:text-gold">
            {dish.name}
          </h3>

          <span className="shrink-0 pt-1 font-body text-sm font-semibold text-walnut">
            ${dish.price.toFixed(2)}
          </span>

        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-text-secondary">
          {dish.description}
        </p>

        <div className="mt-4 flex items-center gap-3">

          <span className="h-px w-7 bg-gold transition-all duration-300 group-hover:w-12" />
          
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
            Discover dish
          </span>

        </div>

      </div>

    </button>

  );

}
