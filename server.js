require("dotenv").config();

// Database connection
require("./config/db");

const express = require("express");
const app = express();
app.use(express.static("public"));
// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder (HTML, CSS, JS)
app.use(express.static("public"));

// Routes
const userRoutes = require("./routes/user");
const adminRoutes = require("./routes/admin");

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

// Home route - serve home.html
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/pages/home.html");
});
const routeRoutes = require("./routes/route");
app.use("/api/routes", routeRoutes);

const bookingRoutes = require("./routes/booking");
app.use("/api/bookings", bookingRoutes);

const seatRoutes = require("./routes/seats");
app.use("/api/seats", seatRoutes);
// Server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("=================================");
    console.log(`Server running on port ${PORT}`);
    console.log("=================================");
});
