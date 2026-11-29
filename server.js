const express = require("express");
const os = require("os");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const prices = {
    tomato: 180,
    onion: 120,
    potato: 90,
    spinach: 60
};

// Serve frontend files (HTML and CSS)
app.use(express.static(path.join(__dirname, "public")));

// Health API
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        server: os.hostname(),
        node: process.version
    });
});

// Vegetable prices API
app.get("/api/prices", (req, res) => {
    res.json({
        currency: "PKR per kg",
        prices: prices
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`SabziCart running on port ${PORT}`);
});
