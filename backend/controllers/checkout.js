module.exports.checkout = (req, res) => {
    const { cartItems } = req.body;

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
        return res.status(400).json({ error: "Cart items are required" });
    }

    const total = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0);
    const receipt = {
        cartItems,
        total,
        timestamp: new Date(),
    };

    res.json(receipt);
};
