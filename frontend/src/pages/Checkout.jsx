import React from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    try {
      await api.post("/orders");
      navigate("/order-success");
    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    }
  };

  return (
    <div>
      <h2>Checkout</h2>
      <button onClick={handlePlaceOrder}>Place Order</button>
    </div>
  );
};

export default Checkout;
