import { useEffect } from "react";

import DishImage from "../menu/DishImage";

export default function CartDrawer({ isOpen, onClose, cartItems, cartCount, 
                                     cartTotal, onIncrease, onDecrease, onRemove, 
                                     onCheckout,
                                    }) {

  useEffect(() => {

    if (!isOpen) return;

    const handleEscape = (event) => {

      if (event.key === "Escape") {
        onClose();
      }

    };

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {

      document.body.style.overflow = "";

      window.removeEventListener("keydown", handleEscape);

    };

  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (

    <div className="fixed inset-0 z-[100]">

      <button type="button" onClick={onClose} className="absolute inset-0 h-full w-full bg-espresso/50 backdrop-blur-[2px]"/>

      <aside role="dialog"
             aria-modal="true"
             aria-labelledby="cart-title"
             className="absolute right-0 top-0 flex h-full w-full max-w-[480px] flex-col bg-ivory shadow-2xl animate-[slideIn_300ms_ease-out]"
      >

        <div className="flex items-center justify-between border-b border-border px-6 py-6 sm:px-8">
          
          <div>

            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-text-muted">
              Your selection
            </p>

            <h2 id="cart-title" className="font-display text-3xl font-medium text-espresso">
              Your Order

              <span className="ml-2 font-body text-sm text-text-muted">
                ({cartCount})
              </span>
              
            </h2>

          </div>

          <button type="button"
                  onClick={onClose}
                  className="touch-target touch-target-compact flex h-10 w-10 items-center justify-center rounded-full border border-border text-espresso transition-colors hover:bg-beige active:bg-beige"
          >
            <span className="text-xl">×</span>
          </button>

        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">

          {cartItems.length === 0 ? (

            <div className="flex h-full flex-col items-center justify-center text-center">
              
              <span className="mb-6 font-display text-6xl text-sandstone">
                M.
              </span>

              <h3 className="font-display text-3xl text-espresso">
                Your order is waiting.
              </h3>

              <p className="mt-3 max-w-[240px] text-sm leading-6 text-text-secondary">
                Discover something delicious and add it to your selection.
              </p>

              <button type="button"
                      onClick={onClose}
                      className="touch-target mt-8 border-b border-gold pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-walnut transition-colors hover:text-gold active:text-gold"
              >
                Explore the menu
              </button>

            </div>

          ) 

          : (

            <div className="space-y-7">

              {cartItems.map((item) => (

                <div key={item.id} className="flex gap-4 border-b border-border pb-7">
                  
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md bg-beige">
                    
                    <DishImage
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      sizes="96px"
                      className="h-full w-full object-cover"
                    />
                  
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    
                    <div className="flex items-start justify-between gap-3">

                      <div>

                        <h3 className="font-display text-xl leading-tight text-espresso">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-xs text-text-secondary">
                          ${item.price.toFixed(2)}
                        </p>

                      </div>

                      <button type="button"
                              onClick={() => onRemove(item.id)}
                              className="touch-target touch-target-text text-xs text-text-muted transition-colors hover:text-terracotta active:text-terracotta"
                      >
                        Remove
                      </button>

                    </div>

                    <div className="flex items-center justify-between">
                     
                      <div className="flex items-center border border-border">
                        
                        <button type="button"
                                onClick={() => onDecrease(item.id)}
                                className="touch-target h-8 w-8 text-espresso transition-colors hover:bg-beige active:bg-beige"
                        >
                          −
                        </button>

                        <span className="w-8 text-center text-xs font-semibold text-espresso">
                          {item.quantity}
                        </span>

                        <button type="button"
                                onClick={() => onIncrease(item.id)}
                                className="touch-target h-8 w-8 text-espresso transition-colors hover:bg-beige active:bg-beige"
                        >
                          +
                        </button>

                      </div>

                      <span className="text-sm font-semibold text-walnut">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

        {cartItems.length > 0 && (

          <div className="border-t border-border bg-white/40 px-6 py-6 sm:px-8">
            
            <div className="mb-5 flex items-center justify-between">

              <span className="text-xs uppercase tracking-[0.15em] text-text-secondary">
                Subtotal
              </span>

              <span className="font-display text-2xl font-semibold text-espresso">
                ${cartTotal.toFixed(2)}
              </span>

            </div>

            <p className="mb-5 text-[10px] leading-5 text-text-muted">
              Delivery fees, if applicable, will be confirmed by the restaurant.
            </p>

            <button type="button"
                    onClick={onCheckout}
                    className="flex w-full items-center justify-center gap-3 bg-espresso px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:bg-walnut active:bg-walnut"
            >
              Continue to WhatsApp

              <span className="text-base">↗</span>

            </button>

          </div>

        )}

      </aside>

    </div>

  );

}
