const Review = require("../models/reviews.js");
const Listing = require("../models/listings.js");

module.exports.createReview = async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }

    const newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    await newReview.save();

    listing.reviews.push(newReview);
    await listing.save();

    res.status(201).json({ message: "New review created", review: newReview });
    };

    module.exports.destroyReview = async (req, res) => {
    const { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    const deletedReview = await Review.findByIdAndDelete(reviewId);

    if (!deletedReview) {
        return res.status(404).json({ error: "Review not found" });
    }

    res.json({ message: "Review deleted", review: deletedReview });
};
