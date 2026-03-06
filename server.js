import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import cartRoutes from "./routes/cartRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
console.log(process.env.MONGO_URI)
mongoose.connect(process.env.MONGO_URI)

    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.use("/api/cart", cartRoutes);
app.use("/api/payment", paymentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log("Server running on port 5000");
});