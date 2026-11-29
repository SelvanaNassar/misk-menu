
export default function Header({ onCartClick, cartCount = 0 }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="container-custom">
        <div className="flex min-h-[88px] items-center justify-between border-b border-white/20">

          {/* Brand */}
          <a
            href="#top"
            aria-label="MISK - Back to top"
            className="group flex flex-col"
          >
            <span className="font-display text-3xl font-semibold leading-none tracking-wide text-ivory transition-colors duration-300 group-hover:text-champagne">
              MISK<span className="text-champagne">.</span>
            </span>

            <span className="mt-1.5 text-[8px] font-medium uppercase tracking-[0.3em] text-ivory/70">
              Contemporary Dining
            </span>
          </a>

          {/* Brand Signature */}
          <div className="hidden items-center gap-3 md:flex">
            <span className="h-px w-8 bg-champagne/80" />

            <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-ivory/80">
              A Modern Dining Experience
            </span>

            <span className="h-px w-8 bg-champagne/80" />
          </div>

          {/* Cart Button */}
          <button
            type="button"
            onClick={() => onCartClick?.()}
            aria-label={`Open your order, ${cartCount} items`}
            className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-ivory transition-all duration-300 hover:border-champagne hover:bg-white/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              <path d="M5 8h14l1 12H4L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>

            <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-champagne px-1 text-[9px] font-bold text-espresso">
              {cartCount}
            </span>
          </button>

        </div>
      </div>
    </header>
  );
}
