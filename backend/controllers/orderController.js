const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const sendOrderEmail = require("../utils/sendEmail");
const cartController = require("./cartController");

exports.createOrder = async (req, res) => {
  try {
    const user = req.user;
    let { items } = req.body;
    if (!items || !items.length) {
      const cart = await Cart.findOne({ user: user._id }).populate(
        "items.product"
      );
      if (!cart || !cart.items.length)
        return res.status(400).json({ message: "Cart is empty" });
      items = cart.items.map((it) => ({
        product: it.product._id,
        name: it.name,
        size: it.size,
        qty: it.qty,
        price: it.price,
        image: it.image,
      }));
    }

    for (const it of items) {
      const prod = await Product.findById(it.product);
      if (!prod)
        return res
          .status(400)
          .json({ message: `Product ${it.name} not found` });
      if (prod.stock < it.qty)
        return res
          .status(400)
          .json({ message: `Insufficient stock for ${it.name}` });
      prod.stock = prod.stock - it.qty;
      await prod.save();
    }

    const totalPrice = items.reduce((s, i) => s + i.price * i.qty, 0);

    const order = await Order.create({
      user: user._id,
      items,
      totalPrice,
      orderDate: new Date(),
      status: "Pending",
    });

    await cartController.clearCart(user._id);

    try {
      await sendOrderEmail(order, user);
    } catch (emailErr) {
      console.error("Email send failed:", emailErr);
    }

    res.status(201).json({ order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getOrdersForUser = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("items.product");
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
