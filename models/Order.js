import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({

    items: Array,

    amount: Number,

    paymentId: String,

    status: {
        type: String,
        default: "PENDING"
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

export default mongoose.model("Order", orderSchema);