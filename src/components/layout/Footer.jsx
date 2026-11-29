
import { restaurant } from "../../data/restaurant";

export default function Footer() {
  return (
    <footer className="bg-espresso text-ivory">

      {/* Main Footer */}
      <div className="mx-auto max-w-container px-5 pb-10 pt-16 sm:pb-12 sm:pt-20">

        <div className="flex flex-col items-center text-center">

          <span className="font-display text-5xl font-medium tracking-wide">
            MISK<span className="text-gold">.</span>
          </span>

          <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-champagne">
            {restaurant.tagline}
          </p>

          <div className="my-8 flex items-center gap-3">
            <span className="h-px w-10 bg-gold/70" />
            <span className="text-xs text-champagne">✦</span>
            <span className="h-px w-10 bg-gold/70" />
          </div>

          <h2 className="font-display text-2xl italic text-ivory sm:text-3xl">
            Made to be savored.
          </h2>

          <p className="mt-3 max-w-sm text-xs leading-6 text-ivory/55">
            {restaurant.description}
          </p>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-3 px-5 py-5 sm:flex-row">

          <p className="text-[9px] uppercase tracking-[0.16em] text-ivory/45">
            © {new Date().getFullYear()} MISK. All rights reserved.
          </p>

          <p className="text-[9px] uppercase tracking-[0.16em] text-ivory/45">
            Crafted with intention.
          </p>

        </div>
      </div>

    </footer>
  );
}
