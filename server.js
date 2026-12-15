
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB();

// Product routes
app.use("/api/products", productRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("E-Commerce API is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
