import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();


// Add to Cart
router.post("/add", async (req, res) => {

    const { userId, product } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
        cart = new Cart({
            userId,
            items: [product]
        });
    } else {
        cart.items.push(product);
    }

    await cart.save();

    res.json(cart);
});


// Get Cart
router.get("/:userId", async (req, res) => {

    const cart = await Cart.findOne({ userId: req.params.userId });

    res.json(cart);
});


// ✅ Remove Item
router.post("/remove", async (req, res) => {

    const { userId, index } = req.body;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
        return res.status(404).json({ message: "Cart not found" });
    }

    cart.items.splice(index, 1);

    await cart.save();

    res.json(cart);
});


// Clear Cart
router.delete("/clear/:userId", async (req, res) => {

    await Cart.findOneAndUpdate(
        { userId: req.params.userId },
        { items: [] }
    );

    res.json({ message: "Cart cleared" });
});

export default router;