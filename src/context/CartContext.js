import React, { createContext, useContext, useReducer, useState } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(
        item => item.id === action.payload.id && 
        JSON.stringify(item.selectedExtras) === JSON.stringify(action.payload.selectedExtras)
      );
      if (existingIndex >= 0) {
        const updated = [...state.items];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + (action.payload.quantity || 1),
        };
        return { ...state, items: updated };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }],
      };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((_, i) => i !== action.payload) };
    case 'UPDATE_QUANTITY': {
      const updated = [...state.items];
      if (action.payload.quantity <= 0) {
        updated.splice(action.payload.index, 1);
      } else {
        updated[action.payload.index] = {
          ...updated[action.payload.index],
          quantity: action.payload.quantity,
        };
      }
      return { ...state, items: updated };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'TOGGLE_WISHLIST': {
      const id = action.payload;
      const isWishlisted = state.wishlist.includes(id);
      return {
        ...state,
        wishlist: isWishlisted
          ? state.wishlist.filter(wId => wId !== id)
          : [...state.wishlist, id],
      };
    }
    default:
      return state;
  }
};

const initialState = { items: [], wishlist: [] };

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  // { productId: starNumber }
  const [userRatings, setUserRatings] = useState({});

  const setRating = (productId, star) => {
    setUserRatings(prev => ({ ...prev, [productId]: star }));
  };

  const addItem = (item) => dispatch({ type: 'ADD_ITEM', payload: item });
  const removeItem = (index) => dispatch({ type: 'REMOVE_ITEM', payload: index });
  const updateQuantity = (index, quantity) => dispatch({ type: 'UPDATE_QUANTITY', payload: { index, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const toggleWishlist = (id) => dispatch({ type: 'TOGGLE_WISHLIST', payload: id });

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.items.reduce((sum, item) => {
    const extrasTotal = (item.selectedExtras || []).reduce((s, e) => s + e.price, 0);
    return sum + (item.price + extrasTotal) * item.quantity;
  }, 0);
  const deliveryFee = state.items.length > 0 ? 2.00 : 0;
  const tax = subtotal * 0.06;
  const total = subtotal + deliveryFee + tax;

  return (
    <CartContext.Provider value={{
      items: state.items,
      wishlist: state.wishlist,
      itemCount,
      subtotal,
      deliveryFee,
      tax,
      total,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      toggleWishlist,
      userRatings,
      setRating,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}