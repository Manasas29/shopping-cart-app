const User = require("../models/users.js");

module.exports.signup = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
    
        req.login(registeredUser, (err) => {
        if (err) {
            return next(err);
        }
        res.status(201).json({ message: "Welcome to Wanderlust!", user: registeredUser });
        });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
    };

    module.exports.login = (req, res) => {
    res.json({ message: "Welcome back to Wanderlust!", user: req.user });
    };

    module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
        return next(err);
        }
        res.json({ message: "You are logged out" });
    });
    };

    // Since React handles the frontend, these form rendering methods can send 405 or be removed
    module.exports.renderSignupForm = (req, res) => {
    res.status(405).json({ error: "Not supported for API." });
    };

    module.exports.renderLoginForm = (req, res) => {
    res.status(405).json({ error: "Not supported for API." });
};
