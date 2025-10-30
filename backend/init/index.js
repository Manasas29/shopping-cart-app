const mongoose = require("mongoose");
const initData = require("./data.js");
const Product = require("../models/listings.js"); // Adjust path if needed

const MONGO_URL = "mongodb://127.0.0.1:27017/vibecommerce";

async function main() {
    try {
        await mongoose.connect(MONGO_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("Connected to DB");

        await Product.deleteMany({});
        await Product.insertMany(initData.data);
        console.log("Data was initialized");

    } catch (err) {
        console.error("Error seeding DB:", err);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from DB");
    }
}

main();
