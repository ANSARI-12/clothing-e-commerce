import React from "react";

const CartItem = ({ item, onRemove }) => {
  const product = item.product || item.product;
  return (
    <div className="cart-item">
      <img
        src={item.image || product?.image}
        width="80"
        alt={item.name || product?.name}
      />
      <div>
        <h4>{item.name || product?.name}</h4>
        <p>Size: {item.size}</p>
        <p>Qty: {item.qty}</p>
      </div>
      <div>
        <button
          onClick={() =>
            onRemove(item.product?._id || item.productId, item.size)
          }
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
