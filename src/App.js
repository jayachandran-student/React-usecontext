import React from 'react';
import { CartProvider } from './context/CartContext';
import CartPage from './CartPage';

const App = () => (
  <CartProvider>
    <CartPage />
  </CartProvider>
);

export default App;
