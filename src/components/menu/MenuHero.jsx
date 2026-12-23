import { restaurant } from "../../data/restaurant";

import Header from "../layout/Header";

export default function MenuHero({ cartCount, onCartClick }) {

  return (
    
    <section id="top" className="relative isolate flex min-h-[440px] items-center overflow-hidden bg-espresso sm:min-h-[520px] lg:min-h-[600px]">

      <Header cartCount={cartCount} onCartClick={onCartClick}/>

      
      <picture className="absolute inset-0 -z-20 h-full w-full">
        <source
          type="image/avif"
          srcSet="
            /hero/cover-960.avif 960w,
            /hero/cover-1920.avif 1920w
          "
          sizes="100vw"
        />

        <source
          type="image/webp"
          srcSet="
            /hero/cover-960.webp 960w,
            /hero/cover-1920.webp 1920w
          "
          sizes="100vw"
        />

        <img
          src={restaurant.coverImage}
          alt="An elegant dining experience at MISK"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />

      </picture>


      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/80 via-espresso/40 to-espresso/10" />

      <div className="container-custom py-14 sm:py-20">

        <div className="max-w-2xl">

          <div className="mb-6 flex items-center gap-4">

            <span className="h-px w-4 md:w-10 bg-champagne" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] md:tracking-[0.35em] text-champagne sm:text-xs">
              {restaurant.tagline}
            </p>

          </div>

          <h1 className="hero-title-entrance font-display text-5xl font-medium leading-[0.95] text-ivory sm:text-7xl lg:text-8xl">
            Our Menu
          </h1>

          <p className="hero-description-entrance mt-4 md:max-w-md text-xs md:text-base leading-6 text-ivory/85 sm:mt-6 sm:leading-7">
            {restaurant.description}
          </p>

          <div className="mt-6 flex items-center gap-3 sm:mt-10">

            <span className="h-1 w-1 rounded-full bg-champagne" />

            <span className="max-w-[12rem] md:max-w-md text-[8px] md:text-[12px] uppercase tracking-[0.25em] text-ivory/70">
              Thoughtfully crafted, beautifully served
            </span>

          </div>

        </div>

      </div>

      <div className="absolute bottom-0 left-0 h-[3px] w-24 bg-gold" />

    </section>

  );
  
}
