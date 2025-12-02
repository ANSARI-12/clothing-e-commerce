import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  return (
    <nav className="nav">
      <Link to="/">Home</Link> | <Link to="/products">Products</Link> |{" "}
      <Link to="/cart">Cart ({cart?.length || 0})</Link>
      <div style={{ float: "right" }}>
        {user ? (
          <>
            <span>Hi, {user.name}</span>
            <button onClick={logout} style={{ marginLeft: 8 }}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
