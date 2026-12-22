import { restaurant } from "../../data/restaurant";

export default function Footer() {

  return (

    <footer
      id="footer"
      className="bg-espresso text-ivory"
      data-scroll-reveal
      data-scroll-reveal-id="footer"
    >

      <div className="mx-auto max-w-container px-5 pt-16 sm:pt-20 lg:pt-24">

        <div className="grid grid-cols-1 gap-12 text-center md:text-left border-b border-ivory/10 pb-14 lg:grid-cols-[1.5fr_0.8fr_1fr_1.2fr] lg:gap-10">

          <div className="max-w-sm">

            <a href="#top" className="inline-block font-display text-5xl font-medium tracking-wide">
              MISK<span className="text-gold">.</span>
            </a>

            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-champagne">
              {restaurant.tagline}
            </p>

            <p className="mt-6 max-w-xs text-sm leading-7 text-ivory/55">
              {restaurant.description}
            </p>

            <p className="mt-7 font-display text-xl italic text-champagne">
              Made to be savored.
            </p>

          </div>

          <div>

            <h3 className="mb-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-ivory/65">

              <li>

                <a href="#top" className="transition-colors hover:text-champagne active:text-champagne">
                  Home
                </a>

              </li>

              <li>

                <a href="#menu" className="transition-colors hover:text-champagne active:text-champagne">
                  Our Menu
                </a>

              </li>

              <li>

                <a href="#top" className="transition-colors hover:text-champagne active:text-champagne">
                  Back to Top
                </a>

              </li>

            </ul>

          </div>

          <div>

            <h3 className="mb-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              Visit Us
            </h3>

            <div className="space-y-5">

              <div>

                <p className="mb-2 text-[10px] uppercase tracking-[0.15em] text-ivory/40">
                  Location
                </p>

                <p className="text-sm text-ivory/75">
                  Homs, Syria
                </p>

              </div>

              <div>

                <p className="mb-2 text-[10px] uppercase tracking-[0.15em] text-ivory/40">
                  Opening Hours
                </p>

                <p className="text-sm leading-6 text-ivory/75">
                  Daily
                  <br />
                  12:00 PM – 11:00 PM
                </p>

              </div>

              <p className="text-xs text-ivory/40">
                Kitchen closes at 10:30 PM
              </p>

            </div>

          </div>

          <div>

            <h3 className="mb-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              Reservations
            </h3>

            <p className="max-w-xs text-sm leading-7 text-ivory/60">
              Discover our menu and let us make your next dining experience memorable.
            </p>

            <a href="#menu" className="touch-target touch-target-text mt-6 inline-flex items-center gap-3 border-b border-gold/60 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-champagne transition-colors hover:border-champagne hover:text-ivory active:text-ivory">
              Explore Our Menu
              <span aria-hidden="true">↗</span>
            </a>

          </div>

        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">

          <p className="text-[9px] uppercase tracking-[0.15em] text-ivory/40">
            © {new Date().getFullYear()} MISK Restaurant. All rights reserved.
          </p>

          <p className="text-[9px] uppercase tracking-[0.15em] text-ivory/40">
            A Digital Dining Experience · Concept Project
          </p>

          <a href="#top" className="touch-target touch-target-text text-[10px] uppercase tracking-[0.18em] text-champagne transition-colors hover:text-ivory active:text-ivory">
            Back to Top ↑
          </a>

        </div>

      </div>

    </footer>

  );
  
}
