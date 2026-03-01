const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require("bcrypt");

// User Registration
router.post("/register", async (req, res) => {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
        return res.json({ message: "All fields required" });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = "INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)";

        db.query(sql, [name, email, hashedPassword, phone], (err, result) => {
            if (err) {
                console.log(err);
                return res.json({ message: "Registration Failed" });
            }
            res.json({ message: "User registered successfully" });
        });
    } catch (err) {
        console.log(err);
        res.json({ message: "Registration Failed" });
    }
});

// User Login
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, result) => {
        if (err) return res.json({ message: "Database error" });

        if (result.length === 0) {
            return res.json({ message: "User not found" });
        }

        const user = result[0];

        try {
            const match = await bcrypt.compare(password, user.password);

            if (!match) {
                return res.json({ message: "Wrong password" });
            }

            res.json({
                message: "Login successful",
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }
            });
        } catch (err) {
            res.json({ message: "Login failed" });
        }
    });
});

module.exports = router;
