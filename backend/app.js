if (process.env.NODE_ENV !== "production") {
    require('dotenv').config();
    }

    const express = require("express");
    const app = express();
    const mongoose = require("mongoose");
    const path = require("path");
    const methodOverride = require("method-override");
    const ExpressError = require("./utils/ExpressError.js");
    const session = require("express-session");
    const flash = require("connect-flash");
    const passport = require("passport");
    const localStrategy = require("passport-local");
    const User = require("./models/users.js");
    const cors = require("cors");

    const listingRouter = require("./routes/listing.js");
    const reviewRouter = require("./routes/review.js");
    const userRouter = require("./routes/user.js");
    const cartRouter = require("./routes/cart.js");
    const checkoutRouter = require("./routes/checkout.js");

    const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/vibecommerce";
    console.log(`Connecting to MongoDB at ${MONGO_URL}`);

    main()
    .then(() => {
        console.log("Connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

    async function main() {
    await mongoose.connect(MONGO_URL);
    }

    // CORS middleware with credentials support for React frontend on localhost:3000
    app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
    }));

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(methodOverride("_method")); // For supporting PUT/DELETE in forms

    const sessionOption = {
    secret: process.env.SESSION_SECRET || "Mysecretcode",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
    };

    app.use(session(sessionOption));
    app.use(flash());

    app.use(passport.initialize());
    app.use(passport.session());

    passport.use(new localStrategy(User.authenticate()));
    passport.serializeUser(User.serializeUser());
    passport.deserializeUser(User.deserializeUser());

    // Set local variables for flash messages and current user (optional)
    app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
    });

    // Routes
    app.use("/api/listings", listingRouter);
    app.use("/api/listings/:id/reviews", reviewRouter);
    app.use("/api/users", userRouter);
    app.use("/api/cart", cartRouter);
    app.use("/api/checkout", checkoutRouter);

    // Root API test route
    app.get("/", (req, res) => {
    res.json({ message: "API Root - Server is running" });
    });

    // 404 handler
    app.all(/(.*)/, (req, res, next) => {
    next(new ExpressError(404, "Page not found!"));
    });

    // Error handling
    app.use((err, req, res, next) => {
    const { statusCode = 500, message = "Something went wrong" } = err;
    res.status(statusCode).json({ error: message });
    });

    const port = process.env.PORT || 8080;
    app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
