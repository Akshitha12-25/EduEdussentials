const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");
const authenticate = require("../middleware/auth"); // JWT middleware

/* =====================================================
   GET USER CART
   ===================================================== */
router.get("/", authenticate, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("items.itemId");

    res.json(cart || { user: req.user.id, items: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =====================================================
   ADD ITEM TO CART
   ===================================================== */
router.post("/add", authenticate, async (req, res) => {
  const { itemId } = req.body;

  try {
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) => item.itemId.toString() === itemId
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({ itemId, quantity: 1 });
    }

    await cart.save();

    const populatedCart = await Cart.findOne({ user: req.user.id })
      .populate("items.itemId");

    res.json(populatedCart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =====================================================
   REMOVE ONE ITEM FROM CART
   ===================================================== */
router.post("/remove", authenticate, async (req, res) => {
  const { itemId } = req.body;

  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.json({ items: [] });

    const item = cart.items.find(
      (i) => i.itemId.toString() === itemId
    );

    if (!item) return res.json(cart);

    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      cart.items = cart.items.filter(
        (i) => i.itemId.toString() !== itemId
      );
    }

    await cart.save();

    const populatedCart = await Cart.findOne({ user: req.user.id })
      .populate("items.itemId");

    res.json(populatedCart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =====================================================
   CLEAR USER CART
   ===================================================== */
router.delete("/clear", authenticate, async (req, res) => {
  try {
    await Cart.findOneAndDelete({ user: req.user.id });
    res.json({ message: "Cart cleared successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
