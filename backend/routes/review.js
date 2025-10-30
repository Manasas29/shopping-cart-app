const express = require("express");
const router = express.Router({ mergeParams: true }); // mergeParams to access parent route params
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/reviews.js");
const Listing = require("../models/listings.js"); // ensure match naming here
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");

// POST /api/listings/:id/reviews - create a review for a listing
router.post(
    "/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewController.createReview)
    );

    // DELETE /api/listings/:id/reviews/:reviewId - delete a review
    router.delete(
    "/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
);

module.exports = router;
