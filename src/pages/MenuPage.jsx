import { useState, useCallback } from "react";

import MenuHero from "../components/menu/MenuHero";
import CategoryFilter from "../components/menu/CategoryFilter";
import MenuGrid from "../components/menu/MenuGrid";
import DishDetails from "../components/menu/DishDetails";
import CartDrawer from "../components/cart/CartDrawer";
import Footer from "../components/layout/Footer";

import useCart from "../hooks/useCart";
import useScrollReveal from "../hooks/useScrollReveal";

export default function MenuPage() {
  
  const [selectedCategory, setSelectedCategory] = useState("all");
  const revealRootRef = useScrollReveal(selectedCategory);

  const [selectedDish, setSelectedDish] = useState(null);

  const [isCartOpen, setIsCartOpen] = useState(false);

  const { cartItems, cartCount, cartTotal, addToCart, increaseQuantity,
          decreaseQuantity, removeFromCart,
  } = useCart();

  const handleAddToOrder = (dish, quantity) => {

    addToCart(dish, quantity);

    setSelectedDish(null);

    setIsCartOpen(true);

  };

  const handleCloseCart = useCallback(() => {

    setIsCartOpen(false);

  }, []);

  const handleCheckout = () => {

    if (cartItems.length === 0) return;

    const restaurantWhatsApp = "+963947335273";

    const orderDetails = 
      cartItems.map(
        (item) =>
          `${item.quantity} × ${item.name} — $${(
            item.price * item.quantity
          ).toFixed(2)}`
      )
      .join("\n");

    const message = 
      `Hello MISK! I'd like to place an order:
        ${orderDetails}
        Total: $${cartTotal.toFixed(2)}
        Please confirm my order. Thank you!
      `.trim();

    const whatsappUrl = 
      `https://wa.me/${restaurantWhatsApp}?text=${encodeURIComponent(message)}
      `;

    window.location.href = whatsappUrl;

};

  return (

    <main ref={revealRootRef} className="min-h-screen bg-ivory">

      <MenuHero cartCount={cartCount} onCartClick={() => setIsCartOpen(true)}/>

      <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory}/>

      <MenuGrid selectedCategory={selectedCategory} onDishSelect={setSelectedDish}/>

      <Footer />

      {selectedDish && (

        <DishDetails key={selectedDish.id}
                     dish={selectedDish}
                     onClose={() => setSelectedDish(null)}
                     onAddToOrder={handleAddToOrder}
        />

      )}

      <CartDrawer isOpen={isCartOpen}
                  onClose={handleCloseCart}
                  cartItems={cartItems}
                  cartCount={cartCount}
                  cartTotal={cartTotal}
                  onIncrease={increaseQuantity}
                  onDecrease={decreaseQuantity}
                  onRemove={removeFromCart}
                  onCheckout={handleCheckout}
      />

    </main>

  );
  
}
