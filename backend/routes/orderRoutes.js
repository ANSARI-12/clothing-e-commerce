const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const orderController = require("../controllers/orderController");

router.post("/", protect, orderController.createOrder);
router.get("/", protect, orderController.getOrdersForUser);
router.get("/:id", protect, orderController.getOrderById);

module.exports = router;
