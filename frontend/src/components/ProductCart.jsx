import React from "react";
import { Link } from "react-router-dom";

const ProductCart = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} />
      </Link>
      <h4>{product.name}</h4>
      <p>₹{product.price}</p>
    </div>
  );
};

export default ProductCart;
