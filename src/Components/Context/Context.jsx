import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const API_URL = 'https://fakestoreapi.com';

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleError = (err) => {
    setError(err.message);
    Swal.fire({
      icon: 'error',
      title: 'Failed to fetch data',
      text: err.message,
    });
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/products`);
      setProducts(response.data);
    } catch (err) {

      handleError(err);
    } finally {
      setLoading(false);

    }
  };

  const fetchProduct = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/products/${id}`);
      return response.data;
    } catch (err) {
      handleError(err);
      return null;
    }
  };

  const addToCart = (product) => {
    const existItem = cart.find((item) => item.id === product.id);

    if (existItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );

      Swal.fire({
        icon: 'success',
        title: 'Cart quantity updated',
        showConfirmButton: true,
        timer: 2000,
      });
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);

      Swal.fire({
        icon: 'success',
        title: 'Product added to cart',
        showConfirmButton: true,
        timer: 2000,
      });
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));

    Swal.fire({
      icon: 'success',
      title: 'Product removed from cart',
      showConfirmButton: true,
      timer: 2000,
    });
  };

  const updateCartQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }

    setCart(
      cart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);

    Swal.fire({
      icon: 'success',
      title: 'Cart cleared',
      showConfirmButton: true,
      timer: 2000,
    });
  };

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const addToFavorites = (product) => {
    const existItem = favorites.find((item) => item.id === product.id);

    if (existItem) {
      setFavorites(favorites.filter((item) => item.id !== product.id));

      Swal.fire({
        icon: 'info',
        title: 'Removed from favorites',
        showConfirmButton: true,
        timer: 2000,
      });
    } else {
      setFavorites([...favorites, product]);

      Swal.fire({
        icon: 'success',
        title: 'Added to favorites',
        showConfirmButton: true,
        timer: 2000,
      });
    }
  };

  const isInFavorites = (id) => favorites.some((item) => item.id === id);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!isOnline) {
      Swal.fire({
        icon: 'warning',
        title: 'No internet connection',
        text: 'Some features may not work properly',
      });
    }
  }, [isOnline]);

  const value = {
    products,
    loading,
    error,
    fetchProducts,
    fetchProduct,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotal,
    cartCount,
    favorites,
    addToFavorites,
    isInFavorites,
    isOnline,
  };

  return (
    <AppContext.Provider value={value}>
      <Helmet>
        <title>Store</title>
        <meta
          name="description"
          content="A complete store offering the best products at competitive prices"
        />
        <meta name="keywords" content="store, devices, phones, computers" />
        <meta name="author" content="Store" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Store" />
        <meta
          property="og:description"
          content="A complete store offering the best products at competitive prices"
        />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Store" />
        <meta
          property="twitter:description"
          content="A complete store offering the best products at competitive prices"
        />
      </Helmet>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);