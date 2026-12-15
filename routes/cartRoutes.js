

import express from "express";
import Cart from "../models/cart.js";
import Product from "../models/Product.js";

const router = express.Router();


// 1. POST: Add a product to cart
router.post("/", async (req, res) => {
    try {
        const { userName, productId, quantity } = req.body;

        // Check required fields
        if (!userName || !productId || !quantity) {
            return res.status(400).json({
                message: "Please provide userName, productId and quantity"
            });
        }

        // Check if product exists
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Create cart item
        const newCartItem = new Cart({
            userName,
            productId,
            quantity
        });

        const savedItem = await newCartItem.save();

        res.status(201).json({
            message: "Product added to cart successfully",
            cartItem: savedItem
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 2. GET: Retrieve cart items of a user
router.get("/:userName", async (req, res) => {
    try {
        const cartItems = await Cart.find({
            userName: req.params.userName
        }).populate("productId");

        res.status(200).json({
            count: cartItems.length,
            cartItems
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 3. PUT: Update product quantity in cart
router.put("/:id", async (req, res) => {
    try {
        const { quantity } = req.body;

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be a positive integer"
            });
        }

        const updatedItem = await Cart.findByIdAndUpdate(
            req.params.id,
            { quantity },
            { new: true, runValidators: true }
        );

        if (!updatedItem) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Cart quantity updated successfully",
            cartItem: updatedItem
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 4. DELETE: Remove an item from cart
router.delete("/:id", async (req, res) => {
    try {
        const deletedItem = await Cart.findByIdAndDelete(
            req.params.id
        );

        if (!deletedItem) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Item removed from cart successfully",
            cartItem: deletedItem
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


export default router;
