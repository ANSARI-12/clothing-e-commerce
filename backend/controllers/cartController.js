const Cart = require("../models/Cart");
const Product = require("../models/Product");

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product"
    );
    if (!cart) return res.json({ items: [] });
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, size, qty = 1 } = req.body;
    if (!productId || !size)
      return res.status(400).json({ message: "Product and size required" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    const existingIndex = cart.items.findIndex(
      (it) => it.product.toString() === productId && it.size === size
    );
    if (existingIndex > -1) {
      cart.items[existingIndex].qty += Number(qty);
    } else {
      cart.items.push({
        product: product._id,
        name: product.name,
        size,
        qty,
        price: product.price,
        image: product.image,
      });
    }

    await cart.save();
    await cart.populate("items.product");
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { itemId, qty } = req.body;
    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const idx = cart.items.findIndex((i) => i._id.toString() === itemId);
    if (idx === -1) return res.status(404).json({ message: "Item not found" });

    if (qty <= 0) {
      cart.items.splice(idx, 1);
    } else {
      cart.items[idx].qty = Number(qty);
    }
    await cart.save();
    await cart.populate("items.product");
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, size } = req.body;
    let cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(
      (it) => !(it.product.toString() === productId && it.size === size)
    );
    await cart.save();
    await cart.populate("items.product");
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.clearCart = async (userId) => {
  return Cart.findOneAndUpdate(
    { user: userId },
    { items: [] },
    { new: true, upsert: true }
  );
};
