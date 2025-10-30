const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const cartController = require("../controllers/cart.js");

// Middleware to check if user is logged in
const { isLoggedIn } = require("../middleware.js");

// POST /api/cart - add item to cart
router.post("/", isLoggedIn, wrapAsync(cartController.addToCart));

// GET /api/cart - get user's cart items with total
router.get("/", isLoggedIn, wrapAsync(cartController.getCart));

// DELETE /api/cart/:id - remove item from cart by id
router.delete("/:id", isLoggedIn, wrapAsync(cartController.removeFromCart));

module.exports = router;
