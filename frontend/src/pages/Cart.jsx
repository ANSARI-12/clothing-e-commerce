import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [serverCart, setServerCart] = useState([]);

  useEffect(() => {
    if (user) {
      api.get("/cart").then((res) => setServerCart(res.data.items || []));
    }
  }, [user]);

  const current = user ? serverCart : cart;
  const total = current.reduce(
    (s, i) => s + (i.price || i.product?.price || 0) * i.qty,
    0
  );

  return (
    <div>
      <h2>Your Cart</h2>
      {current.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        current.map((i) => (
          <CartItem
            key={(i.product?._id || i.productId) + i.size}
            item={i}
            onRemove={removeFromCart}
          />
        ))
      )}
      <h3>Total: ₹{total}</h3>
      <button
        onClick={() => {
          if (!user) return navigate("/login");
          navigate("/checkout");
        }}
      >
        Checkout
      </button>
    </div>
  );
};

export default Cart;
