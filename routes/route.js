const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all routes
router.get("/", (req, res) => {
    db.query("SELECT * FROM routes", (err, result) => {
        if (err) return res.json({ message: "Error fetching routes" });
        res.json(result);
    });
});

// Search route
router.post("/search", (req, res) => {
    const { from_city, to_city } = req.body;

    const sql = "SELECT * FROM routes WHERE from_city = ? AND to_city = ?";

    db.query(sql, [from_city, to_city], (err, result) => {
        if (err) return res.json({ message: "Search error" });
        res.json(result);
    });
});

module.exports = router;