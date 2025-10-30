const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const checkoutController = require("../controllers/checkout.js");
const { isLoggedIn } = require("../middleware.js");

router.post("/", isLoggedIn, wrapAsync(checkoutController.checkout));

module.exports = router;
