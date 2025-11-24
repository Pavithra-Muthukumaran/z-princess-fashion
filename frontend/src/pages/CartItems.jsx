import React from "react";
import bagImg from "../assets/bag.jpg"; 

import "./Cart.css";

const CartItems = () => {
  return (
    <div className="cart-page">
      <img src={bagImg} alt="Empty Bag" className="empty-bag" />

      <h2>Your Cart is Empty</h2>
      <p>Sign up to add items</p>

      <a href="/signup">
        <button className="signup-btn">Sign Up</button>
      </a>
    </div>
  );
};

export default CartItems;
