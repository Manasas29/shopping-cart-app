const express = require("express");
const router = express.Router();
const User = require("../models/users.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require('passport');
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js");

// Signup routes
router.route("/signup")
  .get(userController.renderSignupForm)  // Render signup form
  .post(wrapAsync(userController.signup));  // Handle signup form submission

// Login routes
router.route("/login")
  .get(userController.renderLoginForm)  // Render login form
    .post(
        saveRedirectUrl,
        passport.authenticate('local', {
        failureRedirect: '/login',
        failureFlash: true,
        }),
        userController.login  // Handle successful login
    );

// Logout route
router.get("/logout", userController.logout);

module.exports = router;
