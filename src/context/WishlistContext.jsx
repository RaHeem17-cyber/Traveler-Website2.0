import React, { createContext, useState } from 'react';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (place) => {
    setWishlist((prev) => prev.some((p) => p.name === place.name) ? prev : [...prev, place]);
  };

  const removeFromWishlist = (name) => {
    setWishlist((prev) => prev.filter((p) => p.name !== name));
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};
