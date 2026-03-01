const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all seats for a route
router.get("/route/:routeId", (req, res) => {
    const routeId = req.params.routeId;
    
    const sql = "SELECT * FROM seats WHERE route_id = ? ORDER BY seat_number";
    
    db.query(sql, [routeId], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error fetching seats" });
        }
        
        // If no seats exist, initialize them first
        if (result.length === 0) {
            initializeSeats(routeId, res);
            return;
        }
        
        res.json(result);
    });
});

// Get only available seats for a route (for dropdown)
router.get("/available/:routeId", (req, res) => {
    const routeId = req.params.routeId;
    
    const sql = "SELECT seat_number FROM seats WHERE route_id = ? AND status = 'available' ORDER BY seat_number";
    
    db.query(sql, [routeId], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error fetching available seats" });
        }
        
        // If no seats exist, initialize them first
        if (result.length === 0) {
            initializeSeats(routeId, res, true);
            return;
        }
        
        res.json(result);
    });
});

// Helper function to initialize seats - A1-D1, A2-D2, etc. (40 seats)
function initializeSeats(routeId, res, returnAvailable) {
    // Generate seat numbers: A1-D1, A2-D2, A3-D3... A10-D10 (40 seats total)
    const seats = [];
    
    for (let row = 1; row <= 10; row++) {
        ['A', 'B', 'C', 'D'].forEach(col => {
            seats.push([routeId, col + row, 'available']);
        });
    }
    
    // Bulk insert
    const placeholders = seats.map(() => '(?, ?, ?)').join(', ');
    const values = seats.flat();
    const sql = 'INSERT INTO seats (route_id, seat_number, status) VALUES ' + placeholders;
    
    db.query(sql, values, (err, result) => {
        if (err) {
            console.log(err);
        }
        
        // Return the generated seats
        const allSeats = seats.map(s => ({
            route_id: s[0],
            seat_number: s[1],
            status: s[2]
        }));
        
        res.json(returnAvailable ? allSeats : allSeats);
    });
}

// Book a seat (update seat status)
router.post("/book", (req, res) => {
    const { route_id, seat_number } = req.body;
    
    // First check if seat is available
    const checkSql = "SELECT id FROM seats WHERE route_id = ? AND seat_number = ? AND status = 'available'";
    
    db.query(checkSql, [route_id, seat_number], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error checking seat" });
        }
        
        if (result.length === 0) {
            return res.json({ message: "Seat not available", available: false });
        }
        
        // Update seat to booked
        const updateSql = "UPDATE seats SET status = 'booked' WHERE route_id = ? AND seat_number = ?";
        
        db.query(updateSql, [route_id, seat_number], (err, result) => {
            if (err) {
                console.log(err);
                return res.json({ message: "Error booking seat" });
            }
            
            res.json({ message: "Seat booked successfully", available: true });
        });
    });
});

// Release a seat (when booking is cancelled)
router.post("/release", (req, res) => {
    const { route_id, seat_number } = req.body;
    
    const sql = "UPDATE seats SET status = 'available' WHERE route_id = ? AND seat_number = ?";
    
    db.query(sql, [route_id, seat_number], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error releasing seat" });
        }
        
        res.json({ message: "Seat released successfully" });
    });
});

// Reset all seats for a route (make all available)
router.post("/reset/:routeId", (req, res) => {
    const routeId = req.params.routeId;
    
    const sql = "UPDATE seats SET status = 'available' WHERE route_id = ?";
    
    db.query(sql, [routeId], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error resetting seats" });
        }
        
        res.json({ message: "All seats reset successfully" });
    });
});

module.exports = router;
