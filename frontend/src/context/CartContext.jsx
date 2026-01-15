/**
 * Cart Context
 * Global state management for shopping cart
 */

import { createContext, useContext, useState, useEffect } from 'react';
import { isValidQuantity, isValidProductId } from '../utils/validators';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);

  // Calculate totals whenever cart items change
  useEffect(() => {
    calculateTotals();
  }, [cartItems]);

  const calculateTotals = () => {
    const totalAmount = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    setTotal(totalAmount);
    setItemCount(count);
  };

  const addToCart = (product, quantity = 1, observations = '') => {
    if (!product || !isValidProductId(product.id)) {
      console.error('Invalid product');
      return false;
    }

    if (!isValidQuantity(quantity)) {
      console.error('Invalid quantity');
      return false;
    }

    setCartItems((prevItems) => {
      // Check if item already exists in cart
      const existingItemIndex = prevItems.findIndex(
        (item) => item.productId === product.id
      );

      if (existingItemIndex > -1) {
        // Update existing item
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + quantity,
          observations: observations || updatedItems[existingItemIndex].observations,
        };
        return updatedItems;
      } else {
        // Add new item
        return [
          ...prevItems,
          {
            productId: product.id,
            product: product,
            quantity: quantity,
            observations: observations,
          },
        ];
      }
    });

    return true;
  };

  const removeFromCart = (productId) => {
    if (!isValidProductId(productId)) {
      console.error('Invalid product ID');
      return false;
    }

    setCartItems((prevItems) =>
      prevItems.filter((item) => item.productId !== productId)
    );

    return true;
  };

  const updateQuantity = (productId, newQuantity) => {
    if (!isValidProductId(productId)) {
      console.error('Invalid product ID');
      return false;
    }

    if (!isValidQuantity(newQuantity)) {
      console.error('Invalid quantity');
      return false;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );

    return true;
  };

  const updateObservations = (productId, newObservations) => {
    if (!isValidProductId(productId)) {
      console.error('Invalid product ID');
      return false;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.productId === productId
          ? { ...item, observations: newObservations }
          : item
      )
    );

    return true;
  };

  const clearCart = () => {
    setCartItems([]);
    setTotal(0);
    setItemCount(0);
  };

  const getCartItem = (productId) => {
    return cartItems.find((item) => item.productId === productId);
  };

  const isInCart = (productId) => {
    return cartItems.some((item) => item.productId === productId);
  };

  const getCartForOrder = () => {
    return {
      items: cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        observations: item.observations || '',
      })),
      totalAmount: total,
    };
  };

  const value = {
    cartItems,
    total,
    itemCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateObservations,
    clearCart,
    getCartItem,
    isInCart,
    getCartForOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
