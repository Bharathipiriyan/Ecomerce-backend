import mongoose from "mongoose";
const cartSchema = new mongoose.Schema({
    userId: String,
    items: [
        {
            productId: Number,
            name: String,
            price: Number,
            image: String
        }
    ]
});

export default mongoose.model("Cart", cartSchema);