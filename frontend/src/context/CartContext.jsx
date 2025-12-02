import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("cart_v1")) || [];
    if (!user) setCart(saved);
  }, [user]);

  useEffect(() => {
    if (!user) localStorage.setItem("cart_v1", JSON.stringify(cart));
  }, [cart, user]);

  useEffect(() => {
    const mergeCart = async () => {
      if (!user) return;
      const guest = JSON.parse(localStorage.getItem("cart_v1")) || [];
      if (guest.length) {
        try {
          await Promise.all(
            guest.map((item) =>
              api.post("/cart/add", {
                productId: item.productId,
                size: item.size,
                qty: item.qty,
              })
            )
          );
          localStorage.removeItem("cart_v1");
        } catch (err) {
          console.error("Merge failed", err);
        }
      }
      // fetch server cart
      try {
        const res = await api.get("/cart");
        setCart(res.data.items || []);
      } catch (err) {
        console.error(err);
      }
    };
    mergeCart();
  }, [user]);

  const addToCart = async (product, size, qty = 1) => {
    if (user) {
      await api.post("/cart/add", { productId: product._id, size, qty });
      const res = await api.get("/cart");
      setCart(res.data.items || []);
    } else {
      setCart((prev) => {
        const copy = [...prev];
        const idx = copy.findIndex(
          (i) => i.productId === product._id && i.size === size
        );
        if (idx > -1) {
          copy[idx].qty += qty;
        } else {
          copy.push({ productId: product._id, size, qty, product });
        }
        return copy;
      });
    }
  };

  const removeFromCart = async (productId, size) => {
    if (user) {
      await api.post("/cart/remove", { productId, size });
      const res = await api.get("/cart");
      setCart(res.data.items || []);
    } else {
      setCart((prev) =>
        prev.filter((i) => !(i.productId === productId && i.size === size))
      );
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
