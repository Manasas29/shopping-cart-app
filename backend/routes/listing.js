const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listings.js"); // Make sure file name matches your model file
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listenController = require("../controllers/listings.js");
const multer  = require('multer');
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// Route: GET /api/listings - get all listings (index route)
router.get("/", wrapAsync(listenController.index));

// Route: POST /api/listings - create new listing with image upload
router.post(
    "/",
    isLoggedIn,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listenController.createListing)
    );

    // Route: GET /api/listings/new - form to render new listing page (if web interface)
    router.get("/new", isLoggedIn, listenController.renderNewForm);

    // Routes for specific listing by id
    router
    .route("/:id")
    // GET /api/listings/:id - show details
    .get(wrapAsync(listenController.showListing))
    // PUT /api/listings/:id - update listing with image upload
    .put(
        isLoggedIn,
        isOwner,
        upload.single('listing[image]'),
        validateListing,
        wrapAsync(listenController.updateListing)
    )
    // DELETE /api/listings/:id - delete listing
    .delete(isLoggedIn, isOwner, wrapAsync(listenController.destroyListing));

// Route: GET /api/listings/:id/edit - render edit listing form (if web interface)
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listenController.renderEditForm));

module.exports = router;
