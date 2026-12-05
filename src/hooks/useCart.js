import { useState } from "react";

export default function useCart() {

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (dish, quantity = 1) => {

    setCartItems((currentItems) => {

      const existingItem = currentItems.find(
        (item) => item.id === dish.id
      );

      if (existingItem) {

        return currentItems.map((item) =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );

      }

      return [...currentItems, { ...dish, quantity }];

    });

  };

  const increaseQuantity = (dishId) => {

    setCartItems((currentItems) =>

      currentItems.map((item) =>
        item.id === dishId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

    );

  };

  const decreaseQuantity = (dishId) => {

    setCartItems((currentItems) =>

      currentItems.map((item) =>
        item.id === dishId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)

    );

  };

  const removeFromCart = (dishId) => {

    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== dishId)
    );

  };

  const clearCart = () => {

    setCartItems([]);

  };

  const cartCount = cartItems.reduce(

    (total, item) => total + item.quantity,
    0

  );

  const cartTotal = cartItems.reduce(

    (total, item) => total + item.price * item.quantity,
    0

  );

  return {

    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,

  };
  
}
