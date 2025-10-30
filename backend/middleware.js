const { listingSchema, reviewSchema } = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");
const Product = require("./models/listings");
const Review = require("./models/reviews");

// Check if user is authenticated
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged in");
    return res.redirect("/login");
  }
  next();
};

// Save redirect URL in locals
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
    delete req.session.redirectUrl;
  }
  next();
};

// Verify user owns the product
module.exports.isOwner = async (req, res, next) => {
  const { id } = req.params;
  const product = await Product.findById(id);
  if (!product.owner.equals(req.user._id)) {
    req.flash("error", "You are not authorized to do that");
    return res.redirect(`/products/${id}`);
  }
  next();
};

// Validate product data
module.exports.validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  if (error) {
    const msg = error.details.map(el => el.message).join(", ");
    throw new ExpressError(400, msg);
  }
  next();
};


// Validate review data
module.exports.validateReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) {
    const msg = error.details.map(el => el.message).join(", ");
    throw new ExpressError(400, msg);
  }
  next();
};

// Verify user is author of review
module.exports.isReviewAuthor = async (req, res, next) => {
  const { reviewId, id } = req.params;
  const review = await Review.findById(reviewId);
  if (!review.author.equals(req.user._id)) {
    req.flash("error", "You are not authorized");
    return res.redirect(`/products/${id}`);
  }
  next();
};

// Validate cart item quantity
module.exports.validateCartItem = (req, res, next) => {
  const { quantity } = req.body;
  if (!quantity || quantity <= 0) {
    throw new ExpressError(400, "Quantity must be a positive number");
  }
  next();
};

// Check stock availability before cart or checkout
module.exports.checkStockAvailability = async (req, res, next) => {
  const { productId, quantity } = req.body;
  const product = await Product.findById(productId);
  if (!product || product.stock < quantity) {
    req.flash("error", "Insufficient stock");
    return res.redirect("back");
  }
  next();
};
