import React from "react";
import "./Cart.css";

const Cart = ({ cartItems, removeFromCart }) => {
  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((cartItem, index) => {
            // 🔒 SAFETY CHECK
            if (!cartItem.itemId) return null;

            const { itemId, quantity } = cartItem;

            return (
              <div className="cart-item" key={itemId._id || index}>
                <img
                  src={`http://localhost:5000${itemId.imageUrl}`}
                  alt={itemId.title}
                  className="cart-item-image"
                />

                <div className="cart-item-details">
                  <h3>{itemId.title}</h3>
                  <p>Price: ₹{itemId.price}</p>
                  <p>Quantity: {quantity}</p>

                  <button
                    onClick={() => removeFromCart(itemId._id)}
                    className="remove-btn"
                  >
                    Remove One
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <h3 className="total-amount">
        Total Amount: ₹
        {cartItems.reduce((total, cartItem) => {
          if (!cartItem.itemId) return total;
          return total + cartItem.itemId.price * cartItem.quantity;
        }, 0)}
      </h3>
    </div>
  );
};

export default Cart;
