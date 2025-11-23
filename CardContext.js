import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cardItem, setCardItem] = useState([]);
  return (
    <CartContext.Provider value={{ cardItem, setCardItem }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);