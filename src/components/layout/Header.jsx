export default function Header({ onCartClick, cartCount = 0 }) {

  return (

    <header className="absolute inset-x-0 top-0 z-30">

      <div className="container-custom">

        <nav className="flex items-center justify-between border-b border-ivory/20 py-5">

          <a href="#top"
             className="font-display text-3xl font-semibold tracking-wide text-ivory"
          >
            MISK
            <span className="ml-1 text-gold">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            
            <a href="#top"
               className="touch-target touch-target-text text-xs uppercase tracking-[0.2em] text-ivory/80 transition-colors hover:text-champagne active:text-champagne"
            >
              Home
            </a>

            <a href="#menu"
               className="touch-target touch-target-text text-xs uppercase tracking-[0.2em] text-ivory/80 transition-colors hover:text-champagne active:text-champagne"
            >
              Menu
            </a>

            <a href="#footer"
               className="touch-target touch-target-text text-xs uppercase tracking-[0.2em] text-ivory/80 transition-colors hover:text-champagne active:text-champagne"
            >
              Contact
            </a>

          </div>

          <button type="button"
                  onClick={() => { onCartClick?.();}}
                  className="touch-target group relative flex items-center gap-3 text-ivory transition-colors hover:text-champagne active:text-champagne"
          >

            <span className="text-xs uppercase tracking-[0.2em]">
              Your Order
            </span>

            <span className="flex h-8 min-w-8 items-center justify-center rounded-full border border-gold/60 px-2 text-xs text-champagne transition-colors group-hover:bg-gold/10">
              {cartCount}
            </span>

          </button>

        </nav>

      </div>

    </header>

  );
  
}
