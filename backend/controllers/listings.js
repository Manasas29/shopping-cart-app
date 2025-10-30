const Listing = require("../models/listings.js");

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.json(allListings);
    };

    module.exports.showListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({ path: "reviews", populate: { path: "author" } })
        .populate("owner");

    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }
    res.json(listing);
    };

    module.exports.createListing = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "Image file required" });
    }
    const url = req.file.path;
    const filename = req.file.filename;

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };
    await newListing.save();

    res.status(201).json(newListing);
    };

    module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    const updates = { ...req.body.listing };

    let listing = await Listing.findByIdAndUpdate(id, updates, { new: true });

    if (req.file) {
        listing.image = { url: req.file.path, filename: req.file.filename };
        await listing.save();
    }
    res.json(listing);
    };

    module.exports.destroyListing = async (req, res) => {
    const { id } = req.params;
    const deletedListing = await Listing.findByIdAndDelete(id);

    if (!deletedListing) {
        return res.status(404).json({ error: "Listing not found" });
    }
    res.json({ message: "Listing deleted", listing: deletedListing });
    };

    module.exports.renderNewForm = (req, res) => {
    // For API, you can respond with info, adjust to your implementation
    res.status(200).json({ message: "Render new listing form" });
    };

    module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }
    res.status(200).json({ message: "Render edit form", listing });
    };
