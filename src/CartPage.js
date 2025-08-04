import React from 'react';
import { useCart } from './context/CartContext';
import CartItem from './components/CartItem';

const CartPage = () => {
  const { cartItems, totalQuantity, totalAmount } = useCart();

  return (
    <div style={{ padding: 20 }}>
      <h2>Shopping Cart</h2>
      {cartItems.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
      <hr />
      <div>
        <p><strong>Total Quantity:</strong> {totalQuantity}</p>
        <p><strong>Total Amount:</strong> ${totalAmount.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default CartPage;
