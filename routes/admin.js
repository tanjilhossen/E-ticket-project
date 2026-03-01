const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Admin Login
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM admins WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, result) => {
        if (err) {
            return res.json({ message: "Database error" });
        }

        if (result.length === 0) {
            return res.json({ message: "Invalid admin" });
        }

        res.json({
            message: "Admin login successful",
            admin: result[0]
        });
    });
});

// Get All Users
router.get("/users", (req, res) => {
    db.query("SELECT id, name, email, phone FROM users", (err, result) => {
        if (err) return res.json({ message: "Error fetching users" });
        res.json(result);
    });
});

// Add new route/bus - simplified version
router.post("/add-route", (req, res) => {
    const { bus_name, from_city, to_city, departure_time, price } = req.body;

    if (!bus_name || !from_city || !to_city || !departure_time || !price) {
        return res.json({ message: "All required fields must be filled" });
    }

    // Check table structure first
    db.query("DESCRIBE routes", (err, columns) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error checking table structure" });
        }
        
        const columnNames = columns.map(c => c.Field);
        console.log("Available columns:", columnNames);
        
        // Build dynamic insert query
        let sql = "INSERT INTO routes (bus_name, from_city, to_city, departure_time, price";
        let values = [bus_name, from_city, to_city, departure_time, price];
        
        if (columnNames.includes('bus_type')) {
            sql += ", bus_type";
            values.push(req.body.bus_type || "AC");
        }
        
        if (columnNames.includes('total_seats')) {
            sql += ", total_seats";
            values.push(req.body.total_seats || 40);
        }
        
        sql += ") VALUES (?" + ",?".repeat(values.length - 1) + ")";
        
        console.log("SQL:", sql);
        console.log("Values:", values);
        
        db.query(sql, values, (err2, result) => {
            if (err2) {
                console.log(err2);
                return res.json({ message: "Error adding route: " + err2.message });
            }

            // Initialize seats for the new route
            const routeId = result.insertId;
            const seats = [];
            for (let row = 1; row <= 10; row++) {
                ['A', 'B', 'C', 'D'].forEach(col => {
                    seats.push([routeId, col + row, 'available']);
                });
            }
            
            const placeholders = seats.map(() => '(?, ?, ?)').join(', ');
            const seatValues = seats.flat();
            const seatSql = 'INSERT INTO seats (route_id, seat_number, status) VALUES ' + placeholders;
            
            db.query(seatSql, seatValues, (err3, result3) => {
                if (err3) {
                    console.log(err3);
                }
            });

            res.json({ message: "Route added successfully", route_id: routeId });
        });
    });
});

// Get all routes
router.get("/routes", (req, res) => {
    db.query("SELECT * FROM routes ORDER BY id DESC", (err, result) => {
        if (err) return res.json({ message: "Error fetching routes" });
        res.json(result);
    });
});

// Delete a route
router.post("/delete-route", (req, res) => {
    const { route_id } = req.body;

    // First delete seats
    db.query("DELETE FROM seats WHERE route_id = ?", [route_id], (err, result) => {
        if (err) {
            console.log(err);
        }
        
        // Then delete route
        db.query("DELETE FROM routes WHERE id = ?", [route_id], (err2, result2) => {
            if (err2) {
                console.log(err2);
                return res.json({ message: "Error deleting route" });
            }
            res.json({ message: "Route deleted successfully" });
        });
    });
});

module.exports = router;
