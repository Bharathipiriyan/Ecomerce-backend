import express from "express";
import Razorpay from "razorpay";
import dotenv from "dotenv";
import Order from "../models/Order.js";

dotenv.config();

const router = express.Router();

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_SECRET,
});


// CREATE RAZORPAY ORDER
router.post("/create-order", async (req, res) => {

    try {

        const { amount } = req.body;

        const options = {
            amount: amount * 100,
            currency: "INR",
            receipt: "receipt_" + Date.now()
        };

        const order = await razorpay.orders.create(options);

        res.json(order);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Order creation failed" });
    }

});



// SAVE ORDER TO DATABASE
router.post("/save-order", async (req, res) => {

    try {

        const { items, total, paymentId, status } = req.body;

        const newOrder = new Order({
            items,
            amount: total,
            paymentId,
            status
        });

        await newOrder.save();

        res.json({
            success: true,
            message: "Order saved successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Order saving failed"
        });

    }

});

export default router;