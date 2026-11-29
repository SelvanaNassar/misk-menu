
import { restaurant } from "../../data/restaurant";

import Header from "../layout/Header";

export default function MenuHero() {
  return (
    <section id="top" className="relative isolate flex min-h-[440px] items-center overflow-hidden bg-espresso sm:min-h-[520px] lg:min-h-[600px]">

      <Header />

      {/* Background Image */}
      <img
        src={restaurant.coverImage}
        alt="An elegant dining experience at MISK"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/80 via-espresso/40 to-espresso/10" />

      {/* Content */}
      <div className="container-custom py-20">
        <div className="max-w-2xl">

          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-champagne" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-champagne sm:text-xs">
              {restaurant.tagline}
            </p>
          </div>

          <h1 className="font-display text-6xl font-medium leading-[0.95] text-ivory sm:text-7xl lg:text-8xl">
            Our Menu
          </h1>

          <p className="mt-6 max-w-md text-sm leading-7 text-ivory/85 sm:text-base">
            {restaurant.description}
          </p>

          <div className="mt-10 flex items-center gap-3">
            <span className="h-1 w-1 rounded-full bg-champagne" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-ivory/70">
              Thoughtfully crafted, beautifully served
            </span>
          </div>

        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-[3px] w-24 bg-gold" />

    </section>
  );
}
