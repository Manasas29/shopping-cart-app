const CartItem = require("../models/CartItem.js");
const Listing = require("../models/listings.js");

// Add item to cart or increase quantity if exists
module.exports.addToCart = async (req, res) => {
    const { productId, qty = 1 } = req.body;
    const userId = req.user._id;

    let cartItem = await CartItem.findOne({ product: productId, user: userId });
    if (cartItem) {
        cartItem.quantity += qty;
        await cartItem.save();
    } else {
        cartItem = new CartItem({ product: productId, quantity: qty, user: userId });
        await cartItem.save();
    }

    res.status(201).json(cartItem);
};

// Get all cart items for user and total price
module.exports.getCart = async (req, res) => {
    const userId = req.user._id;
    const cartItems = await CartItem.find({ user: userId }).populate('product', '_id name price');

    const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    res.json({ cartItems, total });
    };

    // Remove item from cart by cart item id
    module.exports.removeFromCart = async (req, res) => {
    const { id } = req.params;
    const deleted = await CartItem.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: "Item not found" });
    res.status(204).send();
};
