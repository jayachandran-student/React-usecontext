import React from "react";
import { useCart } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { increaseQty, decreaseQty, removeItem } = useCart();

  return (
    <div style={styles.card}>
      <img src={item.image} alt={item.title} style={styles.image} />
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div>
          <button onClick={() => decreaseQty(item.id)}>-</button>
          <span style={{ margin: "0 10px" }}>{item.quantity}</span>
          <button onClick={() => increaseQty(item.id)}>+</button>
        </div>
        <p>Price: ${item.price} x {item.quantity} = ${item.price * item.quantity}</p>
        <button onClick={() => removeItem(item.id)}>Remove</button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    display: "flex",
    margin: "1rem",
    padding: "1rem",
    border: "1px solid #ddd",
    borderRadius: "10px"
  },
  image: {
    width: "150px",
    height: "200px",
    marginRight: "1rem"
  }
};

export default CartItem;
