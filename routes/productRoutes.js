
import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// POST: Add a new product
router.post("/", async (req, res) => {
    try {
        const {
            productName,
            category,
            price,
            stock,
            description
        } = req.body;

        const newProduct = new Product({
            productName,
            category,
            price,
            stock,
            description
        });

        const savedProduct = await newProduct.save();

        res.status(201).json({
            message: "Product added successfully",
            product: savedProduct
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET: Retrieve all products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            count: products.length,
            products
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

export default router;
