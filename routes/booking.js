const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Create Booking with payment info
router.post("/create", (req, res) => {
    const { user_id, route_id, passenger_name, seat_no, payment_method, transaction_id } = req.body;

    // First check if seat is available
    const checkSeatSql = "SELECT * FROM seats WHERE route_id = ? AND seat_number = ? AND status = 'available'";
    
    db.query(checkSeatSql, [route_id, seat_no], (err, seatResult) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error checking seat availability" });
        }
        
        if (seatResult.length === 0) {
            return res.json({ message: "Seat not available. Please select another seat." });
        }
        
        // Seat is available, proceed with booking
        const sql = `
            INSERT INTO bookings 
            (user_id, route_id, passenger_name, seat_no, payment_method, transaction_id)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(sql, [user_id, route_id, passenger_name, seat_no, payment_method, transaction_id], (err, result) => {
            if (err) {
                console.log(err);
                return res.json({ message: "Booking failed" });
            }

            // Update seat status to booked
            const updateSeatSql = "UPDATE seats SET status = 'booked' WHERE route_id = ? AND seat_number = ?";
            db.query(updateSeatSql, [route_id, seat_no], (err, updateResult) => {
                if (err) console.log(err);
            });

            res.json({ message: "Booking & Payment submitted. Waiting for admin approval." });
        });
    });
});
// Admin: Get all bookings
router.get("/", (req, res) => {
    db.query("SELECT * FROM bookings", (err, result) => {
        if (err) return res.json({ message: "Error fetching bookings" });
        res.json(result);
    });
});

// Admin: Update booking status
router.post("/update-status", (req, res) => {
    const { booking_id, status } = req.body;

    const sql = "UPDATE bookings SET payment_status = ? WHERE id = ?";

    db.query(sql, [status, booking_id], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Update failed" });
        }

        res.json({ message: "Status updated" });
    });
});
// Get bookings by user
router.get("/user/:id", (req, res) => {
    const userId = req.params.id;

    const sql = "SELECT * FROM bookings WHERE user_id = ?";

    db.query(sql, [userId], (err, result) => {
        if (err) {
            return res.json({ message: "Error fetching user bookings" });
        }
        res.json(result);
    });
});

module.exports = router;